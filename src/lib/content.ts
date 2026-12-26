/**
 * Reads the site's words from content/ when the site is built (CLAUDE.md, "The words on the
 * site"). Each file is Markdown with a header block of facts at the top, between two `---` lines,
 * written in YAML. The build stops with the file's name if one is missing something it needs.
 *
 * This runs only at build time, on the server: the page gets the words as plain data.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

/** The intro at the top of the page, and the name and subtitles in the header. */
export type IntroContent = {
  firstName: string;
  lastName: string;
  subtitles: string[];
  text: string;
};

/** What the experience, education and project cards have in common. */
export type CardContent = {
  name: string;
  dateRange?: string;
  location?: string;
  headerImage: string;
  headerAlt: string;
  logoImage: string;
  logoAlt: string;
  link?: string;
  linkTitle?: string;
};

/** One role at a company: its title, dates and Markdown. */
export type RoleContent = {
  title: string;
  dateRange: string;
  content: string;
};

export type ExperienceContent = CardContent & {
  location: string;
  dateRange: string;
  roles: RoleContent[];
};

export type EducationContent = CardContent & { notes: string[] };

export type ProjectContent = CardContent & { content: string };

/** A soft skill: its title, and the description it shows when it's opened, in Markdown. */
export type SkillContent = { title: string; description: string };

export type PassionContent = { title: string; content: string };

/** A group of tools: its heading. Its tools are in src/app/config/tools.tsx. */
export type ToolGroupContent = { title: string };

/** Everything in content/. Each folder's entries are keyed by file name, without `.md`. */
export type SiteContent = {
  intro: IntroContent;
  experience: Record<string, ExperienceContent>;
  education: Record<string, EducationContent>;
  projects: Record<string, ProjectContent>;
  skills: Record<string, SkillContent>;
  passions: Record<string, PassionContent>;
  toolGroups: Record<string, ToolGroupContent>;
};

/** A content file split into its header block and its body. */
export type ContentFile = { data: Record<string, unknown>; body: string };

/**
 * Splits a content file into its header block (parsed as YAML) and its body. The blank line after
 * the header block isn't part of the body.
 */
export function parseContentFile(text: string, file: string): ContentFile {
  const match = text.match(/^---\n([\s\S]*?\n)?---\n(?:\n)?([\s\S]*)$/);
  if (!match) {
    throw new Error(
      `${file}: it must start with a header block between two "---" lines`
    );
  }
  const data = parse(match[1] ?? "") ?? {};
  if (typeof data !== "object" || Array.isArray(data)) {
    throw new Error(
      `${file}: its header block must be a list of "name: value" lines`
    );
  }
  return { data, body: match[2] };
}

/** Checks that a header block has a field of the given kind, and returns it. */
function field(
  file: string,
  data: Record<string, unknown>,
  name: string,
  kind: "string"
): string;
function field(
  file: string,
  data: Record<string, unknown>,
  name: string,
  kind: "list"
): string[];
function field(
  file: string,
  data: Record<string, unknown>,
  name: string,
  kind: "string" | "list"
): string | string[] {
  const value = data[name];
  const ok =
    kind === "string"
      ? typeof value === "string" && value !== ""
      : Array.isArray(value) && value.every((v) => typeof v === "string");
  if (!ok) {
    throw new Error(
      `${file}: "${name}" is missing or isn't ${kind === "string" ? "text" : "a list of text"}`
    );
  }
  return value as string | string[];
}

/** Returns an optional text field, checking it's text if it's there. */
function optional(
  file: string,
  data: Record<string, unknown>,
  name: string
): string | undefined {
  return data[name] === undefined
    ? undefined
    : field(file, data, name, "string");
}

/** The fields every card has. */
function card(file: string, data: Record<string, unknown>): CardContent {
  return {
    name: field(file, data, "name", "string"),
    dateRange: optional(file, data, "dateRange"),
    location: optional(file, data, "location"),
    headerImage: field(file, data, "headerImage", "string"),
    headerAlt: field(file, data, "headerAlt", "string"),
    logoImage: field(file, data, "logoImage", "string"),
    logoAlt: field(file, data, "logoAlt", "string"),
    link: optional(file, data, "link"),
    linkTitle: optional(file, data, "linkTitle"),
  };
}

/** Plain text from a body: without the line break at its end. */
const plain = (body: string) => body.replace(/\n$/, "");

/** Reads every content file, from the content/ folder at `root`. */
export function loadContent(
  root = join(process.cwd(), "content")
): SiteContent {
  const read = (path: string): ContentFile =>
    parseContentFile(readFileSync(join(root, path), "utf8"), `content/${path}`);
  const each = <T>(folder: string, make: (file: string, c: ContentFile) => T) =>
    Object.fromEntries(
      readdirSync(join(root, folder), { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map((entry) => {
          const path = `${folder}/${entry.name}`;
          return [
            entry.name.replace(/\.md$/, ""),
            make(`content/${path}`, read(path)),
          ];
        })
    );

  const intro = read("intro.md");
  const companies = readdirSync(join(root, "experience"), {
    withFileTypes: true,
  }).filter((e) => e.isDirectory());

  return {
    intro: {
      firstName: field("content/intro.md", intro.data, "firstName", "string"),
      lastName: field("content/intro.md", intro.data, "lastName", "string"),
      subtitles: field("content/intro.md", intro.data, "subtitles", "list"),
      text: plain(intro.body),
    },
    experience: Object.fromEntries(
      companies.map(({ name: company }) => {
        const file = `content/experience/${company}/index.md`;
        const { data } = read(`experience/${company}/index.md`);
        const roles = field(file, data, "roles", "list").map((role) => {
          const roleFile = `content/experience/${company}/${role}.md`;
          const r = read(`experience/${company}/${role}.md`);
          return {
            title: field(roleFile, r.data, "title", "string"),
            dateRange: field(roleFile, r.data, "dateRange", "string"),
            content: r.body,
          };
        });
        return [
          company,
          {
            ...card(file, data),
            dateRange: field(file, data, "dateRange", "string"),
            location: field(file, data, "location", "string"),
            roles,
          },
        ];
      })
    ),
    education: each("education", (file, { data }) => ({
      ...card(file, data),
      notes: field(file, data, "notes", "list"),
    })),
    projects: each("projects", (file, { data, body }) => ({
      ...card(file, data),
      content: body,
    })),
    skills: each("skills", (file, { data, body }) => ({
      title: field(file, data, "title", "string"),
      description: plain(body),
    })),
    passions: each("passions", (file, { data, body }) => ({
      title: field(file, data, "title", "string"),
      content: body,
    })),
    toolGroups: each("tool-groups", (file, { data }) => ({
      title: field(file, data, "title", "string"),
    })),
  };
}
