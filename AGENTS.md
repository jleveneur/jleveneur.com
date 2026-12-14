# AGENTS.md

Instructions for AI coding agents. Humans should read [`README.md`](README.md);
this is a condensed set of rules, not an explanation of why they exist.

---

## 1. Before you finish

```bash
bun run check
```

Format check, type-aware lint, typecheck, Knip (dead code), React Doctor, and
unit tests. CI runs the same plus `bun run build` and the browser suite. If a
failure looks pre-existing, confirm that on a clean tree instead of assuming.

Faster individual loops: `bun run format`, `bun run lint`, `bun run typecheck`,
`bun run knip`, `bun run react-doctor`, `bun run test`.

Run `bun run test:e2e` after touching a page, the contact form, or the proxy.
It builds the site, starts it, and follows the contact form into its outbox
the way a person would.

Lefthook also runs formatting and syntax-only lint on commit, commitlint on the
message, and typecheck and tests on push. They are a convenience, not the gate.

---

## 2. Repository shape

```
src/app            Routes, all under [locale] (French at /, English at /en)
src/components     The site's components
src/content        Every word on the site, in both languages
src/lib            Environment, logger, contact form, outbox, rate limit
src/i18n           Locale routing
e2e/               Playwright journeys
deploy/            The container's compose file, its Caddy site, github-env.sh
```

The TypeScript, Oxlint, commitlint and Lefthook configuration, and the CI,
release and deploy workflows, come from
[jleveneur/config](https://github.com/jleveneur/config): change them there, not
here. The server this deploys to is
[jleveneur/vps](https://github.com/jleveneur/vps).

---

## 3. Non-negotiables

These fail `bun run check`, so there is no version of "just for now":

- **No `any`.** Use `unknown` and narrow. No non-null assertions (`!`).
- **No unawaited promises.** A floating promise in a request handler is silent
  data loss.
- **No `console`.** Use `logger` from `@/lib/logger`. `console.warn` and
  `console.error` remain available for scripts and config.
- **No secrets in code, tests, or fixtures.**
- **No ad hoc `process.env` reads.** Add the variable to `src/lib/env.ts`,
  which validates it at startup.
- **Validate every external input with Zod** at the boundary: the contact
  form, and anything a third party returns.

---

## 4. Conventions

- Files and directories: `kebab-case`. Types and components: `PascalCase`.
  Functions and variables: `camelCase`.
- Tests sit beside the code as `*.test.ts` and run with `bun test`. Browser
  journeys live in `e2e/*.spec.ts`.
- Bun installs, tests, type-checks (`bun check`), and runs the scripts. Knip
  runs as `knip-bun`.
- Import across folders with the `@/` alias, never `../`. Relative imports
  carry no extension.
- Type-only imports use `import type`.
- React Server Components by default; `"use client"` only where interactivity
  requires it.
- Words go in `src/content`, in both languages, never inline in a component.

---

## 5. Adding a dependency

1. Check it is not already solved by something in the repository.
2. Pin exact versions. No ranges: Renovate proposes the bumps.
3. Run `bun run knip`. An unused dependency is a failing check, not a warning.

---

## 6. Working style

- **Prefer editing over adding.** A new file that overlaps an existing one is a
  future inconsistency.
- **Do not create documentation files** unless asked.
- **Do not weaken a check to make it pass.** Fix the cause.
- **Verify behaviour by running something.** Reading code is a hypothesis; the
  test result is evidence.
- **Say what you are unsure about.**

---

## 7. Commits and releases

[Conventional Commits](https://www.conventionalcommits.org):
`feat(scope): summary`, `fix: ...`, `chore(deps): ...`.

The type decides the site's release: release-please turns the squashed pull
request titles into the next version and CHANGELOG.md, and merging its release
pull request deploys. `feat` bumps the minor, `fix` and `perf` the patch, `!`
the major; `refactor`, `build` and `revert` are released too. `docs`, `test`,
`ci` and `chore` stay out of the changelog and make no release on their own, so
do not use them for a change production needs. Never edit CHANGELOG.md or
`.release-please-manifest.json` by hand.
