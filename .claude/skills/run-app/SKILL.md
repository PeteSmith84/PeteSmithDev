---
name: run-app
description: Serve the Portfolio or Showcase build on a port of your own and probe it with a throwaway Playwright spec. Use when running the app, checking a UI change in the page, or reproducing a UI bug, above all beside other agents.
---

Each app's Playwright config builds the app and serves it with `astro preview`. `SMOKE_PORT` moves that server to a port of your own, so parallel runs never meet. The defaults are Portfolio 4322 and Showcase 4324; dev servers use 4321 and 4323.

1. **Pick a port** in 4330–4399 that `netstat -ano | grep LISTEN` shows free.
2. **Probe.** Write `apps/<app>/tests/probe-<topic>.spec.ts`. Read the page through `page.evaluate`, `boundingBox` and `getComputedStyle` and print the values with `console.log`. Save screenshots to your scratchpad. Run only the probe:

   ```sh
   SMOKE_PORT=<port> pnpm --filter <portfolio|showcase> exec playwright test tests/probe-<topic>.spec.ts
   ```

   Playwright starts the server and stops it when the run ends.
3. **Clean up.** Delete the probe spec. You are done when `git status` lists no `probe-` file and nothing is listening on your port.

The same `SMOKE_PORT=<port>` prefix runs the real smoke suite: add `-g "<test name>"` to run one test.

## Gotchas

- Every run builds into the same `apps/<app>/dist`. A run that starts while yours is reading can swap the build under you. When a result surprises you, run it again before you trust it.
- `page.mouse.move` fires no event outside the viewport: a 1280px-wide page takes x from 0 to 1279.
- CI runs headless Chromium on Linux, which can send a `pointermove` at (0, 0) on load; Windows does not. To reproduce a CI-only failure, start Docker Desktop and run the suite in `mcr.microsoft.com/playwright:v<installed version>-noble` with `--cpus=2`, from a tar of `git ls-files` (`tar --force-local` on Windows), after `npm i -g pnpm` and `pnpm install --frozen-lockfile`.
