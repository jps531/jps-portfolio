"use client";

import type { SiteContent } from "@/lib/content";
import { ContentProvider } from "./content-context";
import {
  adtranColours,
  camgianColours,
  hailStateUnisColours,
  msstateColours,
  portfolioWebsiteColours,
  taylorsvilleColours,
} from "./config/card-colours";
import { DoubleStripe } from "./components/double-stripe";
import { ProfilePicture } from "./components/profile-picture";
import { DarkModeSelector } from "./components/dark-mode-toggle";
import { JSX, useEffect, useState } from "react";
import { ExperienceCard } from "./components/experience-card";
import { EducationCard } from "./components/education-card";
import { Section } from "./components/section";
import { ProjectCard } from "./components/project-card";
import { FaBriefcase, FaGraduationCap, FaHeart, FaLink } from "react-icons/fa";
import { FiBox } from "react-icons/fi";
import { BiCodeAlt } from "react-icons/bi";
import { GiSkills } from "react-icons/gi";
import { TbPhotoFilled } from "react-icons/tb";
import { toolGroups } from "./config/tools";
import { softSkills } from "./config/skills";
import { PiStarFill } from "react-icons/pi";
import { passions } from "./config/passions";
import { skipLinkText } from "./config/accessibility-text";

/**
 * The App Home page.
 */
