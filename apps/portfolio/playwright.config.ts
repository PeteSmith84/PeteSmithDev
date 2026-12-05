import { defineConfig } from "@playwright/test";

// Own port, so a running dev server on 4321 never clashes with or replaces the build under test.
const url = "http://localhost:4322";

export default defineConfig({
  testDir: "tests",
  use: { baseURL: url },
  webServer: {
    command: "pnpm build && pnpm preview --port 4322",
    url,
  },
});
