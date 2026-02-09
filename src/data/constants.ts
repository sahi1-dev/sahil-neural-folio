export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PYTHON = "python",
  JAVA = "java",
  ML = "ml",
  SQL = "sql",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: { id: 1, name: "js", label: "JavaScript", shortDescription: "Making web interactive! 🚀", color: "#f0db4f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  [SkillNames.TS]: { id: 2, name: "ts", label: "TypeScript", shortDescription: "JS with types! 🔒", color: "#007acc", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  [SkillNames.HTML]: { id: 3, name: "html", label: "HTML", shortDescription: "The skeleton of the web. 🦴", color: "#e34c26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  [SkillNames.CSS]: { id: 4, name: "css", label: "CSS", shortDescription: "Adding the drip to web. 🎨", color: "#563d7c", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  [SkillNames.REACT]: { id: 5, name: "react", label: "React", shortDescription: "UI components boss! ⚛️", color: "#61dafb", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  [SkillNames.NEXTJS]: { id: 6, name: "nextjs", label: "Next.js", shortDescription: "The fullstack framework. ⚡", color: "#fff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  [SkillNames.TAILWIND]: { id: 7, name: "tailwind", label: "Tailwind", shortDescription: "Rapid styling! 🌪️", color: "#38bdf8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
  [SkillNames.NODEJS]: { id: 8, name: "nodejs", label: "Node.js", shortDescription: "JS on the server! 🔙", color: "#6cc24a", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  [SkillNames.EXPRESS]: { id: 9, name: "express", label: "Express", shortDescription: "Backend simplified! 🚂", color: "#fff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  [SkillNames.MONGODB]: { id: 10, name: "mongodb", label: "MongoDB", shortDescription: "NoSQL Database. 🍃", color: "#336791", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  [SkillNames.GIT]: { id: 11, name: "git", label: "Git", shortDescription: "Version control king. 🔄", color: "#f1502f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  [SkillNames.GITHUB]: { id: 12, name: "github", label: "GitHub", shortDescription: "Hosting my code! 🐙", color: "#000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  [SkillNames.PYTHON]: { id: 13, name: "python", label: "Python", shortDescription: "Backbone of AI/ML. 🐍", color: "#3776ab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  [SkillNames.JAVA]: { id: 14, name: "java", label: "Java", shortDescription: "Enterprise strength! ☕", color: "#ed8b00", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  [SkillNames.ML]: { id: 15, name: "ml", label: "Machine Learning", shortDescription: "Predictive power! 🤖", color: "#ff6f00", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  [SkillNames.SQL]: { id: 16, name: "sql", label: "SQL", shortDescription: "Database queries. 🗄️", color: "#00758f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Jul 2022",
    endDate: "Jul 2023",
    title: "Software Developer (Web & ML Integration)",
    company: "GREEN SOFT",
    description: [
      "Engineered responsive web interfaces using React.js, improving user engagement for 20+ active users.",
      "Spearheaded REST API integrations to bridge frontend components with complex AI backend logic.",
      "Collaborated on deploying ML-driven features directly into production web environments.",
      "Optimized application performance through rigorous debugging and frontend testing."
    ],
    skills: [
      SkillNames.JS,
      SkillNames.REACT,
      SkillNames.HTML,
      SkillNames.PYTHON,
      SkillNames.SQL,
    ],
  },
  {
    id: 2,
    startDate: "2024",
    endDate: "Present",
    title: "AI & Full-Stack Developer (Projects)",
    company: "Academic & Independent",
    description: [
      "Developed 'MyCareerGenie', an AI career advisor using Grok LLM API for personalized roadmaps.",
      "Architected a Lung Cancer Prediction model with 95% accuracy using Deep Learning & Python.",
      "Building scalable MERN stack applications with integrated predictive analytics.",
      "Implementing NLP-based sentiment analysis for mental health detection from social media data."
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.ML,
      SkillNames.NODEJS,
      SkillNames.MONGODB,
      SkillNames.NEXTJS,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};