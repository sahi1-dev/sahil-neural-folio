"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Terminal, Zap, Sparkles, Github, ExternalLink, Code2 } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";

const projects = [
  {
    id: "01",
    title: "Lung Cancer Prediction",
    src: "/assets/projects-screenshots/lung-cancer/landing.png",
    live: "https://lung-cancer-detection-beta.vercel.app/",
    github: "https://github.com/sahi1-dev/",
    content: "Deep learning model for lung cancer prediction achieving 95% accuracy.",
    tech: ["Python", "Deep Learning", "Flask"]
  },
  {
    id: "02",
    title: "Depression & NLP",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    live: "https://sahil-sheikh-portfolio.vercel.app/",
    github: "https://github.com/sahi1-dev/Portfolio",
    content: "NLP system to detect depression and anxiety from tweet text using ML.",
    tech: ["NLP", "ML", "Python"]
  },
  {
    id: "03",
    title: "MyCareerGenie AI",
    src: "/assets/projects-screenshots/career-genie/landing.png",
    live: "https://my-career-genie-wizard.vercel.app/",
    github: "https://github.com/sahi1-dev/",
    content: "AI tool providing personalized recommendations for student careers.",
    tech: ["Next.js", "AI", "Tailwind"]
  },
  {
    id: "04",
    title: "Dream-Comfort Store",
    src: "/assets/projects-screenshots/mattress_website/landing.png",
    live: "https://mattress-website.vercel.app/",
    github: "https://github.com/sahi1-dev/",
    content: "Premium E-commerce platform for seamless mattress shopping.",
    tech: ["React", "Stripe", "UX"]
  },
  {
    id: "05",
    title: "Open Source Portfolio",
    src: "/assets/projects-screenshots/portfolio/sa.png", 
    live: "https://github.com/sahi1-dev/Portfolio",
    github: "https://github.com/sahi1-dev/Portfolio",
    content: "High-performance responsive portfolio built with Next.js 14.",
    tech: ["Next.js", "Framer", "UI"]
  },
  {
    id: "06",
    title: "Official Site", 
    src: "/assets/projects-screenshots/portfolio/landing.png", 
    live: "https://sahil-sheikh-portfolio.vercel.app/",
    github: "https://github.com/sahi1-dev/", 
    content: "Official personal portfolio showcasing my journey and skills.",
    tech: ["Vercel", "3D", "React"]
  }
];

const ProjectsSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <SectionWrapper id="projects" className="relative py-32 overflow-hidden bg-transparent">
      
      {/* 🌌 SCROLLING BACKGROUND TEXT */}
      <motion.div 
        style={{ x: bgX }}
        className="absolute inset-0 flex items-center whitespace-nowrap pointer-events-none select-none z-0"
      >
        <h2 className="text-[18rem] md:text-[28rem] font-black text-white/[0.02] uppercase italic tracking-tighter font-serif">
          PROJECTS PROJECTS PROJECTS
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* ⚡ THE MAIN HEADING (Matched with Exp) */}
        <div className="mb-28 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block relative"
          >
            <span className="text-blue-500 font-mono tracking-[0.8em] text-[10px] uppercase mb-4 block">
              {"// SELECTED_CREATIONS_V4.0"}
            </span>
            <h3 className="text-7xl md:text-9xl font-[1000] text-white uppercase tracking-tighter leading-none relative z-10">
              PRO<span className="text-blue-500 italic drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]">JECTS</span>
            </h3>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mt-4"
            />
          </motion.div>
        </div>

        {/* 📋 PROJECT CARDS (Timeline Style) */}
        <div className="relative space-y-24 md:space-y-32" ref={containerRef}>
          
          {/* Central Vertical Path */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-500/10 to-transparent hidden md:block" />

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`relative flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center justify-between gap-8 md:gap-12 group`}
            >
              
              {/* Animated Timeline Node */}
              <div className="absolute left-[-8px] md:left-1/2 md:ml-[-12px] top-10 z-20 hidden md:block">
                <motion.div 
                   whileInView={{ scale: [1, 1.5, 1], transition: { repeat: Infinity, duration: 2 } }}
                   className="w-6 h-6 rounded-full bg-black border-2 border-blue-500 shadow-[0_0_15px_#3b82f6]" 
                />
              </div>

              {/* CARD CONTAINER */}
              <div className="w-full md:w-[48%]">
                <motion.div 
                  whileHover={{ y: -10, scale: 1.01 }}
                  className="relative p-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent overflow-hidden"
                >
                  <div className="bg-zinc-950/40 backdrop-blur-2xl rounded-[2.5rem] p-6 md:p-10 relative z-10">
                    
                    <Sparkles size={20} className="absolute top-8 right-8 text-blue-500/20 group-hover:text-blue-500 transition-colors" />

                    {/* Image Preview (Exclusive to Projects) */}
                    <div className="relative h-44 w-full mb-8 rounded-2xl overflow-hidden border border-white/5">
                        <Image 
                          src={project.src} 
                          alt={project.title} 
                          fill 
                          className="object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-transparent transition-colors" />
                    </div>

                    <div className="flex items-center gap-5 mb-6">
                      <div className="p-3 bg-blue-500/10 rounded-2xl">
                        <Code2 className="text-blue-500" size={24} />
                      </div>
                      <div>
                        <h4 className="text-2xl md:text-3xl font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tighter">
                          {project.title}
                        </h4>
                      </div>
                    </div>

                    <p className="text-zinc-400 text-sm leading-relaxed mb-8 italic">
                      {project.content}
                    </p>

                    {/* Skill Tags / Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((skill, i) => (
                        <span key={i} className="text-[9px] px-3 py-1 rounded-md bg-white/5 text-zinc-400 border border-white/5 group-hover:border-blue-500/30 transition-all font-mono uppercase tracking-widest">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Final Action Buttons */}
                    <div className="flex gap-4">
                        <a href={project.live} target="_blank" className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-[10px] font-black uppercase hover:bg-blue-500 hover:text-white transition-all">
                           Live <ExternalLink size={14} />
                        </a>
                        <a href={project.github} target="_blank" className="p-3 bg-zinc-900 border border-white/5 text-white rounded-xl hover:bg-zinc-800 transition-all">
                           <Github size={18} />
                        </a>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* YEAR & INDEX (Visual Decor) */}
              <div className={`hidden md:block w-[40%] ${index % 2 === 0 ? "text-left" : "text-right"}`}>
                <div className="relative group cursor-default">
                  <span className="text-[12rem] font-black text-white/[0.01] group-hover:text-blue-500/[0.05] transition-all duration-1000 leading-none">
                    0{index + 1}
                  </span>
                  <div className={`absolute bottom-8 ${index % 2 === 0 ? "left-0" : "right-0"}`}>
                    <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm shadow-xl">
                       <Zap size={18} fill="currentColor" className="text-blue-500" /> 
                       <span className="text-blue-500 font-mono text-sm font-bold tracking-[0.2em] uppercase">
                          Build_v{project.id}
                       </span>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ProjectsSection;