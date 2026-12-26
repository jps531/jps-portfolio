import { JSX } from "react";
import { SkillBadge } from "../components/skill-badge";
import { GiCrown, GiPlantRoots, GiTeacher, GiTeamIdea } from "react-icons/gi";
import { PiClipboardTextFill } from "react-icons/pi";
import {
  RiEmpathizeFill,
  RiPresentationFill,
  RiRobot2Fill,
  RiSpeakAiFill,
} from "react-icons/ri";
import { HiLightBulb } from "react-icons/hi";
import { PiConfettiBold, PiMicrosoftTeamsLogoFill } from "react-icons/pi";
import { FaBookReader, FaComments, FaNetworkWired } from "react-icons/fa";
import { MdChecklistRtl, MdDesignServices } from "react-icons/md";
import { IoDocumentText, IoRibbon } from "react-icons/io5";

/**
 * The soft skills to display. Each one's title and description are in content/skills/.
 */
export const softSkills: JSX.Element = (
  <>
    <SkillBadge
      slug="teamwork"
      icon={<GiTeamIdea className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-emerald-500 to-green-400 text-black"
    />
    <SkillBadge
      slug="planning"
      icon={<PiClipboardTextFill className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-emerald-500 to-green-400 text-black"
    />
    <SkillBadge
      slug="mentorship"
      icon={<GiTeacher className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-blue-500 to-sky-400 text-black"
    />
    <SkillBadge
      slug="empathy"
      icon={<RiEmpathizeFill className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-rose-500 to-pink-400 text-black"
    />
    <SkillBadge
      slug="creativity"
      icon={<HiLightBulb className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-amber-500 to-yellow-400 text-black"
    />
    <SkillBadge
      slug="cross-team-collaboration"
      icon={<FaNetworkWired className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-red-500 to-orange-400 text-black"
    />
    <SkillBadge
      slug="customer-interaction"
      icon={<RiSpeakAiFill className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-teal-500 to-emerald-400 text-black"
    />
    <SkillBadge
      slug="root-cause-analysis"
      icon={<GiPlantRoots className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-orange-500 to-rose-400 text-black"
    />
    <SkillBadge
      slug="success"
      icon={<PiConfettiBold className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-violet-500 to-blue-400 text-black"
    />
    <SkillBadge
      slug="organization"
      icon={<MdChecklistRtl className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-orange-500 to-amber-400 text-black"
    />
    <SkillBadge
      slug="quality-code"
      icon={<IoRibbon className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-lime-500 to-emerald-400 text-black"
    />
    <SkillBadge
      slug="strong-documentation"
      icon={<IoDocumentText className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-indigo-500 to-blue-400 text-black"
    />
    <SkillBadge
      slug="clear-communication"
      icon={<FaComments className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-purple-500 to-rose-400 text-black"
    />
    <SkillBadge
      slug="effective-presentations"
      icon={<RiPresentationFill className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-blue-500 to-sky-400 text-black"
    />
    <SkillBadge
      slug="clear-consistent-designs"
      icon={<MdDesignServices className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-rose-500 to-red-400 text-black"
    />
    <SkillBadge
      slug="leadership"
      icon={<GiCrown className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-fuchsia-500 to-pink-400 text-black"
    />
    <SkillBadge
      slug="responsible-ai-usage"
      icon={<RiRobot2Fill className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-cyan-500 to-sky-400 text-black"
    />
    <SkillBadge
      slug="active-learning"
      icon={<FaBookReader className="h-8 w-8 text-black" />}
      badgeClass="bg-gradient-to-tr from-yellow-500 to-lime-400 text-black"
    />
  </>
);
