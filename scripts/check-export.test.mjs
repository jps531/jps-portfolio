// Tests for scripts/check-export.mjs: run with `pnpm test` (node --test).

import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import {
  localRefs,
  MAX_BYTES,
  problems,
  resolves,
  showsVersion,
} from "./check-export.mjs";

const dirs = [];
after(() =>
  dirs.forEach((dir) => rmSync(dir, { recursive: true, force: true }))
);

/**
 * Makes a throwaway export holding `files` (path → contents).
 *
 * @param {Record<string, string | Buffer>} files
 */
function exportOf(files) {
  const dir = mkdtempSync(join(tmpdir(), "check-export-"));
  dirs.push(dir);
  for (const [path, contents] of Object.entries(files)) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), contents);
  }
  return dir;
}

const GOOD_INDEX =
  '<html><head><link rel="stylesheet" href="/_next/static/a.css"></head><body>' +
  '<img src="/headers/a.webp" srcset="/headers/a.webp 1x, /headers/b.webp 2x">' +
  '<a href="https://example.com/">x</a><footer>v<!-- -->0.2.0</footer></body></html>';

const GOOD_FILES = {
  "index.html": GOOD_INDEX,
  "404.html": "<html></html>",
  "_next/static/a.css": "",
  "headers/a.webp": "",
  "headers/b.webp": "",
};

test("localRefs keeps local paths from src, href and every srcset candidate", () => {
  assert.deepEqual(localRefs(GOOD_INDEX), [
    "_next/static/a.css",
    "headers/a.webp",
    "headers/b.webp",
  ]);
});

test("localRefs leaves out other sites, protocol-relative URLs, fragments and mailto", () => {
  const html =
    '<a href="https://a.com/x"></a><img src="//cdn.com/y.png"><a href="#top"></a>' +
    '<a href="mailto:x@example.com"></a><img src="data:image/png;base64,AA">';
  assert.deepEqual(localRefs(html), []);
});

test("localRefs drops a query and fragment, and decodes the path", () => {
  assert.deepEqual(localRefs('<img src="/a%20b.webp?v=1#x">'), ["a b.webp"]);
});

test("resolves serves the root and a folder from its index.html", () => {
  const files = new Set(["index.html", "about/index.html", "a.webp"]);
  assert.equal(resolves("", files), true);
  assert.equal(resolves("about/", files), true);
  assert.equal(resolves("a.webp", files), true);
  assert.equal(resolves("b.webp", files), false);
});

test("showsVersion finds the version in a footer, across React's empty comments", () => {
  assert.equal(showsVersion("<footer>v<!-- -->0.2.0</footer>", "0.2.0"), true);
  assert.equal(
    showsVersion('<footer class="x"><span>v0.2.0</span></footer>', "0.2.0"),
    true
  );
});

test("showsVersion refuses another version, or the version outside a footer", () => {
  assert.equal(showsVersion("<footer>v0.1.0</footer>", "0.2.0"), false);
  assert.equal(
    showsVersion("<main>v0.2.0</main><footer></footer>", "0.2.0"),
    false
  );
});

test("showsVersion doesn't count a version that's only in a comment or an attribute", () => {
  assert.equal(
    showsVersion("<footer><!-- v0.2.0 --></footer>", "0.2.0"),
    false
  );
  assert.equal(
    showsVersion('<footer><span title="v0.2.0"></span></footer>', "0.2.0"),
    false
  );
});

test("problems is empty for a complete export", () => {
  assert.deepEqual(problems(exportOf(GOOD_FILES), "0.2.0"), []);
});

test("problems names a missing index.html and 404.html", () => {
  const found = problems(exportOf({ "a.webp": "" }), "0.2.0");
  assert.deepEqual(found, ["index.html is missing", "404.html is missing"]);
});

test("problems names a reference to a file the export doesn't hold", () => {
  const files = { ...GOOD_FILES };
  delete files["headers/b.webp"];
  assert.deepEqual(problems(exportOf(files), "0.2.0"), [
    "index.html refers to /headers/b.webp, which isn't in the export",
  ]);
});

test("problems names a file over the size limit", () => {
  const files = { ...GOOD_FILES, "original.jpg": Buffer.alloc(MAX_BYTES + 1) };
  const found = problems(exportOf(files), "0.2.0");
  assert.equal(found.length, 1);
  assert.match(found[0], /^original\.jpg is 1\.0 MiB, over the 1 MiB limit$/);
});

test("problems allows a file of exactly the limit", () => {
  const files = { ...GOOD_FILES, "big.pdf": Buffer.alloc(MAX_BYTES) };
  assert.deepEqual(problems(exportOf(files), "0.2.0"), []);
});

test("problems names a footer that shows another version", () => {
  assert.deepEqual(problems(exportOf(GOOD_FILES), "0.3.0"), [
    "index.html's footer doesn't show v0.3.0",
  ]);
});
