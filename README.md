# jps-portfolio

The personal portfolio website of Paul Sullivan, a lead software engineer: experience, education,
projects, tools, principles and passions on a single page. It's live at
[jeffreypaulsullivan.com](https://jeffreypaulsullivan.com), and each merge to `main` deploys there
once CI passes ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## How it's built

- **Next.js 16 (App Router) and React 19**, written in TypeScript. The whole site is one page,
  `src/app/page.tsx`, exported at build time as plain files in `out/`: nothing runs on a server.
- **Tailwind CSS 3** for styling, with the site's colours in `tailwind.config.ts`, and
  [shadcn/ui](https://ui.shadcn.com) components (built on Radix UI) for the dropdown and popovers.
- **Light and dark mode**, following the visitor's system setting unless they choose one.
- **The words** come from the Markdown files in `public/` and from `src/app/config/`. Every word on
  the site is written by the owner, not by an AI agent ([CLAUDE.md](CLAUDE.md), "The words on the
  site").

## Quick start

Install [Node.js](https://nodejs.org) 22. pnpm's version is pinned in `package.json`, and Corepack,
which comes with Node, installs it:

```
corepack enable
pnpm install
pnpm dev
```

Then open `http://localhost:3000`. The page reloads as you edit.

## Working on the code

```
pnpm prettier-check
pnpm lint
pnpm typecheck
pnpm test
node scripts/release.mjs check
pnpm build
node scripts/check-export.mjs
pnpm a11y
```

These are the checks CI runs on every pull request (`.github/workflows/ci.yml`), plus one more that
fails while any `TODO(owner)` placeholder is left. `pnpm a11y` needs Chromium for Playwright, once:
`pnpm exec playwright install chromium`. A PR should be green before it's merged.
`pnpm prettier-write` fixes formatting, and `pnpm build && pnpm start` serves the static export
(`out/`) at `http://localhost:3000`, the way S3 will (it needs Python 3).

[CONTRIBUTING.md](CONTRIBUTING.md) has the rules (above all: everything a visitor reads is true and
is the owner's own words), what must change together, and the tools. [CLAUDE.md](CLAUDE.md) adds
the rules AI agents follow.

## Versions and releases

The site's version is in `version.txt` and shown in the page's footer. A PR that changes what
visitors see raises it and adds an entry to [CHANGELOG.md](CHANGELOG.md); once it merges and CI
passes, a GitHub release is published for it ([CONTRIBUTING.md, Releases](CONTRIBUTING.md#releases)).

## What's in the repository

| Path                           | What it is                                                                                                                                                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/page.tsx`             | The page: its header, sections and their order                                                                                                                                                                                      |
| `src/app/layout.tsx`           | The HTML shell: font, page title and description                                                                                                                                                                                    |
| `src/app/components/`          | The site's components: cards for experience, education, projects and passions; tool and skill badges; the profile picture, header stripes, section wrapper and dark-mode menu                                                       |
| `src/app/config/`              | What fills the page: names, dates, links and colours, plus the tool, skill and passion lists                                                                                                                                        |
| `src/components/ui/`           | shadcn/ui components (dropdown menu, popover, select)                                                                                                                                                                               |
| `public/`                      | Images, the résumé PDF, and the Markdown each card's text is loaded from. Everything here is published                                                                                                                              |
| `.github/`                     | CI, deploys and releases (`workflows/`), and Dependabot (`dependabot.yml`)                                                                                                                                                          |
| `scripts/`                     | `release.mjs`, which reads the version and CHANGELOG for CI and releases; `check-export.mjs`, which checks the export; `check-a11y.mjs`, which runs axe on it; and the tests, including `contrast.test.mjs` for the badges' colours |
| `docs/DEPLOYMENT.md`           | How the site is deployed, and the one-time AWS setup                                                                                                                                                                                |
| `CONTRIBUTING.md`, `CLAUDE.md` | The rules for changing anything here                                                                                                                                                                                                |

## Dependencies

Dependabot proposes updates once a month, bundled into one PR for npm packages and one for GitHub
Actions, and security fixes as soon as an advisory is published (once "Dependabot security updates"
is turned on under Settings → Code security). It stays inside the version ranges
in `package.json`. A major upgrade is made by hand, with CI to back it.

`package.json`'s `pnpm.overrides` raises two packages that other packages pin to versions with
known vulnerabilities: `postcss` inside `next`, and `postcss-selector-parser` inside
`@tailwindcss/typography`. Remove an override once the package that pinned the old
version no longer does (`pnpm audit` shows whether anything is still vulnerable).
