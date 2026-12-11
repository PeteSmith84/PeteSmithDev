import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const tokensCss = readFileSync(fileURLToPath(import.meta.resolve("@petesmith84/design-system/tokens.css")), "utf8");
const tokens = [...tokensCss.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({ name, value }));
const tokenNames = tokens.map((token) => token.name);
const indexTs = readFileSync(fileURLToPath(import.meta.resolve("@petesmith84/design-system")), "utf8");
const componentNames = [...indexTs.matchAll(/default as (\w+)/g)].map(([, name]) => name);

test("Showcase shows every Design Token and Component, with no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");

  expect(tokenNames).toContain("--color-accent");
  for (const name of tokenNames) await expect(page.locator(`code:text-is("${name}")`)).toBeVisible();
  expect(componentNames).toContain("Section");
  for (const name of componentNames) await expect(page.locator(`[data-component="${name}"]`)).toBeVisible();
  const monoLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((font) => font.family === "Geist Mono" && font.status === "loaded");
  });
  expect(monoLoaded).toBe(true);
  await expect(page.locator('script[src*="cloudflareinsights"]')).toHaveCount(0);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("Showcase blur previews apply their blur", async ({ page }) => {
  await page.goto("/");

  const blurs = tokens.filter((token) => token.name.startsWith("--blur-"));
  expect(blurs.length).toBeGreaterThan(0);
  for (const { name, value } of blurs) {
    await expect(page.locator(`[data-token="${name}"]`)).toHaveCSS("backdrop-filter", `blur(${value})`);
  }
});

test("Showcase fits a 390px phone without sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Showcase tilt previews apply the tilt tokens", async ({ page }) => {
  await page.goto("/");

  const value = (name: string) => tokens.find((token) => token.name === name)!.value;
  const perspectives = tokens.filter((token) => token.name.startsWith("--perspective-"));
  expect(perspectives.length).toBeGreaterThan(1);
  for (const { name, value } of perspectives) await expect(page.locator(`[data-token="${name}"]`)).toHaveCSS("perspective", value);

  const box = page.locator('[data-token="--rotate-tilt"] > div');
  const tilted = await box.evaluate((element, angle) => {
    const probe = element.cloneNode() as HTMLElement;
    probe.removeAttribute("class");
    probe.style.transform = `rotateX(${angle}) rotateY(-${angle})`;
    document.body.append(probe);
    const transform = getComputedStyle(probe).transform;
    probe.remove();
    return transform;
  }, value("--rotate-tilt"));
  await expect(box).toHaveCSS("transform", tilted);
});
