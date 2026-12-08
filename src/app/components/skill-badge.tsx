import { cn } from "@/lib/utils";
import { JSX } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
  badgeClass?: string;
};

/**
 * The Skill Badge component.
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

  /** RETURN */

  return (
    <Popover>
      <PopoverTrigger className="group rounded-xl focus-visible:outline-none">
        <div
          className={cn(
            "bg-black cursor-pointer text-white min-w-72 flex flex-col gap-2 w-fit p-4 rounded-xl motion-safe:hover:scale-[101%] transition duration-200 ease-in-out hover:ring-2 hover:ring-black hover:ring-offset-2 hover:ring-offset-jps-cream dark:hover:ring-jps-cream dark:hover:ring-offset-black group-focus-visible:ring-2 group-focus-visible:ring-black group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-jps-cream dark:group-focus-visible:ring-jps-cream dark:group-focus-visible:ring-offset-black",
            badgeClass
          )}
        >
          <div
            className="flex flex-col text-center items-center justify-center align-middle"
            aria-hidden="true"
          >
            {icon}
          </div>
          <span className="font-bold text-lg flex flex-col text-center items-center justify-center align-middle">
            {title}
          </span>
        </div>
      </PopoverTrigger>
      <PopoverContent className={cn("font-montserrat font-semibold text-sm ")}>
        <ReactMarkdown rehypePlugins={[[rehypeExternalLinks, externalLinks]]}>
          {description}
        </ReactMarkdown>
      </PopoverContent>
    </Popover>
  );
};
