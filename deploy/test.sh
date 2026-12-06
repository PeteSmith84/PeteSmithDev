#!/usr/bin/env bash
# Runs deploy.sh against local Docker with the real compose.yaml and a Portfolio image,
# and asserts it passes a healthy stack and fails an unhealthy web or a published port.
# GHCR login, pull and prune are stubbed. The port check is host-wide, so run it
# where no other container publishes a port (CI).
# Usage: deploy/test.sh <image>
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
image=$1
tmp=$(mktemp -d)
export COMPOSE_PROJECT_NAME=portfolio-test COMPOSE_PATH_SEPARATOR=:
trap '(cd "$tmp" && docker compose down -t 1 >/dev/null 2>&1) || true; rm -rf "$tmp"' EXIT
cp "$here/compose.yaml" "$here/deploy.sh" "$tmp"

mkdir "$tmp/bin"
cat > "$tmp/bin/docker" <<SHIM
#!/usr/bin/env bash
case "\$1 \${2:-}" in
  "login "*) cat >/dev/null; exit 0 ;;
  "logout "*|"compose pull"|"image prune") exit 0 ;;
esac
exec "$(command -v docker)" "\$@"
SHIM
chmod +x "$tmp/bin/docker"

# The real cloudflared needs a real tunnel, so a sleeper stands in for it.
cat > "$tmp/base.yaml" <<YAML
services:
  web:
    image: $image
  cloudflared:
    image: busybox
    command: sleep 1d
YAML
printf 'services:\n  web:\n    healthcheck:\n      test: ["CMD", "false"]\n' > "$tmp/unhealthy.yaml"
printf 'services:\n  web:\n    ports: ["8080"]\n' > "$tmp/port.yaml"
printf 'services:\n  cloudflared:\n    command: sh -c "exit 1"\n' > "$tmp/restarting.yaml"

# deploy OVERRIDE... runs a copy of deploy.sh, as on the VPS, with compose.yaml plus the overrides.
deploy() {
  local files=compose.yaml f
  for f in "$@"; do files+=":$f"; done
  printf '%s\n' user token tunnel-token \
    | PATH="$tmp/bin:$PATH" COMPOSE_FILE="$files" bash "$tmp/deploy.sh"
}

# refuses OVERRIDE TEXT passes when the deploy fails and says TEXT, so it failed for that reason.
refuses() {
  local out
  if out=$(deploy base.yaml "$1" 2>&1); then echo "FAIL  $1 deployed"; exit 1; fi
  grep -q "$2" <<<"$out" || { echo "$out"; echo "FAIL  $1 failed, but not with: $2"; exit 1; }
  echo "ok    $1 fails the deploy"
}

config=$(cd "$tmp" && TUNNEL_TOKEN=x docker compose config)
if grep -q 'ports:' <<<"$config"; then echo "FAIL  compose.yaml publishes a port"; exit 1; fi
echo "ok    compose.yaml publishes no port"
deploy base.yaml
echo "ok    healthy stack deploys"
refuses unhealthy.yaml "is unhealthy"
refuses port.yaml "publishes a port"
refuses restarting.yaml "cloudflared is not running cleanly"
