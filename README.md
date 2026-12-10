# PeteSmithDev

## Develop

Requires Node and pnpm.

```sh
pnpm install
pnpm --filter portfolio exec playwright install chromium  # once, for the smoke test
pnpm dev      # Portfolio at http://localhost:4321
pnpm showcase # Showcase of every Design Token and Component, local only (never deployed)
pnpm verify   # type-check, unit tests, build, smoke tests
```

## Container

```sh
docker build -t portfolio .
docker run --rm -p 8080:8080 portfolio  # local only, http://localhost:8080
scripts/container-smoke.sh portfolio    # asserts 200, non-root, relative redirects
```

CI publishes `ghcr.io/petesmith84/portfolio` (`<sha>` and `latest`) on push to main.

## Deploy

Each push to main deploys its image SHA to the VPS (the last step of CI's image job).
The VPS side, including the compose file at `apps/portfolio/compose.yaml`, lives in
[PeteSmith84/vps](https://github.com/PeteSmith84/vps): see its ADR 0001 and runbooks.
