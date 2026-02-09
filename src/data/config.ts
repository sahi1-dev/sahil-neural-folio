const config = {
  title: "Md Sahil | MERN Stack Developer & ML Specialist",
  description: {
    long: "I am a MERN Stack Developer and ML Integration Specialist currently pursuing my MCA in AI/ML from Galgotias University. I specialize in building robust full-stack applications and integrating intelligent machine learning models, such as lung cancer prediction systems and AI-driven career tools, to solve real-world challenges.",
    short:
      "MERN Stack Developer & ML Integration Specialist building intelligent web experiences and predictive AI models.",
  },
  keywords: [
    "Md Sahil",
    "portfolio",
    "MERN Stack Developer",
    "Machine Learning Engineer",
    "AI Integration",
    "Python Developer",
    "Full-stack developer",
    "Galgotias University",
    "Predictive Modeling",
    "React Developer",
    "Next.js",
    "Lung Cancer Prediction ML",
  ],
  author: "Md Sahil",
  // Tere CV se uthaya hua sahi email
  email: "mdsahilsheikh009@gmail.com", 
  site: "https://sahil-sheikh-portfolio.vercel.app", // Isse apne live URL se change kar lena

  // for github stars button
  githubUsername: "sahi1-dev", 
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/your-username",
    linkedin: "https://linkedin.com/in/md-sahil", 
    instagram: "https://www.instagram.com/your-username",
    facebook: "https://www.facebook.com/your-username",
    github: "https://github.com/sahi1-dev",
  },
};

export { config };