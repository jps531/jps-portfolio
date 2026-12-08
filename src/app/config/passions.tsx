import { JSX } from "react";
import { FaBaseballBatBall, FaRibbon } from "react-icons/fa6";
import { BsMusicNote } from "react-icons/bs";
import { PassionCard } from "../components/passion-card";
import { MdDesignServices } from "react-icons/md";
import { RiMentalHealthFill } from "react-icons/ri";

/**
 * The passions to display. Each one's title and text are in content/passions/.
 */
export const passions: JSX.Element = (
  <>
    <PassionCard
      slug="sports"
      icon={<FaBaseballBatBall className="w-6 h-6" />}
      sideBarClass="!bg-amber-500 !text-black"
    />
    <PassionCard
      slug="music"
      icon={<BsMusicNote className="w-6 h-6" />}
      sideBarClass="!bg-gradient-to-r !from-rose-500 !via-sky-500 !to-emerald-500 !text-black"
    />
    <PassionCard
      slug="technology"
      icon={<MdDesignServices className="w-6 h-6" />}
      sideBarClass="!bg-gradient-to-r !from-rose-500 !to-orange-500 !text-black"
    />
    <PassionCard
      slug="disability-rights"
      icon={<FaRibbon className="w-6 h-6" />}
      sideBarClass="!bg-gradient-to-r !from-sky-500 !via-emerald-500 !to-amber-500 !text-black"
    />
    <PassionCard
      slug="mental-health"
      icon={<RiMentalHealthFill className="w-6 h-6" />}
      sideBarClass="!bg-emerald-500 !text-black"
    />
  </>
);
