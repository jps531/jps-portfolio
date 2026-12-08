/**
 * Checks the built site (out/) with axe-core for WCAG 2.2 A and AA problems (and axe's best
 * practices), in light mode, dark mode and on a phone-sized screen. Fails if axe finds any.
 *
 *   pnpm build && node scripts/check-a11y.mjs
 *
 * It needs Chromium for Playwright (`pnpm exec playwright install chromium`, once). To use a
 * Chromium that's already installed elsewhere, set CHROMIUM_PATH to it.
 *
 * axe can't work out the contrast of text on a gradient, so scripts/contrast.test.mjs checks the
 * badges' gradients instead.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { chromium, devices } from "playwright";

const OUT = "out";
const require = createRequire(import.meta.url);
const AXE = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

/** Serves out/ the way CloudFront does: / is index.html, and a missing file is 404.html. */
function serve() {
  const server = createServer(async (req, res) => {
    const path = normalize(
      decodeURIComponent(new URL(req.url, "http://x").pathname)
    );
    let file = join(OUT, path.endsWith("/") ? join(path, "index.html") : path);
    let status = 200;
    try {
      if (!(await stat(file)).isFile()) throw new Error("not a file");
    } catch {
      file = join(OUT, "404.html");
      status = 404;
    }
    res.writeHead(status, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
    });
    res.end(await readFile(file));
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve(server))
  );
}

const VIEWS = [
  ["light", { viewport: { width: 1280, height: 900 }, colorScheme: "light" }],
  ["dark", { viewport: { width: 1280, height: 900 }, colorScheme: "dark" }],
  ["phone", { ...devices["iPhone 13"], colorScheme: "light" }],
];

/**
 * Problems known and waiting on the owner, which this check lets through. Each needs the owner's
 * words (CLAUDE.md, "The words on the site"), so it can't be fixed here. Delete an entry once it's
 * fixed.
 */
const WAITING = [
  // For example:
  // {
  //   rule: "button-name",
  //   why: "the dark-mode menu's button needs a name in the owner's words",
  //   where: "header button[aria-haspopup='menu']",
  // },
];

const server = await serve();
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
let found = 0;

try {
  for (const [name, options] of VIEWS) {
    // Reduced motion, so nothing is mid-animation while axe reads colours.
    const context = await browser.newContext({
      ...options,
      reducedMotion: "reduce",
    });
    // Only this site's own files load. Other sites (the Behance embed, Google Fonts, a news
    // article's image) aren't this site's to check, and an embed that keeps its connection open
    // would stop the page from ever going quiet. Fonts fall back to the browser's, which doesn't
    // change any colour or text size axe checks.
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === new URL(url).origin
        ? route.continue()
        : route.abort()
    );
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: AXE });
    const { violations, waiting } = await page.evaluate(async (waitingList) => {
      const result = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: [
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22aa",
            "best-practice",
          ],
        },
      });
      const waiting = [];
      const violations = [];
      for (const v of result.violations) {
        const nodes = v.nodes.filter((n) => {
          const el = document.querySelector(n.target.join(" "));
          const known = waitingList.find(
            (w) => w.rule === v.id && el?.matches(w.where)
          );
          if (known) waiting.push(`${v.id}: ${known.why}`);
          return !known;
        });
        if (nodes.length)
          violations.push({
            id: v.id,
            impact: v.impact,
            help: v.help,
            nodes: nodes.map((n) => ({
              target: n.target.join(" "),
              summary: n.failureSummary,
            })),
          });
      }
      return { violations, waiting };
    }, WAITING);
    await context.close();

    for (const w of new Set(waiting))
      console.log(`${name}: let through, waiting on the owner: ${w}`);
    for (const v of violations) {
      found += v.nodes.length;
      console.error(`${name}: ${v.impact} ${v.id}: ${v.help}`);
      for (const n of v.nodes)
        console.error(
          `    ${n.target}\n      ${n.summary.replace(/\n/g, "\n      ")}`
        );
    }
    if (!violations.length) console.log(`${name}: axe found no problems`);
  }
} finally {
  await browser.close();
  server.close();
}

if (found) {
  console.error(`\naxe found ${found} problem${found === 1 ? "" : "s"}.`);
  process.exit(1);
}
