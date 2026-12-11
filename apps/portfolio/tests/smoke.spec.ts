import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const beacon = "https://static.cloudflareinsights.com/beacon.min.js";
const tokensCss = readFileSync(fileURLToPath(import.meta.resolve("@petesmith84/design-system/tokens.css")), "utf8");
const accentHex = tokensCss.match(/--color-accent:\s*#(\w{6});/)![1];
const accent = `rgb(${accentHex.match(/../g)!.map((pair) => parseInt(pair, 16)).join(", ")})`;
const spacingPx = parseFloat(tokensCss.match(/--spacing:\s*([\d.]+)rem;/)![1]) * 16;
const orbitPerspective = tokensCss.match(/--perspective-orbit:\s*([^;]+);/)![1];
const orbitMs = [...tokensCss.matchAll(/--orbit-\w+:\s*([\d.]+)s;/g)].map(([, seconds]) => parseFloat(seconds) * 1000);

// Smoke tests stay offline: every off-site request, the analytics beacon included, is aborted.
test.beforeEach(({ page, baseURL }) => page.route((url) => !url.href.startsWith(baseURL!), (route) => route.abort()));

const axeViolations = async (page: Page) =>
  (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze()).violations;

// Reads the outgoing page's pageswap, not pagereveal: Chromium skips the incoming half when Playwright intercepts the document request.
const viewTransitionOnNavigate = async (page: Page) => {
  await page.addInitScript(() => addEventListener("pageswap", (event) => sessionStorage.setItem("transitioned", String(event.viewTransition !== null))));
  await page.goto("/");
  // Chromium snapshots only a page that has painted, and under load goto can return before the first frame.
  await page.evaluate(() => new Promise((painted) => requestAnimationFrame(() => requestAnimationFrame(painted))));
  await page.evaluate(() => { location.href = "/?again"; });
  await page.waitForURL("/?again");
  return page.evaluate(() => sessionStorage.getItem("transitioned"));
};

test("Portfolio loads with the Design System Section and no WCAG 2.2 AA violations", async ({ page, baseURL }) => {
  const foreignRequests: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(baseURL!)) foreignRequests.push(request.url());
  });
  await page.goto("/");

  const section = page.getByRole("region", { name: "About" });
  await expect(section).toBeVisible();
  await expect(section).toHaveCSS("padding-top", "48px");
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(7, 11, 20)");
  const geistLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((font) => font.family === "Geist" && font.status === "loaded");
  });
  expect(geistLoaded).toBe(true);
  // The analytics beacon is the only off-site request.
  expect(foreignRequests).toEqual([beacon]);
  await expect(page.locator(`script[src="${beacon}"]`)).toHaveAttribute("data-cf-beacon", /"token":/);

  expect(await axeViolations(page)).toEqual([]);
});

test("Portfolio opens on the pitch as its only h1, with the skill orbit hidden from assistive tech", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build full-stack .NET platforms.");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByText("Pete Smith · Full-stack .NET developer")).toBeVisible();
  await expect(page.getByText("Agentic AI")).toBeVisible();
  await expect(page.getByRole("main").getByText("Agentic AI", { exact: true }).locator("xpath=ancestor::*[@aria-hidden='true']")).toHaveCount(1);
});

test("The skill orbit turns behind the pitch on desktop, and below it with two rings on a phone", async ({ page }) => {
  const pitch = page.getByRole("heading", { level: 1 });
  const orbit = page.locator("[data-orbit] > [aria-hidden='true']");

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(orbit).toHaveCSS("perspective", orbitPerspective);
  const [desktopPitch, desktopOrbit] = [(await pitch.boundingBox())!, (await orbit.boundingBox())!];
  expect(desktopOrbit.y).toBeLessThan(desktopPitch.y);
  expect(desktopOrbit.y + desktopOrbit.height).toBeGreaterThan(desktopPitch.y + desktopPitch.height);
  await expect(page.getByText("Agentic AI")).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const [phonePitch, phoneOrbit] = [(await pitch.boundingBox())!, (await orbit.boundingBox())!];
  expect(phoneOrbit.y).toBeGreaterThanOrEqual(phonePitch.y + phonePitch.height);
  // Two rings need 22 orbit units of 1.35vw, about 116px at 390px, not the desktop's 34.
  expect(phoneOrbit.height).toBeCloseTo(116, 0);
  await expect(page.getByText("ASP.NET Core")).toBeVisible();
  await expect(page.getByText("Agentic AI")).toBeHidden();
});

test("Portfolio shows one Card per experience and project content file", async ({ page }) => {
  await page.goto("/");

  for (const [name, folder] of [["Experience", "experience"], ["Projects", "projects"]]) {
    const files = readdirSync(new URL(`../src/content/${folder}/`, import.meta.url));
    expect(files.length).toBeGreaterThan(0);
    await expect(page.getByRole("region", { name }).getByRole("article")).toHaveCount(files.length);
  }
});

