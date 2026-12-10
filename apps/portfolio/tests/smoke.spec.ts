import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readdirSync } from "node:fs";

test("Portfolio loads with the Design System Section and no WCAG 2.2 AA violations", async ({ page, baseURL }) => {
  const foreignRequests: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(baseURL!)) foreignRequests.push(request.url());
  });
  await page.goto("/");

  const section = page.getByRole("region", { name: "Hello" });
  await expect(section).toBeVisible();
  await expect(section).toHaveCSS("padding-top", "48px");
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(7, 11, 20)");
  const geistLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((font) => font.family === "Geist" && font.status === "loaded");
  });
  expect(geistLoaded).toBe(true);
  expect(foreignRequests).toEqual([]);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("Portfolio shows one Card per experience and project content file", async ({ page }) => {
  await page.goto("/");

  for (const [name, folder] of [["Experience", "experience"], ["Projects", "projects"]]) {
    const files = readdirSync(new URL(`../src/content/${folder}/`, import.meta.url));
    expect(files.length).toBeGreaterThan(0);
    await expect(page.getByRole("region", { name }).getByRole("article")).toHaveCount(files.length);
  }
});

test("Portfolio fits a 390px phone without sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
