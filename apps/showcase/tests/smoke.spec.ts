import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const tokensCss = readFileSync(fileURLToPath(import.meta.resolve("@petesmith84/design-system/tokens.css")), "utf8");
const tokenNames = [...tokensCss.matchAll(/^\s*(--[\w-]+):/gm)].map((match) => match[1]);

test("Showcase shows every Design Token and the Section, with no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");

  expect(tokenNames).toContain("--color-accent");
  for (const name of tokenNames) await expect(page.locator(`code:text-is("${name}")`)).toBeVisible();
  await expect(page.getByRole("region", { name: "Section" })).toBeVisible();
  const monoLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((font) => font.family === "Geist Mono" && font.status === "loaded");
  });
  expect(monoLoaded).toBe(true);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
