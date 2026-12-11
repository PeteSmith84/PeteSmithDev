import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const src = join(import.meta.dirname, "../src");
const components = globSync("*.astro", { cwd: src });
const read = (file: string) => readFileSync(join(src, file), "utf8");
const hardCodedValue = /#[0-9a-f]{3,8}\b|\b\d+(\.\d+)?(px|rem|em)\b|\b(rgb|hsl|oklch)a?\(|-\[/gi;

test.each(components)("%s is styled only through Design Tokens", (file) => {
  expect(read(file).match(hardCodedValue)).toBeNull();
});

// Scoped styles are unlayered and always beat @layer utilities, so a utility setting the same custom property never applies.
test.each(components)("%s sets each custom property in its scoped style or in a utility class, never both", (file) => {
  const source = read(file);
  const style = source.match(/<style>([\s\S]*)<\/style>/)?.[1] ?? "";
  const fromUtilities = [...source.matchAll(/\[(--[\w-]+):/g)].map(([, name]) => name);
  expect(fromUtilities.filter((name) => new RegExp(`${name}\\s*:`).test(style))).toEqual([]);
});
