# jleveneur.com

Julien Leveneur's site: a bilingual Next.js app (French at `/`, English at
`/en`) whose pages are prerendered, with a contact form that sends through
Resend. It runs as a container on a VPS, behind Caddy.

## Develop

```bash
bun install
bun run dev        # http://localhost:3001
bun run check      # format, lint, typecheck, Knip, React Doctor, unit tests
bun run test:e2e   # builds and starts the site, then drives it in Chromium
```

Without `RESEND_API_KEY`, contact messages go to `.mail/` instead of being
sent.

## Ship

Merging to `main` deploys nothing. release-please keeps a release pull request
open with the next version and its CHANGELOG.md entry, worked out from the
Conventional Commits since the last release; merging it publishes
`site@v<version>`, and [deploy.yml](.github/workflows/deploy.yml) builds the
image, pushes it to GHCR and starts it on the VPS. Roll back with
`gh workflow run deploy.yml -f ref=<older release or commit>`.

The production values live in the repository's `production` environment,
pushed from a local file with [deploy/github-env.sh](deploy/github-env.sh). The
workflows and the shared configuration come from
[jleveneur/config](https://github.com/jleveneur/config); the server, its shared
services and the deploy account are in jleveneur/vps.
