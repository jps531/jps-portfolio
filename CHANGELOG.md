# Changelog

What changed in each version of the site. The version live on the site is in its footer. Versions are
MAJOR.MINOR.PATCH: MAJOR for a change in what the site is (a redesign), MINOR for something new or
changed that visitors see, PATCH for a fix ([CONTRIBUTING.md](CONTRIBUTING.md#releases)).

## 0.6.0

- **Soft Skills and Principles open in place.** Each one is a card with its colour as a tile behind
  its icon, two across on wider screens. Clicking or tapping its name opens its description
  underneath, and an arrow shows it can open. Any number can be open at once. The pop-up they used
  before is gone.
- **Three new principles:** Leadership, Responsible AI Usage and Active Learning.
- **"Organized" is now "Organization", and "Success Driven" is now "Success".**
- **Small wording fixes** in the Organization, Success, Customer Interaction, Clear, Consistent
  Designs and Empathy descriptions.

## 0.5.0

- **Tools and Technologies is in groups**, each on its own card with its heading, two across on wider
  screens: Languages, Frontend, Backend, Data Handling, Testing and Linting, Web Hosting and
  Analytics, Code Management, Development Tools, Organization and Design Tools.
- **34 new tools**: Rust, Go, PyQt, FastAPI, Prefect, pandas, NumPy, Pillow, Shapely, pyproj,
  PyYAML, Beautiful Soup, Vitest, Jest, pytest, Playwright, Ruff, ESLint, jsx-a11y, AWS, NGINX,
  Let's Encrypt / Certbot, Cloudflare Turnstile, Cloudinary, Bitbucket, GitHub Actions, Dependabot,
  JetBrains, uv, Claude Code, Microsoft Copilot, Confluence, Jama and draw.io.
- **"TRPC" is now "tRPC", and "GitHub CoPilot" is "GitHub Copilot"**, as those projects spell them.
- **In dark mode, the darkest badges have a thin cream edge**, so they don't disappear against
  their card.

## 0.4.0

- **The Camgian card has a green gradient**, like the Adtran card's: from the dark forest green,
  through a moss green and the Camgian logo's green, to lime. It runs diagonally top to bottom on
  wider screens and left to right on a phone, and the card's text always sits on the dark end, so
  it keeps its contrast.

## 0.3.12

- **"When" is in italics in the Root Cause Analysis description**, where it showed with asterisks
  around it. Soft-skill descriptions now read Markdown, like the rest of the site's text.

## 0.3.11

- **The "This Website" project now says it's built with Next.js 16**, which it has been since the
  upgrade; it said Next.js 15.

## 0.3.10

- **No more flash when switching between light and dark.** The header and the border around the
  photo used to fade to the new colour while the box behind the name switched at once, so for a
  moment the name sat in a block of the other colour. Every colour now switches together. The
  header still shrinks smoothly on scroll.

## 0.3.9

- **The card and passion text is part of the page itself**, instead of loading a moment after it.
  It's there for visitors without JavaScript, search engines and link previews. The words haven't
  changed.
- **The site's text files are no longer published on their own**, so addresses such as
  `/camgian-lead.md` no longer work.

## 0.3.8

- **A chosen Light or Dark theme now stays put.** Before, if the device switched between light and
  dark while the page was open, the page followed it even after the visitor had picked Light or
  Dark in the theme switcher. Now only "Use System Setting" follows the device.

## 0.3.7

- **The Mississippi State link's text now reads "cse.msstate.edu"**, matching where it goes; it said
  "cse.msstate.com".
- **The "This Website" header photo's alt text is now "Downtown Starkville, MS"**, where it had the
  Hail State Unis photo's description.

## 0.3.6

- **A "Skip to main content" link for keyboard users.** It's the first thing Tab reaches, appears in
  the top-left corner only while it has focus, and moves focus past the header to the main content.

## 0.3.5

- **Screen readers say when a link opens in a new tab.** Every link that opens a new tab (all 43 on
  the page) ends with "(opens in new tab)", read as part of its name and not shown on screen.

## 0.3.4

- **Two typos fixed** in the Camgian Lead Software Engineer role: "Techncial" is now "Technical", and
  "personel" is now "personnel".

## 0.3.3

- **Screen readers name the dark-mode button** "Theme switcher", where before they announced only
  "button". Its icon is no longer read out.

## 0.3.2

- **Hovering a tool or soft-skill badge shows a ring around it** instead of brightening it, so its
  text keeps its contrast. The ring is black in light mode and cream in dark mode.
- **Moving to a badge with the keyboard shows the same ring**, in place of the browser's own focus
  outline.

## 0.3.1

- **Less movement for visitors who ask for it.** When a device's "reduce motion" setting is on, cards
  and badges no longer grow on hover, the headshot no longer jumps in, the header changes size at once
  instead of animating, and the dark-mode menu and soft-skill pop-ups appear without fading or
  zooming. Nothing changes for anyone else.

## 0.3.0

- **Easier-to-read colours.** Every piece of text now meets the WCAG AA contrast minimum (4.5:1) in
  light and dark mode:
  - The blue in the header and the role dates is darker in light mode and lighter in dark mode.
  - The Camgian card is a dark forest green, and the This Website card a darker blue.
  - Taylorsville's card has black text on its gold.
  - Tools, soft skills and passions that were white on a bright colour now have black text and black
    icons. A few gradients use a slightly lighter shade where even black wasn't enough.

## 0.2.1

- **Screen readers can find their way around the page.** Your name is the page's main heading, each
  section and card title is a heading, and the page has header, main and footer areas to jump
  between. Icons that only decorate a title or a tool's name are no longer read out. Nothing looks
  different.

## 0.2.0

- **The site's version is shown at the end of the page**, so it's clear which version is live.
- **New icons for two tools:** Adobe Photoshop and Affinity Designer, whose old icons the icon library
  removed.
