# Notes for Claude

The rules for working here are in [CONTRIBUTING.md](CONTRIBUTING.md): read it first. Everything in
it applies; this file adds what it doesn't say.

## Priorities

1. **No lies.** Everything anyone reads must be true: the site, docs, PR descriptions, and what you
   say in chat. Don't state what you haven't checked; check a figure before quoting it, and say so
   when something is an inference rather than a fact.
2. **The words on the site are the owner's.** See below; this rule has no exceptions.
3. **Intuitive.** Plain words a reader understands at a glance, in docs, PRs and chat.

## The words on the site

**Never write prose that ends up on the site**: no sentences, paragraphs, blurbs, intros, headings,
taglines, descriptions or bullet points. That covers every word a visitor can see or hear, including
alt text, `aria-label`s and other screen-reader text, link text, button labels, the page title, the
meta description and link-preview text. The owner writes all of it, so the site keeps a genuine
human voice.

- **Where a change needs words, leave a placeholder**: `TODO(owner): <what's needed>`, for example
  `TODO(owner): alt text for the Adtran header photo`. Don't write a draft for the owner to edit. List
  every placeholder in the PR description. CI fails while any is left in `src/` or `public/`, so
  none can reach the live site.
- **Reviewing is welcome.** Point out spelling, grammar, inconsistencies (a tense that changes, a
  name spelled two ways) and anything that may be untrue. Quote the line and the fix, in chat or the
  PR description. Apply a fix only when the owner has approved that exact fix.
- **Moving words without changing them is allowed**, such as moving content into a new file format.
  The PR says the text is unchanged and how that was checked.
- **Not prose:** a proper name spelled the way its owner spells it (a tool, a company, a school),
  dates, and URLs. You may enter these when the owner has said which ones to add.

## The site

- It isn't live yet. It builds as a static export (`out/`). Once CI passes on `main`, the Deploy
  workflow copies it to S3 behind CloudFront, for `jeffreypaulsullivan.com`; the AWS setup and the
  move from Amplify are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). When it's live, this section
  says so.
- **Every merge to `main` deploys.** Don't merge anything that isn't ready for visitors.
- Everything in `public/` is published. Don't add a file there that shouldn't be public.
- **Show a mockup in chat before changing anything visitors see**, and wait for a yes.
- **Accessibility is part of done:** WCAG 2.2 AA. Check light mode, dark mode and a phone-sized
  screen, and use the keyboard alone. Headings in order, a name for every control, alt text for every
  meaningful image (its words come from the owner), contrast at 4.5:1 for normal text. Motion
  respects `prefers-reduced-motion`.
- Reuse the site's components (`src/app/components/`, and the shadcn/ui ones in `src/components/ui/`)
  rather than making new ones.

## Pull requests

- One topic per PR, on a fresh branch from `origin/main`, targeting `main`. Squash merges. Never
  force-push.
- In the description, flag the wording to check, list any `TODO(owner)` placeholders, and state
  nothing you haven't verified.
- A PR that changes what visitors see raises the version and adds its CHANGELOG.md entry
  ([CONTRIBUTING.md, Releases](CONTRIBUTING.md#releases)). Say in the description which part of the
  version it raises and why. The CHANGELOG is read on GitHub, not on the site, so you may write its
  entries; the owner reviews them in the PR.

## Personal details

- Use the owner's email only to identify them. Never put it, or any other personal detail, into a
  request to an outside service.
- Contact details on the site are the owner's to choose and write.

## Other sites

- The site links to and embeds other sites (Behance, LinkedIn, X, news articles). Don't scrape them
  or use their private APIs. If you can't load one from your environment, say so rather than
  guessing whether it works.
