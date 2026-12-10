import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Link } from "@petesmith84/design-system";

test("Link renders an accent anchor to its href with a visible focus ring", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Link, {
    props: { href: "mailto:hello@petesmith.dev" },
    slots: { default: "Email" },
  });

  expect(html).toMatch(/<a[^>]*href="mailto:hello@petesmith.dev"[^>]*>Email<\/a>/);
  expect(html).toContain("text-accent");
  expect(html).toContain("focus-visible:outline-accent");
});
