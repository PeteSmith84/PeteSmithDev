import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const src = join(import.meta.dirname, "../src");

// A media query in CSS follows the reduced-motion setting live; a script that reads it misses a change made mid-visit.
test.each(globSync("*.astro", { cwd: src }))("%s gates motion in CSS, leaving its scripts unaware of reduced motion", (file) => {
  const scripts = readFileSync(join(src, file), "utf8").match(/<script[\s\S]*?<\/script>/g) ?? [];
  expect(scripts.join("")).not.toContain("prefers-reduced-motion");
});
