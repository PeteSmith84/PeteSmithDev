# PeteSmithDev

## Develop

Requires Node and pnpm.

```sh
pnpm install
pnpm --filter portfolio exec playwright install chromium  # once, for the smoke test
pnpm dev      # Portfolio at http://localhost:4321
pnpm verify   # type-check, unit tests, build, smoke test
```
