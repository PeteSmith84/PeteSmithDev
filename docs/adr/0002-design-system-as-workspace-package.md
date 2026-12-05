# Design System as a workspace package with framework-neutral tokens

The Design System is a separate package from day one, living in a pnpm monorepo (`packages/design-system`, consumed by `apps/portfolio` via workspace link) rather than its own repo, so token changes need no publish step; it moves to GitHub Packages when a site outside this repo needs it. Design Tokens are plain CSS (Tailwind v4 theme, emitting CSS custom properties) so future Angular sites can use them; Components are Astro and would be rebuilt per framework against the same tokens.

## Considered Options

- Tokens-only inside the portfolio, extract later: rejected, the author wants the package boundary from the start.
- Framework-neutral components (web components): rejected as extra work away from the stack being learned.
