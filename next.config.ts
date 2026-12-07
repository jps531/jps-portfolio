import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * The site's version, from version.txt. It's read once at build time and
 * written into the page as `process.env.SITE_VERSION`, for the footer.
 */
const siteVersion = readFileSync(
  new URL("./version.txt", import.meta.url),
  "utf8"
).trim();

const nextConfig: NextConfig = {
  env: {
    SITE_VERSION: siteVersion,
  },
};

export default nextConfig;
