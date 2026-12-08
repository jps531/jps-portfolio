/**
 * The colours of the experience, education and project cards, by their file name in content/.
 * Their words are in content/experience/, content/education/ and content/projects/.
 */

/**
 * The Camgian experience card: a diagonal gradient from forest through moss and the logo's green
 * to lime. White text only reaches 4.5:1 on the forest and moss end, so the gradient stays forest
 * where the text is:
 * - on a phone, the card's text is at the bottom of its sidebar, so it runs left to right, forest
 *   across the first two thirds;
 * - from md up, the text is near the top of a tall sidebar, so it runs top to bottom, forest for
 *   the first 380px.
 */
export const camgianColours = {
  sideBarClass:
    "bg-camgian-forest bg-[linear-gradient(105deg,theme(colors.camgian-forest)_0,theme(colors.camgian-forest)_66%,theme(colors.camgian-moss)_80%,theme(colors.camgian-green)_92%,theme(colors.camgian-lime)_100%)] md:bg-[linear-gradient(160deg,theme(colors.camgian-forest)_0,theme(colors.camgian-forest)_380px,theme(colors.camgian-moss)_50%,theme(colors.camgian-green)_78%,theme(colors.camgian-lime)_100%)] text-white",
};

/** The Adtran experience card. */
export const adtranColours = {
  sideBarClass:
    "bg-gradient-to-bl from-adtran-blue from-40% via-60% via-adtran-purple to-adtran-pink text-white",
};

/** The Mississippi State education card. */
export const msstateColours = {
  sideBarClass: "bg-msstate-maroon text-white",
};

/** The Taylorsville education card. */
export const taylorsvilleColours = {
  sideBarClass: "bg-taylorsville-gold !text-black",
};

/** The Hail State Unis Database project card. */
export const hailStateUnisColours = {
  sideBarClass: "bg-msstate-maroon text-white",
};

/** The This Website project card. */
export const portfolioWebsiteColours = {
  sideBarClass: "bg-jps-blue-dark !text-jps-cream",
  iconClass: "!border-jps-cream !bg-jps-cream",
};
