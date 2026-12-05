#!/usr/bin/env bash
# Smoke-test a built Portfolio image: serves on 8080, runs non-root, redirects stay relative.
# Usage: scripts/container-smoke.sh <image>
set -euo pipefail
export MSYS_NO_PATHCONV=1 # Git Bash would rewrite container paths
port=18080
id=$(docker run -d --rm -p "$port:8080" "$1")
trap 'docker stop "$id" >/dev/null' EXIT

for _ in $(seq 20); do curl -fs "localhost:$port/" >/dev/null && break; sleep 0.5; done
test "$(curl -s -o /dev/null -w '%{http_code}' "localhost:$port/")" = 200
test "$(docker exec "$id" id -u)" != 0
curl -sI "localhost:$port/_astro" | grep -qi '^location: /_astro/'
echo "container smoke passed"
