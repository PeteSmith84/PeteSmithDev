# PeteSmithDev

## Develop

Requires Node and pnpm.

```sh
pnpm install
pnpm --filter portfolio exec playwright install chromium  # once, for the smoke test
pnpm dev      # Portfolio at http://localhost:4321
pnpm verify   # type-check, unit tests, build, smoke test
```

## Container

```sh
docker build -t portfolio .
docker run --rm -p 8080:8080 portfolio  # local only, http://localhost:8080
scripts/container-smoke.sh portfolio    # asserts 200, non-root, relative redirects
```

CI publishes `ghcr.io/petesmith84/portfolio` (`<sha>` and `latest`) on push to main.

## Deploy

The VPS runs `deploy/compose.yaml` (web plus its own Cloudflare Tunnel, no published ports; ADR 0003).
`scripts/setup-deploy.sh` is the one-off setup wizard (Git Bash on your PC); re-run its install stage
whenever `deploy/compose.yaml` or `deploy/deploy.sh` changes, and after ADHD-at-home's install stage,
which drops this deploy key. `deploy/test.sh <image>` checks the deploy script against local Docker.
