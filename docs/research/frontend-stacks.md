# Front-end stacks of five reference portfolios

Research date: 2026-12-05. The evidence comes from the live sites: `curl -sI` and `curl -sL` with a generic User-Agent, plus fetched JS and CSS bundles, and from public GitHub repos where they exist.
**Confirmed** means a direct marker was seen. **Inferred** means the signal is indirect.

## 1. Summary

| Site | Framework | Styling | Animation / 3D | Hosting / CDN | Confidence |
|---|---|---|---|---|---|
| jonooliver.dev | Astro 4.16.18, static pages with view transitions | Tailwind CSS v3 with custom tokens | Vanilla JS, plus a hand-written raw WebGL shader (no library) | Cloudflare (Pages inferred) | High |
| fsansalvadore.com | Middleman 4 (Ruby static site generator), jQuery 3.4.1 | Hand-written SCSS | ScrollReveal, Tilt.js 1.2.1, jquery.paroller | Aruba.it shared hosting | High (repo plus live markers) |
| brittanychiang.com | Next.js (Pages Router, static export), React 18.2.0 | Tailwind CSS v3.3.2 | Framer Motion | Vercel | High |
| mattfarley.ca | Astro (version unknown), almost no client JS | Bulma (version not determined), Adobe Fonts, Font Awesome kit | None found | Netlify | High for Astro and Bulma |
| olaolu.dev | Next.js 16.2.12 (App Router, Turbopack, server mode), React 19 | CSS Modules | None found (IntersectionObserver only) | Netlify (with the Next.js runtime) | High (public repo) |

## 2. Per-site evidence

### jonooliver.dev
- Framework, **confirmed**: `<meta name="generator" content="Astro v4.16.18">`. The HTML has 846 `data-astro-cid` attributes, and the assets sit under `/_astro/` (`/_astro/hoisted.CP-JRmMr.js`, `/_astro/_page_.DN3IGAPC.css`).
- Client routing, **confirmed**: `hoisted.CP-JRmMr.js` listens for `astro:page-load` and `astro:before-swap`, which are the Astro view-transitions (ClientRouter) events. The CSS includes `.astro-route-announcer`.
- Styling, **confirmed**: the HTML uses Tailwind utility classes (`sticky top-0 z-40 border-b border-line/70 bg-paper/70 ... backdrop-blur-md`), so the theme has custom colour tokens (`ink`, `paper`, `line`). The CSS `studio-route-hash.NAAlW7-N.css` starts with the Tailwind v3 preflight (`--tw-content: ""`, `border-color:#e5e7eb`). Calling it v3 rather than v4 is **inferred** from that preflight.
- Animation and 3D, **confirmed**: `hoisted.CP-JRmMr.js` is hand-written vanilla JS: a typing rotator and a slider that use `IntersectionObserver` and respect `prefers-reduced-motion`. It lazy-loads `/_astro/folded-paper.DqDB-Pp2.js`, which holds raw GLSL shaders (`attribute vec2 aPos; ... uniform vec2 uRes`). No Three.js, GSAP or other library markers were found.
- Hosting: `Server: cloudflare` and `CF-RAY: a6514f8aef5c956e-LHR` are **confirmed**. That the origin is Cloudflare Pages is **inferred**: the headers `Access-Control-Allow-Origin: *`, `referrer-policy: strict-origin-when-cross-origin` and `Cache-Control: public, max-age=0, must-revalidate` match the Pages defaults, and no origin server header is exposed.
- There is no public repo. `github.com/jonooliver` has only `fed-fundamentals-assessment`, `nuxt-3-tutorial` and `nuxt-sandbox`.

