/**
 * Tests for src/lib/content.ts, which reads the site's words from content/ at build time.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadContent, parseContentFile } from "../src/lib/content.ts";

test("every file in content/ reads without a problem", () => {
  const content = loadContent();
  assert.ok(content.intro.text.length > 0);
  for (const folder of [
    "experience",
    "education",
    "projects",
    "skills",
    "passions",
    "toolGroups",
  ])
    assert.ok(
      Object.keys(content[folder]).length > 0,
      `nothing in content/${folder}/`
    );
  for (const [company, e] of Object.entries(content.experience))
    assert.ok(e.roles.length > 0, `${company} has no roles`);
});

test("a file splits into its header block and its body, word for word", () => {
  const { data, body } = parseContentFile(
    '---\ntitle: Lead\ndateRange: "2025"\nnotes:\n  - one\n---\n\n- *Kept* as written.\n',
    "x.md"
  );
  assert.deepEqual(data, { title: "Lead", dateRange: "2025", notes: ["one"] });
  assert.equal(body, "- *Kept* as written.\n");
});

test("a file without a header block is refused, by name", () => {
  assert.throws(
    () => parseContentFile("no header\n", "content/x.md"),
    /content\/x\.md/
  );
});

test("a missing or wrong field stops the build, naming the file and the field", () => {
  const root = mkdtempSync(join(tmpdir(), "content-"));
  for (const folder of [
    "experience/acme",
    "education",
    "projects",
    "skills",
    "passions",
    "tool-groups",
  ])
    mkdirSync(join(root, folder), { recursive: true });
  writeFileSync(
    join(root, "intro.md"),
    "---\nfirstName: A\nlastName: B\nsubtitles: [C]\n---\n\nHi\n"
  );
  writeFileSync(
    join(root, "skills/kind.md"),
    "---\ntitle: Kind\n---\n\nText\n"
  );
  writeFileSync(
    join(root, "experience/acme/index.md"),
    "---\nname: Acme\ndateRange: 2020 - 2021\nlocation: Here\nheaderImage: /h.webp\nheaderAlt: H\nlogoImage: /l.png\nroles: [dev]\n---\n"
  );
  writeFileSync(
    join(root, "experience/acme/dev.md"),
    '---\ntitle: Dev\ndateRange: "2020"\n---\n'
  );
  assert.throws(
    () => loadContent(root),
    /content\/experience\/acme\/index\.md: "logoAlt" is missing/
  );

  writeFileSync(
    join(root, "experience/acme/index.md"),
    "---\nname: Acme\ndateRange: 2020 - 2021\nlocation: Here\nheaderImage: /h.webp\nheaderAlt: H\nlogoImage: /l.png\nlogoAlt: L\nroles: [dev]\n---\n"
  );
  // 2020 unquoted is a number, not text.
  writeFileSync(
    join(root, "experience/acme/dev.md"),
    "---\ntitle: Dev\ndateRange: 2020\n---\n"
  );
  assert.throws(
    () => loadContent(root),
    /content\/experience\/acme\/dev\.md: "dateRange" is missing or isn't text/
  );
});

test("every tool group has a heading in content/tool-groups/, and every heading a group", () => {
  const inConfig = [
    ...readFileSync("src/app/config/tools.tsx", "utf8").matchAll(
      /slug: "([^"]+)"/g
    ),
  ].map((m) => m[1]);
  assert.ok(inConfig.length > 0, "no tool groups found in tools.tsx");
  assert.deepEqual(
    [...inConfig].sort(),
    Object.keys(loadContent().toolGroups).sort()
  );
});
