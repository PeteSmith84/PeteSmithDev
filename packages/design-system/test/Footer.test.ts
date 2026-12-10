import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Footer } from "@petesmith84/design-system";

test("Footer renders a ruled footer around its content in the meta type size", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Footer, { slots: { default: "<p>Pete Smith</p>" } });

  expect(html).toMatch(/<footer[^>]*>\s*<p>Pete Smith<\/p>\s*<\/footer>/);
  expect(html).toContain("border-line");
  expect(html).toContain("text-meta");
});
