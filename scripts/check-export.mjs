/**
 * Checks the static export in out/ before it can be deployed: run after `pnpm build`.
 *
 *   node scripts/check-export.mjs [DIR]   # DIR defaults to out
 *
 * It fails when:
 * - index.html or 404.html is missing;
 * - an HTML page refers to a local file (src, href, srcset) that isn't in the export;
 * - a file is over MAX_BYTES, which would mean an original photo or another file nobody
 *   meant to publish (everything in public/ is published);
 * - index.html doesn't show version.txt's version in its footer.
 *
 * Node's standard library only.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** The largest file the export may hold: 1 MiB. */
export const MAX_BYTES = 1024 * 1024;

/**
 * Every file under `dir`, as paths relative to it with forward slashes.
 *
 * @param {string} dir
 * @returns {string[]}
 */
export function listFiles(dir) {
  const files = [];
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const path = join(current, entry.name);
      if (entry.isDirectory()) walk(path);
      else files.push(relative(dir, path).split(sep).join("/"));
    }
  };
  walk(dir);
  return files.sort();
}

/**
 * The local paths an HTML page refers to in src, href and srcset attributes: those starting with a
 * single "/", without their query or fragment, and without the leading "/". Links to other sites
 * ("https://…", "//…"), "mailto:", "#…" and "data:" aren't local and are left out.
 *
 * @param {string} html
 * @returns {string[]}
 */
export function localRefs(html) {
  const refs = new Set();
  const add = (url) => {
    const trimmed = url.trim();
    if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return;
    const path = trimmed.split(/[?#]/)[0].slice(1);
    refs.add(decodeURIComponent(path));
  };
  for (const [, attr, value] of html.matchAll(
    /\s(src|href|srcset|imagesrcset)="([^"]*)"/g
  )) {
    if (attr === "srcset" || attr === "imagesrcset") {
      for (const candidate of value.split(","))
        add(candidate.trim().split(/\s+/)[0]);
    } else {
      add(value);
    }
  }
  return [...refs].sort();
}

/**
 * Whether a local path is served by one of `files`: the file itself, or for "" (the root) or a
 * path ending in "/", its index.html.
 *
 * @param {string} path
 * @param {Set<string>} files
 */
export function resolves(path, files) {
  if (path === "" || path.endsWith("/")) return files.has(`${path}index.html`);
  return files.has(path);
}

/**
 * Whether `html` shows `version` as "v" + the version in a <footer>. React may put an empty
 * comment between the two ("v<!-- -->0.2.0"), and the version may sit in a <span>, so the
 * footer's text is read as the pieces between its tags, joined. Nothing is sanitized here:
 * the text is only searched, never written anywhere.
 *
 * @param {string} html
 * @param {string} version
 */
export function showsVersion(html, version) {
  const footers = [...html.matchAll(/<footer\b[^>]*>([\s\S]*?)<\/footer>/g)];
  return footers.some(([, inner]) =>
    inner
      .split(/<[^>]*>/)
      .join("")
      .includes(`v${version}`)
  );
}

/**
 * Everything wrong with the export in `dir`, as one message each; empty when it's fine.
 *
 * @param {string} dir
 * @param {string} version the version index.html's footer must show
 * @returns {string[]}
 */
export function problems(dir, version) {
  const files = listFiles(dir);
  const fileSet = new Set(files);
  const found = [];

  for (const required of ["index.html", "404.html"]) {
    if (!fileSet.has(required)) found.push(`${required} is missing`);
  }
  for (const file of files) {
    const bytes = statSync(join(dir, file)).size;
    if (bytes > MAX_BYTES) {
      found.push(
        `${file} is ${(bytes / 1024 / 1024).toFixed(1)} MiB, over the 1 MiB limit`
      );
    }
  }
  for (const page of files.filter((f) => f.endsWith(".html"))) {
    const html = readFileSync(join(dir, page), "utf8");
    for (const ref of localRefs(html)) {
      if (!resolves(ref, fileSet))
        found.push(`${page} refers to /${ref}, which isn't in the export`);
    }
  }
  if (fileSet.has("index.html")) {
    const html = readFileSync(join(dir, "index.html"), "utf8");
    if (!showsVersion(html, version))
      found.push(`index.html's footer doesn't show v${version}`);
  }
  return found;
}

/**
 * The command line (see the comment at the top).
 *
 * @param {string[]} argv
 * @returns {number} the exit code
 */
export function main(argv) {
  const dir = argv[0] ?? "out";
  const version = readFileSync(
    new URL("../version.txt", import.meta.url),
    "utf8"
  ).trim();
  let found;
  try {
    found = problems(dir, version);
  } catch (error) {
    console.error(
      `Can't read the export in ${dir}: ${error.message}. Run pnpm build first.`
    );
    return 1;
  }
  for (const problem of found) console.error(problem);
  if (found.length) return 1;
  console.log(
    `${dir}/ is ready to deploy: ${listFiles(dir).length} files, every reference resolves`
  );
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
