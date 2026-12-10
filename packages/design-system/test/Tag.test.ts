import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Tag } from "@petesmith84/design-system";

test("Tag renders its label as a chip styled by Design Tokens", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Tag, { slots: { default: "Azure Functions" } });

  expect(html).toMatch(/<span[^>]*>Azure Functions<\/span>/);
  expect(html).toContain("rounded-chip");
  expect(html).toContain("text-chip");
  expect(html).toContain("border-line");
});
