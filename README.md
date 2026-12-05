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