test("Header nav moves focus and scroll to each section by keyboard, with a visible focus ring", async ({ page }) => {
  // 320px, the WCAG reflow width, wraps the header to its tallest.
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");

  const links = page.getByRole("navigation", { name: "Sections" }).getByRole("link");
  const sections = ["About", "Experience", "Projects", "Contact"];
  await expect(links).toHaveText(sections);
  for (const name of sections) {
    const link = links.filter({ hasText: name });
    await link.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(link).toHaveCSS("outline-color", accent);
    await page.keyboard.press("Enter");

    const section = page.getByRole("region", { name });
    await expect(section).toBeFocused();
    const headerBottom = (await page.getByRole("banner").boundingBox())!;
    const heading = (await section.getByRole("heading", { level: 2 }).boundingBox())!;
    expect(heading.y).toBeGreaterThanOrEqual(headerBottom.y + headerBottom.height);
    await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
    const scrollPadding = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
    // About, at the top of the page, cannot scroll as far as the padding.
    const restingTop = Math.min(scrollPadding, await section.evaluate((element: HTMLElement) => element.offsetTop));
    expect(Math.round((await section.boundingBox())!.y), name).toBeGreaterThanOrEqual(restingTop);
  }
});

test("Sticky header never covers a focused element, tabbing forwards or backwards", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 400 });
  await page.goto("/");

  const header = page.getByRole("banner");
  const tabbable = await page.locator("a[href], button, input, select, textarea, [tabindex]:not([tabindex='-1'])").count();
  // Forwards ends on the last element, so backwards stops one short of leaving the page.
  for (const [key, steps] of [["Tab", tabbable], ["Shift+Tab", tabbable - 1]] as const) {
    for (let step = 0; step < steps; step++) {
      await page.keyboard.press(key);
      const focused = page.locator(":focus");
      if (await header.locator(":focus").count()) continue;
      const headerBox = (await header.boundingBox())!;
      expect((await focused.boundingBox())!.y, await focused.textContent() ?? "").toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
    }
  }
});

test("Contact links point at Pete's email, GitHub and LinkedIn", async ({ page }) => {
  await page.goto("/");

  const contact = page.getByRole("region", { name: "Contact" });
  await expect(contact.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:hello@petesmith.dev");
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/PeteSmith84");
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/in\//);
});

test("Portfolio head carries its title, description and Open Graph tags", async ({ page }) => {
  await page.goto("/");

  const description = "Pete Smith, software engineer: experience, projects and how to get in touch.";
  await expect(page).toHaveTitle("Pete Smith");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Pete Smith");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", "https://petesmith.dev/");
});

test("Built Portfolio HTML carries no source comments", () => {
  const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
  expect(html.match(/<!--.*?-->/gs) ?? []).toEqual([]);
});

test("Portfolio fits a 390px phone without sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Sections reveal as they scroll into view", async ({ page }) => {
  await page.goto("/");

  const heading = page.getByRole("region", { name: "Contact" }).getByRole("heading", { level: 2 });
  await expect(heading).toHaveCSS("translate", `0px ${spacingPx * 2}px`);
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveCSS("translate", "0px");
});

test("Navigating within the site runs a view transition", async ({ page }) => {
  expect(await viewTransitionOnNavigate(page)).toBe("true");
});

test("Once reduced motion is preferred, no animations, transitions or view transitions run", async ({ page }) => {
  // Switched after load: motion gated only at load would keep running.
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("region", { name: "Contact" }).scrollIntoViewIfNeeded();

  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  expect(await viewTransitionOnNavigate(page)).toBe("false");
});

test("The skill orbit spins, and stops when reduced motion is preferred", async ({ page }) => {
  const orbitAnimations = () =>
    page.locator("[data-orbit]").evaluate((orbit) =>
      orbit.getAnimations({ subtree: true }).map((animation) => ({ spin: animation instanceof CSSAnimation, duration: animation.effect!.getTiming().duration })),
    );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  // Tilt transitions may run beside the spins: headless Linux Chromium sends a pointermove at (0, 0) on load.
  const spins = (await orbitAnimations()).filter((animation) => animation.spin).map((animation) => animation.duration);
  // Three rings, each counter-spinning its pills: 3 + 12.
  expect(spins).toHaveLength(15);
  expect(orbitMs).toHaveLength(3);
  expect(new Set(spins)).toEqual(new Set(orbitMs));

  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await orbitAnimations()).toEqual([]);
});

test("The skill orbit tilts toward the mouse, and stops tilting when reduced motion is preferred", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const stage = page.locator("[data-orbit] > [aria-hidden='true'] > *");
  const computed = (transform: string) =>
    stage.evaluate((element, transform) => {
      const probe = document.createElement("div");
      probe.style.transform = transform;
      element.append(probe);
      const value = getComputedStyle(probe).transform;
      probe.remove();
      return value;
    }, transform);

  // (1200, 80) in 1280 x 800 leans the 74deg resting stage 4deg up and 7deg right.
  await page.mouse.move(1200, 80);
  await expect(stage).toHaveCSS("transform", await computed("rotateX(70deg) rotateY(7deg)"));

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.mouse.move(100, 700);
  await expect(stage).toHaveCSS("transform", await computed("rotateX(74deg)"));
});

test("Text part way through its reveal still passes axe", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  const cards = page.getByRole("region", { name: "Projects" }).getByRole("list").first();
  await cards.evaluate((element: HTMLElement) => scrollTo(0, element.getBoundingClientRect().top + scrollY - innerHeight + element.offsetHeight / 4));
  const offset = await cards.evaluate(async (element) => {
    await new Promise(requestAnimationFrame);
    return parseFloat(getComputedStyle(element).translate.split(" ")[1]);
  });
  expect(offset).toBeGreaterThan(0);
  expect(offset).toBeLessThan(spacingPx * 2);

  expect(await axeViolations(page)).toEqual([]);
});

test("Printed sections sit at rest, unmoved by the scroll reveal", async ({ page }) => {
  await page.emulateMedia({ media: "print" });
  await page.goto("/");

  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
