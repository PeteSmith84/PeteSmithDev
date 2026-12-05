import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("Portfolio loads with the Design System Section and no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");

  const section = page.getByRole("region", { name: "Hello" });
  await expect(section).toBeVisible();
  await expect(section).toHaveCSS("padding-top", "64px");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
