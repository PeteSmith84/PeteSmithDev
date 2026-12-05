import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const src = join(import.meta.dirname, "../src");
const hardCodedValue = /#[0-9a-f]{3,8}\b|\b\d+(\.\d+)?(px|rem|em)\b|\b(rgb|hsl|oklch)a?\(|-\[/gi;

test.each(globSync("*.astro", { cwd: src }))("%s is styled only through Design Tokens", (file) => {
  expect(readFileSync(join(src, file), "utf8").match(hardCodedValue)).toBeNull();
});
