"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Send, Sparkles } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
// SiWhatsapp yahan add kar diya hai
import { SiGithub, SiLinkedin, SiWhatsapp } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen flex items-center bg-transparent")}>
      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8">
        
        {/* --- LEFT SIDE: CONTENT --- */}
        <div
          className={cn(
            "z-[10] col-span-1",
            "flex flex-col justify-center items-center md:items-start text-center md:text-left",
            "pt-20 pb-10 md:pt-0 md:pl-16 lg:pl-24" 
          )}
        >
          {!isLoading && (
            <div className="flex flex-col items-center md:items-start max-w-2xl">
              
              {/* Intro Badge */}
              <BlurIn delay={0.5}>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">Available for work</span>
                </div>
              </BlurIn>

              {/* Name Section */}
              <div className="w-full">
                <BlurIn delay={0.7}>
                  <h1
                    className={cn(
                      "leading-[0.85] font-black text-white",
                      "text-6xl sm:text-7xl md:text-8xl lg:text-9xl", 
                      "cursor-default tracking-tighter mt-2"
                    )}
                  >
                    {config.author.split(" ")[0]}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-400">
                      {config.author.split(" ")[1]}
                    </span>
                  </h1>
                </BlurIn>

                <BlurIn delay={0.9}>
                  <div className="mt-6 flex items-center gap-3 justify-center md:justify-start">
                    <div className="h-[1px] w-8 bg-zinc-700" />
                    <p className="font-medium text-lg md:text-xl text-zinc-300">
                       Full-Stack AI & ML Engineer
                    </p>
                  </div>
                  <p className="mt-4 text-zinc-500 text-sm md:text-base max-w-md leading-relaxed font-light italic">
                    &quot;Architecting scalable MERN stack applications and integrating Machine Learning models to build next-generation intelligent systems.&quot;
                  </p>
                </BlurIn>
              </div>

              {/* Action Buttons: Resume Chhota + Socials with WhatsApp */}
              <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-fit">
                <BoxReveal delay={1.2} width="100%">
                  <Link
                    href="https://drive.google.com/file/d/18ktKgT1oC-BTTsb57qGi8dV6S13pOgsP/view?usp=sharing"
                    target="_blank"
                    className="w-full sm:w-auto"
                  >
                    <Button className="h-11 px-6 rounded-xl bg-white text-black hover:bg-blue-600 hover:text-white transition-all duration-500 font-bold flex gap-2 w-full text-sm">
                      <File size={16} />
                      Resume
                    </Button>
                  </Link>
                </BoxReveal>

                <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-3xl">
                  {/* GITHUB */}
                  <Link href="https://github.com/sahi1-dev" target="_blank" rel="noopener noreferrer">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-11 w-11 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all" >
                      <SiGithub size={20} />
                    </Button>
                  </Link>
                  
                  {/* LINKEDIN */}
                  <Link href="https://www.linkedin.com/in/md-sahil-a7081a257" target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl text-zinc-400 hover:text-blue-500 hover:bg-white/5 transition-all">
                      <SiLinkedin size={20} />
                    </Button>
                  </Link>
                  
                  {/* WHATSAPP */}
                  <Link href="https://wa.me/919135063969?text=Hello%20Sahil%2C%20I%20saw%20your%20portfolio." target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl text-zinc-400 hover:text-green-500 hover:bg-white/5 transition-all">
                      <SiWhatsapp size={20} />
                    </Button>
                  </Link>
                  
                  <div className="w-[1px] h-6 bg-white/10 mx-1" />
                  
                  <Tooltip delayDuration={300}>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="ghost" 
                          onClick={() => {
                            const contactSection = document.getElementById('contact');
                            if (contactSection) {
                              contactSection.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="h-11 px-5 rounded-xl text-white font-bold uppercase text-[10px] tracking-widest hover:bg-blue-600/10 transition-all border border-white/5"
                        >
                          Hire Me <Send size={12} className="ml-2 text-blue-500" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent side="bottom" className="bg-white text-black font-bold">
                        <p>Let&apos;s talk! 🚀</p>
                      </TooltipContent>
                    </Tooltip>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* --- RIGHT SIDE: KEYBOARD AREA --- */}
        <div className="hidden md:grid col-span-1 relative">
           {/* Keyboard Canvas area */}
        </div>
      </div>

      {/* Scroll Down Icon */}
      <div className="absolute bottom-6 md:bottom-10 left-[50%] translate-x-[-50%] opacity-30 hover:opacity-100 transition-opacity">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;