import { loadContent } from "@/lib/content";
import { HomePage } from "./home-page";

/**
 * The site's one page. Its words are read from content/ when the site is built, and handed to the
 * page as plain data.
 */
export default function Page() {
  return <HomePage content={loadContent()} />;
}
