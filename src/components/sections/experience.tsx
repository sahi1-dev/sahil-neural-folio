"use client";
import React, { useRef } from "react";
import { EXPERIENCE } from "@/data/constants";
import SectionWrapper from "../ui/section-wrapper";
import { motion, useScroll, useTransform } from "framer-motion";
import { Terminal, Zap, Sparkles, ShieldCheck } from "lucide-react";

const ExperienceSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Background "EXPERIENCE" text movement
  const bgX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <SectionWrapper id="experience" className="relative py-32 overflow-hidden bg-transparent">
      
      {/* 🌌 SCROLLING BACKGROUND TEXT */}
      <motion.div 
        style={{ x: bgX }}
        className="absolute inset-0 flex items-center whitespace-nowrap pointer-events-none select-none z-0"
      >
        <h2 className="text-[18rem] md:text-[28rem] font-black text-white/[0.02] uppercase italic tracking-tighter">
          EXPERIENCE EXPERIENCE EXPERIENCE
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* ⚡ THE MAIN HEADING */}
        <div className="mb-28 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block relative"
          >
            <span className="text-emerald-500 font-mono tracking-[0.8em] text-[10px] uppercase mb-4 block">
              {"// CAREER_MILESTONES_V4.0"}
            </span>
            <h3 className="text-7xl md:text-9xl font-[1000] text-white uppercase tracking-tighter leading-none relative z-10">
              EXP<span className="text-emerald-500 italic drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]">ERIENCE</span>
            </h3>
            {/* Aesthetic Line below heading */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent mt-4"
            />
          </motion.div>
        </div>

        {/* 📋 TIMELINE CARDS */}
        <div className="relative space-y-32" ref={containerRef}>
          
          {/* Central Vertical Path */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent hidden md:block" />

          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`relative flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center justify-between gap-12 group`}
            >
              
              {/* Animated Timeline Node */}
              <div className="absolute left-[-8px] md:left-1/2 md:ml-[-12px] top-10 z-20">
                <motion.div 
                   whileInView={{ scale: [1, 1.5, 1], transition: { repeat: Infinity, duration: 2 } }}
                   className="w-6 h-6 rounded-full bg-black border-2 border-emerald-500 shadow-[0_0_15px_#10b981]" 
                />
              </div>

              {/* CARD CONTAINER */}
              <div className="w-full md:w-[48%]">
                <motion.div 
                  whileHover={{ y: -10, scale: 1.01 }}
                  className="relative p-1 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent overflow-hidden"
                >
                  {/* Glassmorphic Inner Body */}
                  <div className="bg-zinc-950/40 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-10 relative z-10">
                    
                    {/* Corner Sparkle */}
                    <Sparkles size={20} className="absolute top-8 right-8 text-emerald-500/20 group-hover:text-emerald-500 transition-colors" />

                    <div className="flex items-center gap-5 mb-8">
                      <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-all duration-500 rotate-3 group-hover:rotate-0">
                        <Terminal className="text-emerald-500" size={26} />
                      </div>
                      <div>
                        <h4 className="text-3xl font-black text-white group-hover:text-emerald-400 transition-colors uppercase tracking-tighter">
                          {exp.title}
                        </h4>
                        <p className="text-emerald-500/60 font-mono text-[10px] mt-1 uppercase tracking-widest">{exp.company}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      {exp.description.slice(0, 3).map((desc, i) => (
                        <p key={i} className="text-zinc-400 text-sm leading-relaxed flex gap-3">
                          <span className="text-emerald-500 mt-1 shrink-0">▹</span>
                          {desc}
                        </p>
                      ))}
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, i) => (
                        <span key={i} className="text-[9px] px-3 py-1 rounded-md bg-white/5 text-zinc-400 border border-white/5 group-hover:border-emerald-500/30 transition-all font-mono uppercase">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* YEAR & INDEX INDICATOR */}
              <div className={`hidden md:block w-[40%] ${index % 2 === 0 ? "text-left" : "text-right"}`}>
                <div className="relative group cursor-default">
                  <span className="text-[12rem] font-black text-white/[0.01] group-hover:text-emerald-500/[0.05] transition-all duration-1000 leading-none">
                    0{index + 1}
                  </span>
                  <div className={`absolute bottom-8 ${index % 2 === 0 ? "left-0" : "right-0"}`}>
                    <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-sm shadow-xl">
                       <Zap size={18} fill="currentColor" className="text-emerald-500" /> 
                       <span className="text-emerald-500 font-mono text-sm font-bold tracking-widest">
                          {(exp as any).date || "2023 - 2024"}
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

export default ExperienceSection;