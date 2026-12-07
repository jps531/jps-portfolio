/**
 * What a GitHub release of the site needs, and the check that the version is stated consistently.
 * Used by .github/workflows/ci.yml and .github/workflows/release.yml.
 *
 *   node scripts/release.mjs version          # the version in version.txt, e.g. 0.2.0
 *   node scripts/release.mjs version-at REF   # the version version.txt stated at a commit ("" if none)
 *   node scripts/release.mjs notes 0.2.0      # that version's CHANGELOG.md entry, without its heading
 *   node scripts/release.mjs check            # version.txt, package.json and CHANGELOG.md agree
 *
 * Node's standard library only, so the workflows need no install.
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const VERSION_RE = /^(\d+)\.(\d+)\.(\d+)$/;

/**
 * The version a version.txt's `text` states, or null when it isn't MAJOR.MINOR.PATCH.
 *
 * @param {string} text
 * @returns {string | null}
 */
export function versionIn(text) {
  const version = text.trim();
  return VERSION_RE.test(version) ? version : null;
}

/**
 * `version`'s entry in CHANGELOG.md's `changelog` text: everything under its "## X.Y.Z" heading up to
 * the next "## " heading, trimmed. Null when it has no entry.
 *
 * @param {string} changelog
 * @param {string} version
 * @returns {string | null}
 */
export function notes(changelog, version) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((line) => line.trimEnd() === `## ${version}`);
  if (start === -1) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  return (end === -1 ? rest : rest.slice(0, end)).join("\n").trim();
}

/**
 * What's inconsistent between the version files, as one message each; empty when they agree.
 *
 * @param {{ versionTxt: string, packageJson: string, changelog: string }} files
 * @returns {string[]}
 */
export function problems({ versionTxt, packageJson, changelog }) {
  const version = versionIn(versionTxt);
  if (!version)
    return [`version.txt isn't MAJOR.MINOR.PATCH: "${versionTxt.trim()}"`];
  const found = [];
  const pkgVersion = JSON.parse(packageJson).version;
  if (pkgVersion !== version) {
    found.push(
      `package.json's version is ${pkgVersion}, version.txt's is ${version}`
    );
  }
  if (!notes(changelog, version)) {
    found.push(
      `CHANGELOG.md has no entry for ${version} (a "## ${version}" heading with notes under it)`
    );
  }
  return found;
}

/**
 * Reads a file at the repository's root.
 *
 * @param {string} name
 */
function read(name) {
  return readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
}

/**
 * The command line (see the comment at the top).
 *
 * @param {string[]} argv
 * @returns {number} the exit code
 */
export function main(argv) {
  const [command, arg] = argv;
  if (command === "version" && argv.length === 1) {
    const version = versionIn(read("version.txt"));
    if (!version) {
      console.error("version.txt doesn't hold a MAJOR.MINOR.PATCH version");
      return 1;
    }
    console.log(version);
  } else if (command === "version-at" && argv.length === 2) {
    let text = "";
    try {
      text = execFileSync("git", ["show", `${arg}:version.txt`], {
        cwd: ROOT,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
    } catch {
      // No version.txt at that commit: it predates versioning.
    }
    console.log(versionIn(text) ?? "");
  } else if (command === "notes" && argv.length === 2) {
    const text = notes(read("CHANGELOG.md"), arg);
    if (text === null) {
      console.error(`CHANGELOG.md has no entry for ${arg}`);
      return 1;
    }
    console.log(text);
  } else if (command === "check" && argv.length === 1) {
    const found = problems({
      versionTxt: read("version.txt"),
      packageJson: read("package.json"),
      changelog: read("CHANGELOG.md"),
    });
    for (const problem of found) console.error(problem);
    if (found.length) return 1;
    console.log("version.txt, package.json and CHANGELOG.md agree");
  } else {
    console.error(
      "Usage: node scripts/release.mjs version | version-at REF | notes X.Y.Z | check"
    );
    return 2;
  }
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
