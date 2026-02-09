"use client";
import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Code, BookOpen, School, Calendar, Award, Sparkles } from "lucide-react";

const educationData = [
  {
    degree: "Master of Computer Applications",
    specialization: "AI & Machine Learning",
    school: "Galgotias University",
    year: "2024 — 2026",
    performance: "8.0 CGPA",
    color: "from-blue-500/20 to-transparent",
    borderColor: "group-hover:border-blue-500/50",
    icon: <GraduationCap className="text-blue-500" size={28} />,
  },
  {
    degree: "Bachelor of Computer Applications",
    specialization: "Software Development",
    school: "RN College, Hajipur",
    year: "2020 — 2023",
    performance: "76.4%",
    color: "from-emerald-500/20 to-transparent",
    borderColor: "group-hover:border-emerald-500/50",
    icon: <Code className="text-emerald-400" size={28} />,
  },
  {
    degree: "Intermediate (12th Grade)",
    specialization: "Science Stream",
    school: "RBS College",
    year: "2018 — 2020",
    performance: "60.4%",
    color: "from-amber-500/20 to-transparent",
    borderColor: "group-hover:border-amber-500/50",
    icon: <BookOpen className="text-amber-400" size={28} />,
  },
  {
    degree: "Secondary School (10th)",
    specialization: "General Subjects",
    school: "G.A. Inter School",
    year: "2018",
    performance: "50.8%",
    color: "from-purple-500/20 to-transparent",
    borderColor: "group-hover:border-purple-500/50",
    icon: <School className="text-purple-400" size={28} />,
  }
];

const EducationSection = () => {
  return (
    <section className="py-24 relative bg-transparent overflow-hidden" id="education">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* HEADING SECTION */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="text-blue-500" size={16} />
            <span className="text-blue-400 font-mono text-[10px] tracking-[0.6em] uppercase font-bold italic">
              Academic Roadmap
            </span>
          </motion.div>
          <h2 className="text-7xl md:text-9xl font-[1000] text-white tracking-tighter uppercase leading-none">
            EDU<span className="text-blue-500 italic">CATION</span>
          </h2>
        </div>

        {/* CARDS LIST */}
        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative rounded-[2rem] border border-white/5 bg-zinc-900/30 backdrop-blur-xl p-6 md:p-8 transition-all duration-500 ${edu.borderColor}`}
            >
              {/* Animated Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2rem] pointer-events-none`} />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                
                {/* ICON BOX */}
                <div className="p-5 bg-zinc-800/80 rounded-2xl border border-white/5 shadow-xl group-hover:scale-110 transition-transform duration-500">
                  {edu.icon}
                </div>

                {/* INFO */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <h3 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase leading-none group-hover:text-blue-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 bg-white/5 px-4 py-1 rounded-full border border-white/10 self-start">
                      <Calendar size={14} className="text-zinc-500" />
                      <span className="text-zinc-400 font-mono text-xs font-bold tracking-widest">{edu.year}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <p className="text-zinc-400 font-bold text-xs md:text-sm uppercase tracking-widest">
                      {edu.school}
                    </p>
                    <span className="text-zinc-700 hidden md:inline">|</span>
                    <p className="text-blue-500/80 font-mono text-xs uppercase font-black tracking-tighter italic">
                      {edu.specialization}
                    </p>
                  </div>

                  {/* PERFORMANCE BAR */}
                  <div className="mt-6 flex items-center justify-between pt-6 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1">Final Result</span>
                      <div className="flex items-center gap-2">
                        <Award size={18} className="text-blue-500" />
                        <span className="text-white text-3xl font-[1000] italic tracking-tighter">{edu.performance}</span>
                      </div>
                    </div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="text-white/5 font-black text-6xl italic select-none hidden md:block"
                    >
                      {index + 1}
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
      </div>
    </section>
  );
};

export default EducationSection;