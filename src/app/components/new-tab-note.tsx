import { Options as ExternalLinksOptions } from "rehype-external-links";
import { JSX } from "react";
import { newTabText } from "../config/accessibility-text";

/**
 * Goes last inside a link that opens in a new tab: screen readers read it as part of the link's
 * name, and it isn't shown on screen.
 */
export const NewTabNote = (): JSX.Element => (
  <span className="sr-only"> {newTabText}</span>
);

/**
 * rehype-external-links settings for the Markdown in the cards: links to other sites open in a new
 * tab and end with the same note as NewTabNote.
 */
export const externalLinks: ExternalLinksOptions = {
  target: "_blank",
  content: { type: "text", value: ` ${newTabText}` },
  contentProperties: { className: ["sr-only"] },
};
