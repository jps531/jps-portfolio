# Contributing

How changes are made here. [CLAUDE.md](CLAUDE.md) holds the extra rules AI agents follow.

## First: everything a visitor reads is true, and is the owner's own words

This is a personal portfolio, so its words have to sound like the person it's about. A page that
says something untrue, or that reads as if someone else wrote it, is a bug whatever its size:

- Don't state anything that isn't so: dates, titles, figures, what a project did.
- The words on the site are written by the owner. See CLAUDE.md, "The words on the site", for what
  that covers and how an agent works around it.
- In a PR description, quote any change to words visitors read, so it can be reviewed as wording.

## Pull requests

- **One topic per PR**, on a fresh branch from `main`. A fix found along the way that's off topic
  gets its own PR.
- **Show a mockup before changing anything visitors see** (a screenshot or a sketch in the PR or in
  chat), and wait for a yes.
- **CI must be green** before merging (`.github/workflows/ci.yml`): formatting, lint, types, the
  tests, the version check, no placeholder left for the owner's words, the production build, the
  export check, and the accessibility check (axe; it needs `pnpm exec playwright install chromium`
  once). Run the same locally first:

  ```
  pnpm install --frozen-lockfile
  pnpm prettier-check
  pnpm lint
  pnpm typecheck
  pnpm test
  node scripts/release.mjs check
  pnpm build
  node scripts/check-export.mjs
  pnpm a11y
  ```

- Commit messages say why, not only what.

## Tools

Node 22, [pnpm](https://pnpm.io) (the version is pinned in `package.json`'s `packageManager`;
`corepack enable` picks it up), and Python 3 for `pnpm start`, which serves `out/` as plain files. [Prettier](https://prettier.io) formats, ESLint lints, and
TypeScript checks types.

```
pnpm dev                # local site with hot reload, http://localhost:3000
pnpm prettier-write     # format everything
pnpm build && pnpm start  # the static export (out/), served locally the way S3 serves it
```

**Dependencies.** Add one with `pnpm add NAME` (or `pnpm add -D NAME` for a tool), which updates
`package.json` and `pnpm-lock.yaml` together. Commit both.

## Things that must change together

| When you change…                                                               | …also change                                                                                                                                                                                              |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A dependency                                                                   | `package.json` and `pnpm-lock.yaml`, through `pnpm add` or `pnpm install`.                                                                                                                                |
| A colour a visitor reads text on (`tailwind.config.ts`, a badge or card class) | Check its contrast against WCAG 2.2 AA (4.5:1 for normal text, 3:1 for large), in light and dark mode. `pnpm test` checks the badges' gradients and `pnpm a11y` the rest.                                 |
| A section of the page (`src/app/home-page.tsx`)                                | Anything that links to it by its `id`.                                                                                                                                                                    |
| What visitors see                                                              | `version.txt`, `package.json`'s `version` and a CHANGELOG.md entry, in the same PR ([Releases](#releases)). `node scripts/release.mjs check` fails until the three agree.                                 |
| `scripts/release.mjs`                                                          | Its tests in `scripts/release.test.mjs`.                                                                                                                                                                  |
| A file in `content/`                                                           | Its words are the owner's. Add or rename one and also add or rename its slug in `src/app/config/` (skills, passions) or `src/app/home-page.tsx` (cards). The build names any file that's missing a field. |
| Anything in `public/`                                                          | It's published as it is, at the site's root. Keep photos at the size the page draws them at (the export check fails on any file over 1 MiB), and don't put anything there that shouldn't be public.       |
| `scripts/check-a11y.mjs`'s `WAITING` list                                      | Remove an entry once the owner's words fix it, so axe checks that part again.                                                                                                                             |
| `scripts/check-export.mjs`                                                     | Its tests in `scripts/check-export.test.mjs`.                                                                                                                                                             |
| A command or check                                                             | This file's commands, `.github/workflows/ci.yml`, and `deploy.yml` if a deploy runs it too.                                                                                                               |

## Deploys

Every merge to `main` deploys once CI passes on it: the Deploy workflow (`.github/workflows/deploy.yml`)
builds the export, copies it to S3 and clears CloudFront's cache. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
covers the AWS setup, deploying again and going back to an earlier commit.

## Releases

The site's version (`version.txt`, shown in the footer) is MAJOR.MINOR.PATCH: MAJOR for a change in
what the site is (a redesign), MINOR for something new or changed that visitors see, PATCH for a fix.

A PR that changes what visitors see raises it, with its CHANGELOG.md entry, in that same PR; a PR that
changes only docs, tests, tooling or dependencies doesn't. Once it merges and CI passes on `main`, the
Release workflow (`.github/workflows/release.yml`, `scripts/release.mjs`) tags the merge commit
`vX.Y.Z` and publishes a GitHub release with the CHANGELOG entry as its notes; a merge that doesn't
raise the version releases nothing.

## Branches

Trunk-based: `main` is the current state, and every change reaches it through a pull request from
a short-lived branch, merged once CI passes. Suggested protection for `main` (Settings → Rules →
Rulesets, targeting the default branch):

- **Require a pull request before merging**, with 0 required approvals (GitHub doesn't let an
  author approve their own PR, so for one maintainer the checks are the gate).
- **Require status checks to pass**: `checks` (CI).
- **Block force pushes** and **restrict deletions**.
- **Allowed merge method: squash**, so `main` reads as one commit per pull request.

## Don't

- **Don't commit secrets**: `.env*` files and API keys are git-ignored; keep it that way.
- **Don't commit personal details the site doesn't already show** (a phone number, a home address,
  a photo's location data).
- **Don't skip or weaken a check to get green.** Fix the cause.
