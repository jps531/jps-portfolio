"use client";

import { createContext, useContext } from "react";
import type { SiteContent } from "@/lib/content";

/**
 * The words from content/, read at build time (src/lib/content.ts) and handed to the page, for
 * the components that look up their own words by file name: the passions and the soft skills.
 */
const ContentContext = createContext<SiteContent | null>(null);

export const ContentProvider = ContentContext.Provider;

/** The words from content/. */
export function useContent(): SiteContent {
  const content = useContext(ContentContext);
  if (!content) {
    throw new Error("useContent needs a ContentProvider around it");
  }
  return content;
}
