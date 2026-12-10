import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Header } from "@petesmith84/design-system";

test("Header renders a sticky glass bar with a labelled nav of in-page Links", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Header, {
    props: { links: [{ href: "#about", label: "About" }, { href: "#contact", label: "Contact" }] },
  });

  expect(html).toMatch(/<header[^>]*>\s*<nav[^>]*aria-label="Sections"/);
  expect(html).toMatch(/<li[^>]*><a[^>]*href="#about"[^>]*>About<\/a><\/li>\s*<li[^>]*><a[^>]*href="#contact"[^>]*>Contact<\/a><\/li>/);
  expect(html).toContain("focus-visible:outline-accent");
  expect(html).toContain("sticky");
  expect(html).toContain("bg-glass");
  expect(html).toContain("backdrop-blur-bar");
});
