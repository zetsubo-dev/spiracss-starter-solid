# spiracss-starter-solid

A Solid 2 sample for SpiraCSS 0.7.1 with native CSS `@scope`.

## Runtime and setup

Use Node.js **24.24.0 (24 LTS)** and npm **11.21.3** (`.node-version` / `.nvmrc`). Dependencies are pinned and locked.

```sh
npm ci
npm run verify:scss
npm run lint:scss
npm run typecheck
npm run build
npm run audit:dependencies
npm audit signatures
```

Run `npm run dev` to browse `/` and `/about/`. Home is styled. About provides HTML for the SCSS generation exercise.

The Solid Vite plugin runs in start mode with SSR enabled. SolidStart 2.2.5 requires Solid 1 and a router version below 2. This sample uses Solid 2 and declares both lazy routes in `src/App.tsx` with Solid Router 2.

`npm run build` renders both routes to HTML and includes the scripts for hydration. **Publish only `dist/client/`** at the site root. The host should serve `index.html` for directory URLs. To add a page, update the routes in `src/App.tsx` and the paths in `vite.config.ts`.

`npm run preview` uses the request handler in `dist/server/server.js`. To test the static files, serve `dist/client/` directly. Configure missing pages on your host. The sample has no catch-all route.

## Portable SCSS contract

All eight samples share 33 identical SCSS files under `src/components/`, `src/styles/` and `src/assets/css/`. Seven samples are runnable. The eighth contains the SCSS structure alone.

```scss
@use "styles/partials/global" as *;
@use "sass:meta";

@scope (.hero-section) {
  :scope {
    @include meta.load-css("scss");
    > .hero-title { /* parent-owned placement */ }
  }
}
```

Only component roots use `@scope`. Keep the root include inside `:scope` and use class selectors for child Blocks under `scss/`. This requires a browser that supports CSS `@scope`.

`src/App.tsx` imports `global.scss` followed by `common.scss`. Each page imports its own entry. In the static HTML, the shared stylesheet precedes the page stylesheet. The development server can inject the page styles first.

Sass resolves bare imports from `src/`. The generator uses `scope-explicit`. Run `npm run verify:scss` to check shared file hashes and scoping rules. Synchronize shared changes across samples and update the manifest together.

## HTML-first practice and AI

Select `<main class="about-flow">...</main>` in `src/components/pages/about/AboutFlow/AboutFlow.tsx` and run **Generate SpiraCSS SCSS from Root** or the HTML CLI. Add the generated component with `@use` to `src/assets/css/about.scss`. Read `spiracss-ai-agent-doc.md` first. The full guide is optional.

`jsx.dialect: "solid"` tells the CLI how to interpret Solid's `class` arrays and `<For>`. The source linter cannot resolve the optional class or data-driven variant and state in `CardList.tsx`. To check the concrete markup, lint the rendered `section.card-list` from `dist/client/index.html`.

## Images

This sample contains no images. If you add some, [`@spiracss/image-pipeline`](https://www.npmjs.com/package/@spiracss/image-pipeline) can optimize the source files, or convert the images in a static build and update their references. It is a separate package and is not installed here.

## Dependency security

The project disables install-time lifecycle scripts in `.npmrc`. Run the build explicitly. If a future native dependency needs an install step, inspect that package and approve a targeted rebuild.

Use `npm ci` with the lockfile. Run `npm run audit:dependencies` for development and production dependencies. Avoid forced upgrades, advisory suppression and speculative overrides. Audits only cover known advisories at check time.

On 2026-12-26, npm reported **0 known vulnerabilities** and verified the registry signatures of all 111 audited packages. See [SECURITY.md](SECURITY.md) for reproduction steps.

## Visual parity verification

On 2026-12-26, full-page PNGs of Home and About matched byte-for-byte across all seven runnable samples in Chromium at 1366×900 and 390×844 (mobile user agent), both at DPR 1. The comparison waited for fonts and animations and used no masks or pixel tolerance.

Repeat the comparison after changing markup, copy or styles. These results cover only the tested browser and viewports.
