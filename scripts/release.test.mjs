// Tests for scripts/release.mjs: run with `pnpm test` (node --test).

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { notes, problems, versionIn } from "./release.mjs";

const CHANGELOG = `# Changelog

Intro text.

## 0.3.0

- Third.

## 0.2.0

- Second, line one.
- Second, line two.
`;

test("versionIn reads MAJOR.MINOR.PATCH, ignoring surrounding whitespace", () => {
  assert.equal(versionIn("0.2.0\n"), "0.2.0");
  assert.equal(versionIn("  12.34.56  "), "12.34.56");
});

test("versionIn refuses anything else", () => {
  for (const text of ["", "v0.2.0", "0.2", "0.2.0-beta", "0.2.0\n0.3.0"]) {
    assert.equal(versionIn(text), null, JSON.stringify(text));
  }
});

test("notes returns an entry up to the next heading, without its own heading", () => {
  assert.equal(notes(CHANGELOG, "0.3.0"), "- Third.");
});

test("notes returns the last entry up to the end of the file", () => {
  assert.equal(
    notes(CHANGELOG, "0.2.0"),
    "- Second, line one.\n- Second, line two."
  );
});

test("notes matches a whole version, not a prefix of one", () => {
  assert.equal(notes(CHANGELOG, "0.2"), null);
  assert.equal(notes("## 0.2.10\n\n- Ten.\n", "0.2.1"), null);
});

test("notes returns null for a version with no entry", () => {
  assert.equal(notes(CHANGELOG, "9.9.9"), null);
});

test("problems is empty when the three files agree", () => {
  assert.deepEqual(
    problems({
      versionTxt: "0.3.0\n",
      packageJson: '{"version":"0.3.0"}',
      changelog: CHANGELOG,
    }),
    []
  );
});

test("problems names a package.json that disagrees", () => {
  const found = problems({
    versionTxt: "0.3.0\n",
    packageJson: '{"version":"0.2.0"}',
    changelog: CHANGELOG,
  });
  assert.deepEqual(found, [
    "package.json's version is 0.2.0, version.txt's is 0.3.0",
  ]);
});

test("problems names a version with no CHANGELOG entry", () => {
  const found = problems({
    versionTxt: "0.4.0\n",
    packageJson: '{"version":"0.4.0"}',
    changelog: CHANGELOG,
  });
  assert.equal(found.length, 1);
  assert.match(found[0], /no entry for 0\.4\.0/);
});

test("problems counts an entry with an empty body as missing", () => {
  const found = problems({
    versionTxt: "0.4.0\n",
    packageJson: '{"version":"0.4.0"}',
    changelog: "## 0.4.0\n\n## 0.3.0\n\n- Third.\n",
  });
  assert.equal(found.length, 1);
});

test("problems stops at a version.txt that isn't a version", () => {
  const found = problems({
    versionTxt: "next\n",
    packageJson: "{}",
    changelog: "",
  });
  assert.deepEqual(found, ['version.txt isn\'t MAJOR.MINOR.PATCH: "next"']);
});

test("the repository's own files agree (the CLI's check)", () => {
  const out = execFileSync("node", ["scripts/release.mjs", "check"], {
    encoding: "utf8",
  });
  assert.match(out, /agree/);
});

test("the CLI prints version.txt's version", () => {
  const out = execFileSync("node", ["scripts/release.mjs", "version"], {
    encoding: "utf8",
  });
  assert.equal(out.trim(), readFileSync("version.txt", "utf8").trim());
});

test("version-at prints nothing for a tree without version.txt", () => {
  // Git's empty tree exists in every repository, shallow clones included.
  const emptyTree = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
  const out = execFileSync(
    "node",
    ["scripts/release.mjs", "version-at", emptyTree],
    {
      encoding: "utf8",
    }
  );
  assert.equal(out.trim(), "");
});

test("version-at prints the version at HEAD", () => {
  const out = execFileSync(
    "node",
    ["scripts/release.mjs", "version-at", "HEAD"],
    {
      encoding: "utf8",
    }
  );
  assert.equal(out.trim(), readFileSync("version.txt", "utf8").trim());
});
