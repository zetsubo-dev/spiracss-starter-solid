# Dependency security verification

## Dependency audit

On 2026-12-26, `npm run audit:dependencies` reported **0 known vulnerabilities** across development and production dependencies. `npm audit signatures` verified the registry signatures of all 111 audited packages. Recheck the lockfile whenever dependencies change.

This sample pins Solid and `@solidjs/web` to 2.0.6, Solid Router to 2.0.1, Solid Meta to 2.0.0, the Solid Vite plugin to 3.0.1 and Vite to 8.4.6. It uses no dependency overrides.

## Reproduce

Use Node.js 24.24.0 and npm 11.21.3. The lockfile records integrity hashes. The project disables install-time lifecycle scripts in `.npmrc`, so run the build explicitly.

```sh
npm ci
npm run verify:scss
npm run lint:scss
npm run typecheck
npm run build
npm run audit:dependencies
npm audit signatures
```
