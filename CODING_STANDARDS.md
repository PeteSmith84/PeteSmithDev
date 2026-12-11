# Coding Standards

Judgement calls the reviewer applies. Settled here so they are not raised again; change this file to reopen one.

## Tests

- A test compares a computed value against the Design Token's value read from `tokens.css`, the way the blur test does. "Is set at all" checks (`not none`, `toBeTruthy`) pass on wrong values.
- Each app keeps its own Playwright config, axe block and smoke helpers. Copying between the two apps is accepted; a shared helper would be a third package.

## Components

- A Component sets each property in one place: its scoped `<style>` or its utility classes. Scoped styles are unlayered, so they always beat a utility on the same property. `tokens-only.test.ts` checks custom properties; other properties are the reviewer's call.
- A breakpoint in a scoped `<style>` is `@variant max-sm { … }` under `@reference "tailwindcss";`, so it uses Tailwind's breakpoint rather than a hard-coded width.

## Showcase

- Group headings live in `index.astro` and drawings in `TokenPreview.astro`: a new namespace needs both, as two separate edits.
- A token in a known namespace may have no drawing when one would only repeat its value or needs motion; its name and value are still listed. The unknown-namespace fallback stays so every token is listed.
- Headings name what the tokens are for (Type, Widths, Tilt angle), not the Tailwind namespace.
- The glass card's `used` list names what makes the card glass, not every token it reads. Its 3deg X tilt is a resting pose; previews show the token's maximum.
- Width rulers are capped at the viewport, so nothing scrolls sideways at 390px.
- The Section in the Components group keeps its own padding and centred text: the Showcase shows a Component as it is.

## Content

- A URL field in a content schema names its protocols (`z.url({ protocol: /^https?$/ })`), so a `javascript:` link fails the build.

## Review

- A `shortcut:` comment is an accepted limit. Report it only when the condition it names for upgrading has been met.
