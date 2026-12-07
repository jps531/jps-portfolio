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
  // The site is plain files in out/, served from S3 through CloudFront
  // (docs/DEPLOYMENT.md): nothing runs on a server.
  output: "export",
  images: {
    // Resizing images on request needs a server. The photos in public/ are
    // stored at the sizes the page draws them at instead.
    unoptimized: true,
  },
  env: {
    SITE_VERSION: siteVersion,
  },
};

export default nextConfig;
