import { JSX } from "react";
import { BiLogoPostgresql, BiLogoTypescript } from "react-icons/bi";
import { DiJenkins } from "react-icons/di";
import {
  FaApple,
  FaAws,
  FaDocker,
  FaJava,
  FaMicrosoft,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { GoCopilot } from "react-icons/go";
import { GrGraphQl } from "react-icons/gr";
import { IoLogoGithub } from "react-icons/io5";
import { MdAccessibilityNew, MdImage } from "react-icons/md";
import {
  PiFigmaLogoDuotone,
  PiGitlabLogoDuotone,
  PiPenNibDuotone,
} from "react-icons/pi";
import {
  RiJavascriptFill,
  RiNextjsFill,
  RiNodejsLine,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiAnsible,
  SiBitbucket,
  SiClaude,
  SiCloudflare,
  SiCloudinary,
  SiConfluence,
  SiDbeaver,
  SiDependabot,
  SiDiagramsdotnet,
  SiEslint,
  SiFastapi,
  SiGithubactions,
  SiGo,
  SiJest,
  SiJetbrains,
  SiJira,
  SiKeycloak,
  SiLetsencrypt,
  SiNginx,
  SiNginxproxymanager,
  SiNumpy,
  SiPandas,
  SiPosthog,
  SiPrefect,
  SiPrisma,
  SiPytest,
  SiQt,
  SiRuff,
  SiRust,
  SiStorybook,
  SiTrpc,
  SiTurborepo,
  SiUv,
  SiVitest,
  SiYaml,
} from "react-icons/si";
import {
  TbApiApp,
  TbBrandAdobePhotoshop,
  TbChecklist,
  TbMasksTheater,
  TbPolygon,
  TbSoup,
  TbSparkles,
  TbWorldLatitude,
} from "react-icons/tb";
import { VscVscodeInsiders } from "react-icons/vsc";
import { ToolBadge } from "../components/tool-badge";

/**
 * The tools, in groups, in the order they appear. Each group's heading is in
 * content/tool-groups/<slug>.md.
 *
 * Badges whose colour barely shows against the group's card in dark mode (below 2:1) get a thin
 * cream edge there (`dark:shadow-[...]`), so they don't disappear. scripts/contrast.test.mjs checks
 * both that and each badge's text and icon contrast.
 */
export const toolGroups: { slug: string; tools: JSX.Element }[] = [
  {
    slug: "languages",
    tools: (
      <>
        <ToolBadge
          title="TypeScript"
          link="https://www.typescriptlang.org/"
          icon={<BiLogoTypescript className="h-8 w-8 text-white" />}
          badgeClass="bg-sky-700"
        />
        <ToolBadge
          title="JavaScript"
          link="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
          icon={<RiJavascriptFill className="h-8 w-8 text-black" />}
          badgeClass="bg-yellow-400 text-black"
        />
        <ToolBadge
          title="Python"
          link="https://www.python.org/"
          icon={<FaPython className="h-8 w-8 text-white" />}
          badgeClass="bg-blue-600"
        />
        <ToolBadge
          title="Java"
          link="https://www.java.com/"
          icon={<FaJava className="h-8 w-8 text-black" />}
          badgeClass="bg-orange-600 text-black"
        />
        <ToolBadge
          title="Rust"
          link="https://www.rust-lang.org/"
          icon={<SiRust className="h-8 w-8 text-white" />}
          badgeClass="bg-zinc-900 dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="Go"
          link="https://go.dev/"
          icon={<SiGo className="h-8 w-8 text-black" />}
          badgeClass="bg-[#00ADD8] text-black"
        />
      </>
    ),
  },
  {
    slug: "frontend",
    tools: (
      <>
        <ToolBadge
          title="React"
          link="https://react.dev/"
          icon={<FaReact className="h-8 w-8 text-black" />}
          badgeClass="bg-cyan-400 text-black"
        />
        <ToolBadge
          title="Next.js"
          link="https://nextjs.org/"
          icon={<RiNextjsFill className="h-8 w-8 text-white" />}
          badgeClass="bg-zinc-900 dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="Tailwind CSS"
          link="https://tailwindcss.com/"
          icon={<RiTailwindCssFill className="h-8 w-8 text-black" />}
          badgeClass="bg-sky-500 text-black"
        />
        <ToolBadge
          title="Storybook"
          link="https://storybook.js.org/"
          icon={<SiStorybook className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-pink-500 !via-pink-600 !to-blue-500 text-black"
        />
        <ToolBadge
          title="PyQt"
          link="https://www.riverbankcomputing.com/software/pyqt/"
          icon={<SiQt className="h-8 w-8 text-black" />}
          badgeClass="bg-[#41CD52] text-black"
        />
      </>
    ),
  },
  {
    slug: "backend",
    tools: (
      <>
        <ToolBadge
          title="Node.js"
          link="https://nodejs.org/"
          icon={<RiNodejsLine className="h-8 w-8 text-black" />}
          badgeClass="bg-lime-500 text-black"
        />
        <ToolBadge
          title="FastAPI"
          link="https://fastapi.tiangolo.com/"
          icon={<SiFastapi className="h-8 w-8 text-black" />}
          badgeClass="bg-[#009688] text-black"
        />
        <ToolBadge
          title="tRPC"
          link="https://trpc.io/"
          icon={<SiTrpc className="h-8 w-8 text-black" />}
          badgeClass="bg-cyan-500 text-black"
        />
        <ToolBadge
          title="Prisma"
          link="https://www.prisma.io/"
          icon={<SiPrisma className="h-8 w-8 text-white" />}
          badgeClass="bg-violet-600"
        />
        <ToolBadge
          title="REST APIs"
          link="https://www.redhat.com/en/topics/api/what-is-a-rest-api"
          icon={<TbApiApp className="h-8 w-8 text-white" />}
          badgeClass="bg-rose-600"
        />
        <ToolBadge
          title="GraphQL"
          link="https://graphql.org/"
          icon={<GrGraphQl className="h-8 w-8 text-black" />}
          badgeClass="bg-pink-400 text-black"
        />
        <ToolBadge
          title="Keycloak"
          link="https://www.keycloak.org/"
          icon={<SiKeycloak className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-sky-300 !to-sky-500 text-black"
        />
        <ToolBadge
          title="Prefect"
          link="https://www.prefect.io/"
          icon={<SiPrefect className="h-8 w-8 text-white" />}
          badgeClass="bg-[#070E10] dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
      </>
    ),
  },
  {
    slug: "data-handling",
    tools: (
      <>
        <ToolBadge
          title="PostgreSQL"
          link="https://www.postgresql.org/"
          icon={<BiLogoPostgresql className="h-8 w-8 text-black" />}
          badgeClass="bg-cyan-600 text-black"
        />
        <ToolBadge
          title="pandas"
          link="https://pandas.pydata.org/"
          icon={<SiPandas className="h-8 w-8 text-white" />}
          badgeClass="bg-[#150458] dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="NumPy"
          link="https://numpy.org/"
          icon={<SiNumpy className="h-8 w-8 text-white" />}
          badgeClass="bg-[#013243] dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="Pillow"
          link="https://python-pillow.org/"
          icon={<MdImage className="h-8 w-8 text-white" />}
          badgeClass="bg-teal-700"
        />
        <ToolBadge
          title="Shapely"
          link="https://shapely.readthedocs.io/"
          icon={<TbPolygon className="h-8 w-8 text-white" />}
          badgeClass="bg-slate-600"
        />
        <ToolBadge
          title="pyproj"
          link="https://pyproj4.github.io/pyproj/"
          icon={<TbWorldLatitude className="h-8 w-8 text-white" />}
          badgeClass="bg-cyan-700"
        />
        <ToolBadge
          title="PyYAML"
          link="https://pyyaml.org/"
          icon={<SiYaml className="h-8 w-8 text-white" />}
          badgeClass="bg-[#CB171E]"
        />
        <ToolBadge
          title="Beautiful Soup"
          link="https://www.crummy.com/software/BeautifulSoup/"
          icon={<TbSoup className="h-8 w-8 text-white" />}
          badgeClass="bg-amber-800"
        />
      </>
    ),
  },
  {
    slug: "testing",
    tools: (
      <>
        <ToolBadge
          title="Vitest"
          link="https://vitest.dev/"
          icon={<SiVitest className="h-8 w-8 text-black" />}
          badgeClass="bg-[#00FF74] text-black"
        />
        <ToolBadge
          title="Jest"
          link="https://jestjs.io/"
          icon={<SiJest className="h-8 w-8 text-white" />}
          badgeClass="bg-[#C21325]"
        />
        <ToolBadge
          title="pytest"
          link="https://docs.pytest.org/"
          icon={<SiPytest className="h-8 w-8 text-black" />}
          badgeClass="bg-[#0A9EDC] text-black"
        />
        <ToolBadge
          title="Playwright"
          link="https://playwright.dev/"
          icon={<TbMasksTheater className="h-8 w-8 text-black" />}
          badgeClass="bg-green-600 text-black"
        />
        <ToolBadge
          title="Ruff"
          link="https://docs.astral.sh/ruff/"
          icon={<SiRuff className="h-8 w-8 text-black" />}
          badgeClass="bg-[#D7FF64] text-black"
        />
        <ToolBadge
          title="ESLint"
          link="https://eslint.org/"
          icon={<SiEslint className="h-8 w-8 text-white" />}
          badgeClass="bg-[#4B32C3]"
        />
        <ToolBadge
          title="jsx-a11y"
          link="https://github.com/jsx-eslint/eslint-plugin-jsx-a11y"
          icon={<MdAccessibilityNew className="h-8 w-8 text-white" />}
          badgeClass="bg-[#4B32C3]"
        />
      </>
    ),
  },
  {
    slug: "web-hosting",
    tools: (
      <>
        <ToolBadge
          title="AWS"
          link="https://aws.amazon.com/"
          icon={<FaAws className="h-8 w-8 text-black" />}
          badgeClass="bg-amber-500 text-black"
        />
        <ToolBadge
          title="Docker"
          link="https://www.docker.com/"
          icon={<FaDocker className="h-8 w-8 text-black" />}
          badgeClass="bg-blue-500 text-black"
        />
        <ToolBadge
          title="Ansible"
          link="https://docs.ansible.com/"
          icon={<SiAnsible className="h-8 w-8 text-white" />}
          badgeClass="bg-zinc-900 dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="NGINX"
          link="https://nginx.org/"
          icon={<SiNginx className="h-8 w-8 text-black" />}
          badgeClass="bg-[#009639] text-black"
        />
        <ToolBadge
          title="NGINX Proxy Manager"
          link="https://nginxproxymanager.com/"
          icon={<SiNginxproxymanager className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-orange-500 !via-red-500 !to-purple-500 text-black"
        />
        <ToolBadge
          title="Let's Encrypt / Certbot"
          link="https://letsencrypt.org/"
          icon={<SiLetsencrypt className="h-8 w-8 text-white" />}
          badgeClass="bg-[#003A70] dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="Cloudflare Turnstile"
          link="https://www.cloudflare.com/application-services/products/turnstile/"
          icon={<SiCloudflare className="h-8 w-8 text-black" />}
          badgeClass="bg-[#F38020] text-black"
        />
        <ToolBadge
          title="Cloudinary"
          link="https://cloudinary.com/"
          icon={<SiCloudinary className="h-8 w-8 text-white" />}
          badgeClass="bg-[#3448C5]"
        />
        <ToolBadge
          title="PostHog"
          link="https://posthog.com/"
          icon={<SiPosthog className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-blue-500 !via-orange-600 !to-amber-500 text-black"
        />
      </>
    ),
  },
  {
    slug: "code-management",
    tools: (
      <>
        <ToolBadge
          title="GitHub"
          link="https://github.com/"
          icon={<IoLogoGithub className="h-8 w-8 text-white" />}
          badgeClass="bg-zinc-800 dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="GitLab"
          link="https://about.gitlab.com/"
          icon={<PiGitlabLogoDuotone className="h-8 w-8 text-black" />}
          badgeClass="bg-orange-500 text-black"
        />
        <ToolBadge
          title="Bitbucket"
          link="https://bitbucket.org/"
          icon={<SiBitbucket className="h-8 w-8 text-white" />}
          badgeClass="bg-[#0052CC]"
        />
        <ToolBadge
          title="GitHub Actions"
          link="https://github.com/features/actions"
          icon={<SiGithubactions className="h-8 w-8 text-black" />}
          badgeClass="bg-[#2088FF] text-black"
        />
        <ToolBadge
          title="Jenkins"
          link="https://www.jenkins.io/"
          icon={<DiJenkins className="h-8 w-8 text-black" />}
          badgeClass="bg-red-500 text-black"
        />
        <ToolBadge
          title="Dependabot"
          link="https://docs.github.com/en/code-security/dependabot"
          icon={<SiDependabot className="h-8 w-8 text-white" />}
          badgeClass="bg-[#025E8C]"
        />
      </>
    ),
  },
  {
    slug: "development-tools",
    tools: (
      <>
        <ToolBadge
          title="VS Code"
          link="https://code.visualstudio.com/"
          icon={<VscVscodeInsiders className="h-8 w-8 text-white" />}
          badgeClass="bg-blue-600"
        />
        <ToolBadge
          title="JetBrains"
          link="https://www.jetbrains.com/"
          icon={<SiJetbrains className="h-8 w-8 text-white" />}
          badgeClass="bg-zinc-900 dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="DBeaver"
          link="https://dbeaver.io/"
          icon={<SiDbeaver className="h-8 w-8 text-orange-950" />}
          badgeClass="bg-blue-300 text-orange-950"
        />
        <ToolBadge
          title="uv"
          link="https://docs.astral.sh/uv/"
          icon={<SiUv className="h-8 w-8 text-black" />}
          badgeClass="bg-[#DE5FE9] text-black"
        />
        <ToolBadge
          title="Turbo"
          link="https://turbo.build/"
          icon={<SiTurborepo className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-red-500 !to-blue-500 text-black"
        />
        <ToolBadge
          title="Claude Code"
          link="https://www.claude.com/product/claude-code"
          icon={<SiClaude className="h-8 w-8 text-black" />}
          badgeClass="bg-[#D97757] text-black"
        />
        <ToolBadge
          title="GitHub Copilot"
          link="https://github.com/features/copilot"
          icon={<GoCopilot className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-teal-400 !via-blue-500 !to-purple-500 text-black"
        />
        <ToolBadge
          title="Microsoft Copilot"
          link="https://copilot.microsoft.com/"
          icon={<TbSparkles className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-blue-500 !via-sky-400 !to-violet-400 text-black"
        />
      </>
    ),
  },
  {
    slug: "organization",
    tools: (
      <>
        <ToolBadge
          title="Jira"
          link="https://www.atlassian.com/software/jira"
          icon={<SiJira className="h-8 w-8 text-white" />}
          badgeClass="bg-blue-600"
        />
        <ToolBadge
          title="Confluence"
          link="https://www.atlassian.com/software/confluence"
          icon={<SiConfluence className="h-8 w-8 text-white" />}
          badgeClass="bg-[#172B4D] dark:shadow-[inset_0_0_0_1px_rgb(243_235_225/0.6)]"
        />
        <ToolBadge
          title="Jama"
          link="https://www.jamasoftware.com/"
          icon={<TbChecklist className="h-8 w-8 text-white" />}
          badgeClass="bg-indigo-600"
        />
        <ToolBadge
          title="MS Office"
          link="https://www.office.com/"
          icon={<FaMicrosoft className="h-8 w-8 text-black" />}
          badgeClass="bg-orange-600 text-black"
        />
        <ToolBadge
          title="iWork"
          link="https://www.apple.com/iwork/"
          icon={<FaApple className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-blue-500 !to-green-500 text-black"
        />
      </>
    ),
  },
  {
    slug: "design-tools",
    tools: (
      <>
        <ToolBadge
          title="Figma"
          link="https://www.figma.com/"
          icon={<PiFigmaLogoDuotone className="h-8 w-8 text-black" />}
          badgeClass="!bg-gradient-to-r !from-red-500 !via-purple-500 !to-emerald-500 text-black"
        />
        <ToolBadge
          title="draw.io"
          link="https://www.drawio.com/"
          icon={<SiDiagramsdotnet className="h-8 w-8 text-black" />}
          badgeClass="bg-[#F08705] text-black"
        />
        <ToolBadge
          title="Adobe Photoshop"
          link="https://www.adobe.com/products/photoshop.html"
          icon={<TbBrandAdobePhotoshop className="h-8 w-8 text-white" />}
          badgeClass="!bg-gradient-to-r !from-blue-900 !to-blue-800"
        />
        <ToolBadge
          title="Affinity Designer"
          link="https://affinity.serif.com/en-us/designer/"
          icon={<PiPenNibDuotone className="h-8 w-8 text-white" />}
          badgeClass="!bg-gradient-to-r !from-blue-700 !to-blue-600"
        />
      </>
    ),
  },
];