### www.fsansalvadore.com
- Hosting, **confirmed**: `Server: aruba-proxy`, `X-ServerName: webx.aruba.it`, `X-Aruba-WAF: Enabled`.
- Libraries, **confirmed** from the HTML: `code.jquery.com/jquery-3.4.1.min.js`, `https://unpkg.com/scrollreveal`, `https://cdnjs.cloudflare.com/ajax/libs/tilt.js/1.2.1/tilt.jquery.min.js`, `/javascripts/jquery.paroller.min.js` and `/javascripts/site.js`. The file `site.js` is transpiled ES (`"use strict";var loader=...`) with 18 `$(` jQuery calls.
- Generator, **confirmed** by the repo: [fsansalvadore/website2020](https://github.com/fsansalvadore/website2020). Its `Gemfile` lists `middleman ~> 4.2`, `middleman-sprockets`, `sprockets-es6` and `middleman-autoprefixer`. `source/` has `index.html.erb`, `layouts/layout.erb` (which includes `jquery.paroller.min.js`), `stylesheets/*.css.scss` and `javascripts/site.js.es6`. The live paths `/stylesheets/site.css` and `/javascripts/site.js` match. That the live site was built from this repo is **inferred**: the repo was last pushed in 2023-04, and the live footer has a later date.
- The meta description says "React — Ruby on Rails — Jamstack", but that describes the author's skills, not this site. React was not found in any loaded script.

### brittanychiang.com
- Hosting, **confirmed**: `Server: Vercel`, `X-Vercel-Id: lhr1::26krx-...`, `X-Vercel-Cache: HIT`.
- Framework, **confirmed**: the page has `__NEXT_DATA__` with `"nextExport":true` and `"page":"/"`. The assets are `/_next/static/chunks/pages/_app-d62a091086763b0a.js` and `pages/index-...js`. Because the paths contain `pages/`, this is the Pages Router. Because `nextExport` is true, the output is static.
- React version, **confirmed**: `framework-2c79e2a64abdb08b.js` contains `"18.2.0"` and `react-dom.production`.
- Styling, **confirmed**: `/_next/static/css/1205f04d95fac248.css` has the header `tailwindcss v3.3.2`. The classes are Tailwind utilities (`bg-slate-900 ... selection:bg-teal-300`, `lg:w-[48%]`), and fonts load through `next/font` (`__variable_20b187`).
- Animation, **confirmed**: `_app-d62a091086763b0a.js` contains `Symbol.for("motionComponentSymbol")` and `framerAppearId`, which are Framer Motion internals.
- The footer, **confirmed** as author-stated: "Built with Next.js and Tailwind CSS, deployed with Vercel."
- The current site's source is not public. The public repo [bchiang7/v4](https://github.com/bchiang7/v4) is the older site: its `package.json` has `gatsby ^3.4.1`, `react ^17.0.2` and `styled-components ^5.3.0`, and the live site itself describes it as "An old portfolio site built with Gatsby".

### mattfarley.ca
- Hosting, **confirmed**: `Server: Netlify`, `X-Nf-Request-Id: 01M92HD...`, `Cache-Status: "Netlify Edge"; hit`.
- Framework, **confirmed**: the stylesheet is `/_astro/BaseHead.5fJ9_9Hx.css`, so the site has an Astro component named `BaseHead`. The only script on the page is a small inline `<script type="module">` that toggles `.navbar-burger`. The page has no generator meta tag and no `data-astro-cid` (no scoped styles are used), so the Astro version is unknown.
- Styling, **confirmed**: the HTML uses Bulma classes (`navbar is-transparent`, `hero is-white`, `columns is-centered`, `button is-primary is-outlined is-rounded`), and the footer has the badge `<div class="made-by-bulma"><a href="https://bulma.io">`. That the version is Bulma 0.9.x is **inferred**: the 219 KB CSS has no `--bulma-` custom properties, and Bulma 1.x uses them.
- External assets, **confirmed**: `https://use.typekit.net/ojv4ekx.css` (Adobe Fonts) and `https://kit.fontawesome.com/9bdc906322.js`.
- The page lists the author's tools: "Astro JS, Bootstrap, Bulma, GitHub, Netlify". No animation or 3D library was found. The "three" match in the HTML was the Bulma class `is-three-fifths`.
- No public repo was found. A GitHub search for `mattfarley` returns only third-party clones.

### olaolu.dev
- Hosting, **confirmed**: `Server: Netlify`, `X-Nf-Request-Id`, `Cache-Status: "Next.js"; hit`, `X-Nextjs-Prerender: 1, 1`, `X-Nextjs-Stale-Time: 300`.
- Framework, **confirmed**: `/_next/static/chunks/turbopack-1_i_x5tv1q_ha.js` shows the Turbopack build. Chunk `31iarpvmym1z2.js` contains `window.next={version:"16.2.12",appDir:!0}`, so this is the App Router, and it bundles React `"19.3.0-canary-3f0b9e61-20260317"` (Next's vendored React).
- Repo, **confirmed**: [whizkydee/olaolu.dev](https://github.com/whizkydee/olaolu.dev).
  - `package.json` has `next ^16.0.0`, `react ^19.2.0`, `clsx`, `gray-matter` and `marked` (Markdown content) and TypeScript 5.9. It has no styling or animation dependencies.
  - `netlify.toml` uses `@netlify/plugin-nextjs` and publishes `.next`.
  - `next.config.ts` defines `redirects()` and `headers()` and has no `output: 'export'`, so the site runs in Next server mode (prerendered pages with revalidation), not as a static export.
- Styling, **confirmed**: the classes are CSS Modules, for example `SiteHeader-module__gsr0IW__header` and `NavLinks-module__nkitmG__nav`. A local SF UI Text font loads through `next/font`.
- Animation: no GSAP, Three.js, Framer Motion or Lenis strings were found in the seven chunks loaded on the home page. One chunk uses `IntersectionObserver`.

## 3. Patterns across the sites

- Four of the five sites are React or Astro, and none uses Angular. Two use Next.js (Brittany Chiang, Olaolu), two use Astro (Jono Oliver, Matt Farley) and one uses Middleman with jQuery (Sansalvadore).
- Most of them output static files:
  - Jono Oliver, Matt Farley, Brittany Chiang and Sansalvadore all produce static HTML, CSS and JS. Any static server, such as nginx in a Docker container on a VPS, could serve them without a Node runtime.
  - Olaolu is the exception: it uses Next server features (redirects, headers, ISR). Self-hosting it would need `next start` (Node) in a container, or a rewrite to `output: 'export'` with the redirects moved into nginx.
- Styling is split three ways: Tailwind on two sites, a CSS framework (Bulma) on one, and component-scoped CSS (CSS Modules, SCSS) on the others. Tailwind and CSS Modules both carry over directly to Angular. Angular also scopes component styles by default (emulated encapsulation), which plays a similar role to CSS Modules or Astro scoped styles.
- The motion libraries are light. Only Framer Motion (React-only) and small jQuery or vanilla libraries appear. GSAP, Three.js and Lenis were not found on any of the five sites. Jono Oliver's 3D-looking effect is about 4.5 KB of raw WebGL.
- What this means for someone who knows Angular:
  - Astro is closest to plain HTML with components. It can host islands from several frameworks, but Angular has no official Astro integration (see open questions).
  - Next.js requires React.
  - Angular itself can produce a static output: its prerendering (SSG) writes HTML files that nginx can serve.
- Hosting: these sites run on Vercel, Netlify (two) and Cloudflare, plus one shared PHP-style host. None is visibly self-hosted on a VPS, but every static output above could be.

## 4. Guide summary (secondary source)

Source: [Hostinger, "Web developer portfolio"](https://www.hostinger.com/tutorials/web-developer-portfolio/), updated 2026-08-25, by Alma F. and Wanda C. It is a vendor tutorial, so treat it as secondary and partly promotional.

- **Content**: a short bio, 2-5 strong projects (what each does, your role, the tech used, live and source links), your tech stack, social proof, a resume or timeline, a clear statement of availability, and contact details.
- **Leave out**: generic school assignments, skills you could not discuss in an interview, and screenshots that do not explain the work.
- **Design**:
  - The design should match the work you want to be hired for, and keep one consistent theme.
  - Keep navigation in proportion to the size of the site.
  - Test animation on a real phone.
  - Give every page a clear call to action.
- **Stack**: build with a tool you already know. The guide gives no specific framework advice. The portfolios it cites use React, Next.js, Vue, Tailwind, Three.js, GSAP, Webflow, Framer and Eleventy.
- **Self-promotion**: it links to Hostinger hosting, its website builder, its AI agent and its partner programme.
- **Overlap with this list**: it features Brittany Chiang, Matt Farley and Olaolu Olawuyi by name, but not Jono Oliver or Sansalvadore. It says Olaolu "works mainly with JavaScript, React, and Vue.js". That describes his skills, and the live site is React/Next.

## 5. Open questions

- **jonooliver.dev origin**: Cloudflare Pages versus Workers or another origin behind Cloudflare is inferred only. The source is not public.
- **Versions not determined**: the Astro version for mattfarley.ca and the exact Bulma version (0.9.x is inferred).
- **Brittany Chiang's current source** is not public. Its versions come from the bundles alone.
- **Pages not checked**: the home pages are the only pages inspected. Inner pages, such as project pages, might load more libraries.
- **fsansalvadore.com repo match**: whether the live site matches the 2023 repo exactly (inferred).
- **Angular in Astro**: whether Angular islands are needed would require checking the current Astro integrations list. This research did not check it.
