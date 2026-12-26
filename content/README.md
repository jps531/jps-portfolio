# The site's words

Every word on the site, apart from the tool names, comes from the Markdown files in this folder.
The site reads them when it's built, so a change here shows on the site after its PR merges and
deploys. This README isn't shown on the site.

## How a file is laid out

Each file starts with a header block between two `---` lines: facts such as a name, dates or alt
text, one `name: value` per line. After it comes the text, in Markdown.

```markdown
---
title: Lead Software Engineer
dateRange: 04/2025 - Present
---

- Serves as Engineering Technical Lead for the Loram program.
```

The header block is YAML. Text can go in as it is, except in these cases, where it goes in double
quotes (`dateRange: "2025"`):

- it's only a number, or `true` or `false`, such as `2025`;
- it contains `: ` (a colon and a space) or ` #` (a space and a hash);
- it starts with one of `` - ? : , [ ] { } # & * ! | > ' " % @ ` ``.

Inside double quotes, write `\"` for a `"` and `\\` for a `\`. A list is one `- item` per line,
indented under its name.

If a file is missing a field the page needs, the build stops and names the file and the field.

## What's where

| File                             | What it holds                                                                                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `intro.md`                       | `firstName`, `lastName` and `subtitles` for the header; the intro paragraph as the text                                                                         |
| `experience/<company>/index.md`  | The company's card: `name`, `dateRange`, `location`, `headerImage`, `headerAlt`, `logoImage`, `logoAlt`, optional `link` and `linkTitle`, and `roles`, in order |
| `experience/<company>/<role>.md` | One role, named in `roles`: `title` and `dateRange`; its bullet points as the text                                                                              |
| `education/<school>.md`          | The school's card: the same card fields (`dateRange` and `location` optional), and `notes`, a list                                                              |
| `projects/<project>.md`          | The project's card: the same card fields (`location` isn't shown), and its description as the text                                                              |
| `skills/<skill>.md`              | `title`; the description it shows when opened, as the text, in Markdown                                                                                         |
| `passions/<passion>.md`          | `title`; its text in Markdown                                                                                                                                   |
| `tool-groups/<group>.md`         | `title`: the heading of a group of tools                                                                                                                        |

Images (`headerImage`, `logoImage`) are paths to files in `public/`.

## Adding or removing one

The order things appear in, and their colours and icons, are in the code:

- **A company, school or project:** `src/app/home-page.tsx` places each card by its file or folder
  name, and `src/app/config/card-colours.ts` holds its colours.
- **A skill or passion:** `src/app/config/skills.tsx` or `passions.tsx` lists each by its file name
  (`slug`), with its icon and colours.
- **A role:** add its file name to the company's `roles` list.
- **A group of tools:** `src/app/config/tools.tsx` lists each group by its file name (`slug`), with
  its tools, in order.

Links in the Markdown open in a new tab, and screen readers are told they do.
