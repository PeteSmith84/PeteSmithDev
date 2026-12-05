import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Section } from "@petesmith84/design-system";

test("Section renders a labelled section with its heading, content and token classes", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Section, {
    props: { id: "about", title: "About" },
    slots: { default: "<p>Hello</p>" },
  });

  expect(html).toMatch(/<section[^>]*id="about"[^>]*aria-labelledby="about-heading"/);
  expect(html).toMatch(/<h2[^>]*id="about-heading"[^>]*>About<\/h2>/);
  expect(html).toContain("<p>Hello</p>");
  expect(html).toContain("bg-surface");
  expect(html).toContain("text-ink");
  expect(html).toContain("p-section");
  expect(html).toContain("text-heading");
});
