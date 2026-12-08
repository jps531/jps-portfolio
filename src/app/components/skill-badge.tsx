"use client";

import { cn } from "@/lib/utils";
import { JSX, useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import rehypeExternalLinks from "rehype-external-links";
import { useContent } from "../content-context";
import { externalLinks } from "./new-tab-note";

/**
 * The Skill Badge component props.
 */
export type SkillBadgeProps = {
  /** The skill's file in content/skills/, without `.md`. */
  slug: string;
  icon?: JSX.Element;
  /** The colours of the tile behind the icon. */
  badgeClass?: string;
};

/**
 * The Skill Badge component: a card that opens to show the skill's description, like one section
 * of an accordion. Any number can be open at once.
 *
 * Its name is a button inside a heading, which tells screen readers whether it's open
 * (`aria-expanded`). While it's closed, the description is `inert`: out of the tab order and
 * hidden from screen readers. It opens with an animation, which "reduce motion" turns off.
 */
export const SkillBadge = ({
  slug,
  icon,
  badgeClass,
}: SkillBadgeProps): JSX.Element => {
  /** HOOKS */

  /**
   * The skill's title and description, from content/skills/.
   */
  const { title, description } = useContent().skills[slug];

  const [open, setOpen] = useState(false);
  const panelId = useId();

  /** RETURN */

  return (
    <div className="rounded-xl bg-black/10 dark:bg-jps-cream/10 text-black dark:text-jps-cream">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-jps-cream"
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex h-12 w-12 flex-none items-center justify-center rounded-[10px]",
              badgeClass
            )}
          >
            {icon}
          </span>
          <span className="flex-1 text-lg font-bold">{title}</span>
          <FiChevronDown
            aria-hidden="true"
            className={cn(
              "h-6 w-6 flex-none stroke-[3] motion-safe:transition-transform motion-safe:duration-200",
              open && "rotate-180"
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-2 pb-4 pl-[78px] pr-4 text-left text-sm font-semibold">
            <ReactMarkdown
              rehypePlugins={[[rehypeExternalLinks, externalLinks]]}
            >
              {description}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
