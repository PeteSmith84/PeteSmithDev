#!/usr/bin/env bash
#
# The Portfolio deploy key's forced command on the VPS (see authorized_keys): the
# only thing that key can run. Root-owned at /home/deploy/portfolio/deploy.sh.
# Reads three lines on stdin: GHCR user, GHCR token, TUNNEL_TOKEN. Pulls the
# latest images and restarts the stack. TUNNEL_TOKEN reaches cloudflared as an
# environment variable; the GHCR token sits in docker's config only until logout.

set -euo pipefail
cd "$(dirname "$0")"

IFS= read -r ghcr_user
IFS= read -r ghcr_token
IFS= read -r TUNNEL_TOKEN
export TUNNEL_TOKEN

trap 'docker logout ghcr.io >/dev/null' EXIT
printf '%s' "$ghcr_token" | docker login ghcr.io -u "$ghcr_user" --password-stdin
docker compose pull
# --wait fails the deploy when web's healthcheck fails; show why.
docker compose up -d --remove-orphans --wait --wait-timeout 60 || {
  docker compose ps -a
  docker compose logs --tail 20
  exit 1
}
docker image prune -f

# --wait can pass a service in a restart loop, for example cloudflared with a bad token.
sleep 15
for service in web cloudflared; do
  state=$(docker inspect -f '{{.State.Status}} {{.RestartCount}}' "$(docker compose ps -aq "$service")")
  if [ "$state" != "running 0" ]; then
    echo "$service is not running cleanly (status, restarts: $state). Its last log lines:"
    docker compose logs --tail 20 "$service"
    exit 1
  fi
done

# Host-wide, for ADR 0003: any published port, on any address, fails the deploy.
if docker ps --format '{{.Names}} {{.Ports}}' | grep -e '->'; then
  echo "A container publishes a port to the host. Remove it from its compose file."
  exit 1
fi
echo "Deployed."
