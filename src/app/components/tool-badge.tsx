import { cn } from "@/lib/utils";
import { JSX } from "react";
import { NewTabNote } from "./new-tab-note";

/**
 * The Tool Badge component props.
 */
export type ToolBadgeProps = {
  title: string;
  link: string;
  icon?: JSX.Element;
  badgeClass?: string;
};

/**
 * The Tool Badge component.
 */
export const ToolBadge = ({
  title,
  link,
  icon,
  badgeClass,
}: ToolBadgeProps): JSX.Element => {
  /** RETURN */

  return (
    <a
      target="_blank"
      href={link}
      rel="noopener noreferrer"
      className={cn(
        "bg-black text-white flex flex-row gap-2 w-fit p-2 rounded-xl motion-safe:hover:scale-[101%] transition duration-200 ease-in-out hover:ring-2 hover:ring-black hover:ring-offset-2 hover:ring-offset-jps-cream dark:hover:ring-jps-cream dark:hover:ring-offset-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-jps-cream dark:focus-visible:ring-jps-cream dark:focus-visible:ring-offset-black",
        badgeClass
      )}
    >
      <span aria-hidden="true" className="contents">
        {icon}
      </span>
      <span className="font-bold text-lg flex flex-col text-center items-center justify-center align-middle">
        {title}
      </span>
      <NewTabNote />
    </a>
  );
};
