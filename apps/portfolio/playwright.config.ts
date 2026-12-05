import { defineConfig } from "@playwright/test";

// Own port, so a running dev server on 4321 never clashes with or replaces the build under test.
const port = 4322;
const url = `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests",
  use: { baseURL: url },
  webServer: {
    command: `pnpm build && pnpm preview --port ${port}`,
    url,
  },
});
