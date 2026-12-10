import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Section } from "@petesmith84/design-system";

test("Section renders a labelled section with its heading, content and token classes", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Section, {
    props: { id: "about", title: "About" },
    slots: { default: "<p>Hello</p>" },
  });

  expect(html).toMatch(/<section[^>]*id="about"[^>]*aria-labelledby="about-heading"[^>]*tabindex="-1"/);
  expect(html).toContain("scroll-mt-4");
  expect(html).toMatch(/<h2[^>]*id="about-heading"[^>]*>About<\/h2>/);
  expect(html).toContain("<p>Hello</p>");
  expect(html).toContain("text-ink");
  expect(html).toContain("py-section");
  expect(html).toContain("text-label");
  expect(html).toContain("text-accent");
});
