"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IoMoon, IoSunny } from "react-icons/io5";
import { CgDarkMode } from "react-icons/cg";

/** TYPES */

type ThemeOptions = "light" | "dark" | "system";

/** THE SAVED CHOICE */

/** Sent on `window` when this tab saves a new choice, so the switcher re-reads it. */
const THEME_CHANGE = "jps-theme-change";

/**
 * The visitor's choice, saved in localStorage as "light" or "dark". No saved choice means
 * "system": follow the device's setting.
 */
const readTheme = (): ThemeOptions => {
  const saved = localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : "system";
};

/** While the page is pre-rendered there's no localStorage, so the switcher starts at "system". */
const readThemeWhilePrerendering = (): ThemeOptions => "system";

const subscribeToTheme = (onChange: () => void) => {
  window.addEventListener(THEME_CHANGE, onChange);
  return () => window.removeEventListener(THEME_CHANGE, onChange);
};

/** Saves the visitor's choice ("system" forgets it) and tells the switcher. */
const saveTheme = (theme: ThemeOptions) => {
  if (theme === "system") {
    localStorage.removeItem("theme");
  } else {
    localStorage.setItem("theme", theme);
  }
  window.dispatchEvent(new Event(THEME_CHANGE));
};

/**
 * The dark mode selector component.
 */
export const DarkModeSelector = () => {
  /** HOOKS */

  /**
   * The current theme: the visitor's saved choice, or "system".
   */
  const theme = useSyncExternalStore(
    subscribeToTheme,
    readTheme,
    readThemeWhilePrerendering
  );

  /**
   * Puts the "dark" class on the document element to match the theme. While the theme is
   * "system", it also follows the device's setting when that changes; a chosen light or dark
   * stays put.
   */
  useEffect(() => {
    const deviceDark = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.classList.toggle(
        "dark",
        theme === "dark" || (theme === "system" && deviceDark.matches)
      );

    apply();
    if (theme !== "system") return;
    deviceDark.addEventListener("change", apply);
    return () => deviceDark.removeEventListener("change", apply);
  }, [theme]);

  /** RETURN */

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Theme switcher"
        className="text-jps-green dark:text-jps-cream h-6 w-10 rounded-xl font-montserrat"
      >
        <div
          className="flex items-center justify-center h-full w-full"
          aria-hidden="true"
        >
          <CgDarkMode />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="text-jps-green dark:text-jps-cream w-fit font-montserrat uppercase font-semibold">
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(value) =>
            saveTheme(value === "light" || value === "dark" ? value : "system")
          }
        >
          <DropdownMenuRadioItem value="light">
            <div className="flex items-center gap-2">
              <IoSunny /> Light
            </div>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <div className="flex items-center gap-2">
              <IoMoon /> Dark
            </div>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">
            <div className="flex items-center gap-2">
              <CgDarkMode /> Use System Setting
            </div>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
