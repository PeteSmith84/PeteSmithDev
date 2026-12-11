import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { Orbit } from "@petesmith84/design-system";

test("Orbit renders its slot in front of three decorative rings of skill pills, timed by the orbit tokens", async () => {
  const container = await AstroContainer.create();
  const skills = ["C#", ".NET", "Angular", "SQL Server", "Azure", "TypeScript", "ASP.NET Core", "EF Core", "Playwright", "Docker", "KQL", "Agentic AI"];
  const html = await container.renderToString(Orbit, { props: { skills }, slots: { default: "<h1>Pitch</h1>" } });

  expect(html).toContain("<h1>Pitch</h1>");
  expect(html).toMatch(/<div[^>]*aria-hidden="true"/);
  const rings = [...html.matchAll(/--orbit-(\w+)\)/g)].map(([, ring]) => ring);
  expect(rings).toEqual(["inner", "middle", "outer"]);
  const pills = [...html.matchAll(/<span[^>]*>([^<]+)<\/span><\/span>/g)].map(([, skill]) => skill);
  expect(pills).toEqual(skills);
});
