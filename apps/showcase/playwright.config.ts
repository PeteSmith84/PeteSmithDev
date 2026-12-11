import { defineConfig } from "@playwright/test";

// Own port, so a running dev server on 4323 never clashes with or replaces the build under test; SMOKE_PORT gives a parallel run its own.
const port = Number(process.env.SMOKE_PORT ?? 4324);
const url = `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests",
  use: { baseURL: url },
  webServer: {
    command: `pnpm build && pnpm preview --port ${port}`,
    url,
  },
});
