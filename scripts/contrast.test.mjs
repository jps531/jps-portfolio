/**
 * The tool, soft-skill and passion badges put their text and icon on a colour or a gradient. axe
 * (scripts/check-a11y.mjs) can't measure text on a gradient, so this checks every colour each badge
 * uses against its text and icon colours: each pair must reach WCAG AA's 4.5:1.
 *
 * It reads the classes from src/app/config/{tools,skills,passions}.tsx, with Tailwind's own colour
 * values.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const colors = createRequire(import.meta.url)("tailwindcss/colors");

/** WCAG relative luminance of a #rrggbb colour. */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two #rrggbb colours. */
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** A Tailwind colour name ("sky-500", "black") as #rrggbb. */
function hex(name) {
  if (name === "black") return "#000000";
  if (name === "white") return "#ffffff";
  const [, family, shade] = name.match(/^([a-z]+)-(\d+)$/) ?? [];
  const value = colors[family]?.[shade];
  assert.ok(
    value,
    `"${name}" isn't one of Tailwind's colours; add it to this check`
  );
  return value;
}

/** Each badge in a config file: its title, background colours, and text and icon colours. */
export function badges(source) {
  return source
    .split(/<(?:ToolBadge|SkillBadge|PassionCard)\b/)
    .slice(1)
    .map((block) => {
      const title = block.match(/(?:title|slug)="([^"]+)"/)[1];
      const classes = (
        block.match(/(?:badgeClass|sideBarClass)="([^"]+)"/)?.[1] ?? ""
      )
        .split(/\s+/)
        .map((c) => c.replace(/^!/, ""));
      // The badge components default to white text.
      const text =
        classes
          .filter((c) => c.startsWith("text-"))
          .pop()
          ?.slice(5) ?? "white";
      const backgrounds = classes
        .filter(
          (c) =>
            /^(bg|from|via|to)-[a-z]+(-\d+)?$/.test(c) &&
            !/^bg-gradient/.test(c)
        )
        .map((c) => c.replace(/^(bg|from|via|to)-/, ""));
      const icon =
        block.match(
          /icon=\{<\w+ className="[^"]*\btext-([a-z]+(?:-\d+)?)"/
        )?.[1] ?? text;
      return { title, backgrounds, text, icon };
    });
}

for (const file of ["tools", "skills", "passions"]) {
  test(`every ${file} badge's text and icon reach 4.5:1 on each of its colours`, () => {
    const list = badges(readFileSync(`src/app/config/${file}.tsx`, "utf8"));
    assert.ok(list.length > 0, `no badges found in ${file}.tsx`);
    const failures = [];
    for (const { title, backgrounds, text, icon } of list) {
      assert.ok(backgrounds.length > 0, `${title}: no background colour found`);
      for (const bg of backgrounds)
        for (const [what, fg] of [
          ["text", text],
          ["icon", icon],
        ]) {
          const ratio = contrast(hex(fg), hex(bg));
          if (ratio < 4.5)
            failures.push(
              `${title}: ${what} ${fg} on ${bg} is ${ratio.toFixed(2)}:1`
            );
        }
    }
    assert.deepEqual(failures, []);
  });
}

test("the contrast ratio matches WCAG's known values", () => {
  assert.equal(contrast("#000000", "#ffffff").toFixed(2), "21.00");
  assert.equal(contrast("#ffffff", "#ffffff").toFixed(2), "1.00");
  // White on Tailwind's blue-600 (#2563eb).
  assert.equal(contrast("#ffffff", "#2563eb").toFixed(2), "5.17");
});
