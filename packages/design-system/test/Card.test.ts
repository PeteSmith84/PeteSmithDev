import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Card } from "@petesmith84/design-system";

test("Card renders a glass article with its title, meta line, body and Tags", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Card, {
    props: { title: "Billing engines", meta: "2024 to 2025", tags: ["C#", "KQL"] },
    slots: { default: "<p>Bills customers.</p>" },
  });

  expect(html).toMatch(/<article[^>]*>/);
  expect(html).toMatch(/<h3[^>]*>Billing engines<\/h3>/);
  expect(html).toMatch(/<p[^>]*>2024 to 2025<\/p>/);
  expect(html).toContain("<p>Bills customers.</p>");
  expect(html).toMatch(/<ul[^>]*>\s*<li[^>]*><span[^>]*>C#<\/span><\/li>\s*<li[^>]*><span[^>]*>KQL<\/span><\/li>\s*<\/ul>/);
  expect(html).toContain("bg-glass");
  expect(html).toContain("backdrop-blur-card");
  expect(html).toContain("rounded-card");
});

test("Card leaves out the meta line and Tag list when not given", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Card, { props: { title: "Plain" } });

  expect(html).not.toContain("<ul");
  expect(html).toMatch(/<article[^>]*>\s*<h3[^>]*>Plain<\/h3>\s*<\/article>/);
});
