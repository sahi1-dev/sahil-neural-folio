import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiPython,
  SiTailwindcss,
  SiTypescript,
  SiScikitlearn,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link className="font-mono underline flex gap-2" rel="noopener" target="_new" href={live}>
        <Button variant={"default"} size={"sm"}>
          Visit Live <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link className="font-mono underline flex gap-2" rel="noopener" target="_new" href={repo}>
          <Button variant={"default"} size={"sm"}>
            Github <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };

const PROJECT_SKILLS = {
  next: { title: "Next.js", bg: "black", fg: "white", icon: <RiNextjsFill /> },
  python: { title: "Python", bg: "black", fg: "white", icon: <SiPython /> },
  mongo: { title: "MongoDB", bg: "black", fg: "white", icon: <SiMongodb /> },
  js: { title: "JavaScript", bg: "black", fg: "white", icon: <SiJavascript /> },
  ts: { title: "TypeScript", bg: "black", fg: "white", icon: <SiTypescript /> },
  react: { title: "React.js", bg: "black", fg: "white", icon: <RiReactjsFill /> },
  sklearn: { title: "Scikit-Learn", bg: "black", fg: "white", icon: <SiScikitlearn /> },
  tailwind: { title: "Tailwind", bg: "black", fg: "white", icon: <SiTailwindcss /> },
  framer: { title: "Framer Motion", bg: "black", fg: "white", icon: <TbBrandFramerMotion /> },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "my-career-genie-wizard",
    category: "AI & Education",
    title: "Career Genie Wizard",
    src: `${BASE_PATH}/career-genie/landing.png`, // Code ko bata diya image kahan hai
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.sklearn],
    },
    live: "https://my-career-genie-wizard.vercel.app/", 
    github: "https://github.com/sahi1-dev/my-career-genie-wizard",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl text-purple-400">AI Career Guidance</TypographyP>
          <TypographyP className="font-mono">AI roadmaps for students. Career matching made easy.</TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "mattress-website",
    category: "E-commerce",
    title: "Dream-Comfort Mattress",
    src: `${BASE_PATH}/mattress_website/landing.png`, // Mattress image path
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.mongo],
    },
    live: "https://mattress-website.vercel.app/", 
    github: "https://github.com/sahi1-dev/mattress_website",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl text-blue-400">Live E-commerce Platform</TypographyP>
          <TypographyP className="font-mono">Clean landing page for a real mattress store.</TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "lung-cancer-prediction",
    category: "Data Science",
    title: "Lung Cancer Prediction",
    src: `${BASE_PATH}/lung-cancer/landing.png`, // Lung Cancer image path
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.sklearn],
    },
    live: "https://github.com/sahi1-dev/lung-cancer-prediction",
    github: "https://github.com/sahi1-dev/lung-cancer-prediction",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl text-red-400">Health-Tech Analysis</TypographyP>
          <TypographyP className="font-mono">Predicting cancer stages with 95% accuracy using ML.</TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "portfolio-3d",
    category: "Personal Brand",
    title: "Sahil's 3D Portfolio",
    src: `${BASE_PATH}/portfolio/landing.png`, // Portfolio image path
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.framer, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.ts],
    },
    live: "https://github.com/sahi1-dev/portfolio",
    github: "https://github.com/sahi1-dev/portfolio",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-center">Interactive 3D Experience</TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  }
];

export default projects;