export function HomePage({ content }: { content: SiteContent }) {
  const {
    intro,
    experience,
    education,
    projects,
    toolGroups: groupHeadings,
  } = content;

  /** HOOKS */

  /**
   * The height of the header.
   */
  const [headerHeight, setHeaderHeight] = useState<number>(288);

  /**
   * Whether the header is collapsed.
   */
  const [headerCollapsed, setHeaderCollapsed] = useState<boolean>(false);

  /**
   * Collapses the header once the page scrolls down and expands it again at the top.
   *
   * The listener is added in an effect because `window` doesn't exist while the
   * page is pre-rendered on the server.
   */
  useEffect(() => {
    const handleScroll = () => {
      if (!headerCollapsed && document.documentElement.scrollTop > 110) {
        setHeaderHeight(144);
        setHeaderCollapsed(true);
      } else if (headerCollapsed && document.documentElement.scrollTop < 5) {
        setHeaderHeight(288);
        setHeaderCollapsed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headerCollapsed]);

  /** COMPONENTS */

  /**
   * The App Title.
   */
  const appTitle: JSX.Element = (
    <div className="w-fit p-4 h-fit z-20 flex flex-col items-center justify-center bg-jps-cream dark:bg-black">
      <h1 className="flex flex-col md:flex-row items-center justify-center md:gap-4">
        <span className="text-jps-green dark:text-jps-cream font-extrabold text-4xl md:text-6xl uppercase">
          {intro.firstName}
        </span>{" "}
        <span className="text-jps-green dark:text-jps-cream font-extrabold -mt-2 md:mt-0 text-xl md:text-6xl uppercase">
          {intro.lastName}
        </span>
      </h1>
      <span className="text-jps-blue-dark dark:text-jps-blue-light font-extrabold text-[10px] md:text-lg uppercase hidden md:block">
        {intro.subtitles.join(" | ")}
      </span>
    </div>
  );

  /**
   * The App Header.
   */
  const appHeader: JSX.Element = (
    <header
      style={{
        height: `${headerHeight}px`,
        boxShadow: headerCollapsed
          ? "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
          : "",
      }}
      className="sticky top-0 z-10 bg-jps-cream dark:bg-black pt-4 gap-6 md:gap-8 w-full flex flex-row md:flex-row items-center text-center justify-center max-h-72 [transition:height_0.4s,box-shadow_0.4s] motion-reduce:[transition:none]"
    >
      <ProfilePicture
        size={headerHeight * 0.75}
        className={headerCollapsed ? "border-[6px]" : "border-8"}
      />
      {appTitle}
      <DoubleStripe />
      <div className="absolute top-4 right-4">
        <DarkModeSelector />
      </div>
    </header>
  );

  /**
   * The App Intro.
   */
  const appIntro: JSX.Element = (
    <div className="w-full h-fit flex flex-col text-center" id="intro">
      <p className="text-black dark:text-jps-cream font-semibold italic text-base text-left px-10 py-0 md:p-10 z-0">
        {intro.text}
      </p>
    </div>
  );

  /**
   * The Experience Section.
   */
  const experienceSection: JSX.Element = (
    <Section title="Experience" icon={<FaBriefcase className="h-5 w-5" />}>
      <ExperienceCard {...experience.camgian} {...camgianColours} />
      <ExperienceCard {...experience.adtran} {...adtranColours} />
    </Section>
  );

  /**
   * The Education Section.
   */
  const educationSection: JSX.Element = (
    <Section title="Education" icon={<FaGraduationCap className="h-7 w-7" />}>
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <EducationCard {...education.msstate} {...msstateColours} />
        <EducationCard {...education.taylorsville} {...taylorsvilleColours} />
      </div>
    </Section>
  );

  /**
   * The Personal Projects Section.
   */
  const personalProjectsSection: JSX.Element = (
    <Section
      title="Personal Projects"
      titleClass="min-w-72"
      icon={<FiBox className="h-6 w-6" />}
    >
      <ProjectCard {...projects.hailstateunis} {...hailStateUnisColours} />
      <ProjectCard
        {...projects["portfolio-website"]}
        {...portfolioWebsiteColours}
      />
    </Section>
  );

  /**
   * The Tools and Technologies Section.
   */
  const toolsTechnologiesSection: JSX.Element = (
    <Section
      title="Tools and Technologies"
      icon={<BiCodeAlt className="h-7 w-7" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
        {toolGroups.map(({ slug, tools }) => (
          <div
            key={slug}
            className="flex flex-col items-center gap-5 rounded-xl bg-black/10 dark:bg-jps-cream/10 px-4 py-5"
          >
            <h3 className="text-xl font-extrabold uppercase">
              {groupHeadings[slug].title}
            </h3>
            <div className="flex flex-row flex-wrap justify-center items-center gap-4">
              {tools}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );

  /**
   * The Soft Skills and Principles Section.
   */
  const softSkillsPrinciplesSection: JSX.Element = (
    <Section
      title="Soft Skills and Principles"
      titleClass="min-w-60"
      icon={<GiSkills className="h-5 w-5" />}
    >
      <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-4">
        {softSkills}
      </div>
    </Section>
  );

  /**
   * The Passions Section.
   */
  const passionsSection: JSX.Element = (
    <Section title="Passions" icon={<FaHeart className="h-5 w-5" />}>
      <div className="flex flex-row flex-wrap gap-4 w-fit justify-center items-center">
        {passions}
      </div>
    </Section>
  );

  /**
   * The Design Portfolio Section.
   */
  const designPortfolioSection: JSX.Element = (
    <Section
      title="Design Portfolio"
      titleClass="min-w-72"
      icon={<TbPhotoFilled className="h-5 w-5" />}
    >
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <iframe
          title="Camgian x STATE Student Section Design Portfolio"
          src="https://www.behance.net/embed/project/215410207?ilo0=1"
          height="300"
          width="300"
          allowFullScreen
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          className="bg-jps-cream dark:bg-black rounded-xl"
        />
      </div>
    </Section>
  );

  /**
   * The Spotlight Section.
   */
  const spotlightSection: JSX.Element = (
    <Section title="Spotlight" icon={<PiStarFill className="h-5 w-5" />}>
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <iframe
          title="Columbus Commercial Dispatch: How Paul Sullivan's Uniform Database Became a Go-To Resource for Bulldogs Fans"
          src="https://cdispatch.com/sports/how-paul-sullivans-uniform-database-became-a-go-to-resource-for-bulldogs-fans/"
          allowFullScreen
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          className="bg-jps-cream dark:bg-black rounded-xl w-full max-w-[40rem] h-96"
        />
      </div>
    </Section>
  );

  /**
   * The Links Section.
   */
  const linksSection: JSX.Element = (
    <Section title="Links" icon={<FaLink className="h-5 w-5" />}>
      <div className="flex flex-col md:flex-row justify-center items-center gap-4"></div>
    </Section>
  );

  /**
   * The App Sections.
   */
  const appSections: JSX.Element = (
    <div className="w-full h-full flex flex-col text-center gap-4">
      {experienceSection}
      {educationSection}
      {personalProjectsSection}
      {toolsTechnologiesSection}
      {softSkillsPrinciplesSection}
      {passionsSection}
      {designPortfolioSection}
      {spotlightSection}
      {linksSection}
    </div>
  );

  /**
   * The site's version (version.txt), at the end of the page.
   */
  const versionFooter: JSX.Element = (
    <footer className="w-full p-6 pb-24 md:pb-6 text-center text-xs font-semibold text-black/70 dark:text-jps-cream/80">
      v{process.env.SITE_VERSION}
    </footer>
  );

  /**
   * The App Footer.
   */
  const appFooter: JSX.Element = (
    <aside className="md:hidden sticky bottom-0 w-full p-4 h-fit z-20 flex flex-col items-center justify-center bg-jps-cream dark:bg-black">
      <span className="text-jps-blue-dark dark:text-jps-blue-light font-extrabold text-xs uppercase">
        {intro.subtitles.join(" | ")}
      </span>
    </aside>
  );

  /** RETURN */

  return (
    <ContentProvider value={content}>
      <div className="flex w-full font-montserrat bg-jps-cream dark:bg-black items-center justify-items-center min-h-screen">
        <div className="flex flex-col row-start-2 items-center w-full h-full">
          {/* Hidden until it has keyboard focus. It moves focus to the main content, which takes
            focus without showing an outline, as it isn't a control. */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-black focus:text-jps-cream focus:px-4 focus:py-2 focus:font-bold dark:focus:bg-jps-cream dark:focus:text-black"
          >
            {skipLinkText}
          </a>
          {appHeader}
          <main
            id="main-content"
            tabIndex={-1}
            className="flex flex-col items-center w-full focus:outline-none scroll-mt-72"
          >
            {appIntro}
            {appSections}
          </main>
          {versionFooter}
          {appFooter}
        </div>
      </div>
    </ContentProvider>
  );
}
