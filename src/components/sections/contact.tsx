"use client";
import React, { useState } from "react";
import { ArrowUpRight, Mail, User, MessageSquare } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // Pura URL pehle hi generate kar lete hain
  const myEmail = "mdsahilsheikh009@gmail.com";
  const mailtoUrl = `mailto:${myEmail}?subject=Project Inquiry from ${formData.name}&body=Hi Sahil,%0D%0A%0D%0AMessage: ${formData.message}%0D%0A%0D%0AFrom: ${formData.name}%0D%0AEmail: ${formData.email}`;

  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto py-24 relative overflow-hidden">
      
      {/* KINETIC WATERMARK */}
      <div className="absolute left-[-5%] top-[10%] opacity-[0.02] select-none pointer-events-none hidden md:block">
        <h1 className="text-[25vw] font-black leading-none text-white tracking-tighter">HIRE</h1>
      </div>

      <div className="relative z-[20] px-6">
        {/* HEADER AREA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Direct Access Protocol
            </div>
            
            <h2 className="text-6xl md:text-[120px] font-black tracking-tighter leading-[0.85] text-white">
              LET&apos;S <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-400">CONNECT</span>.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6 relative z-[30]">
            <div className="relative">
              {/* Glass Card */}
              <div className="bg-black/60 border border-white/10 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10 group">
                
                <div className="flex justify-between items-center mb-10">
                   <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/30"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
                   </div>
                   <span className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest italic">MD_SAHIL_SHEIKH</span>
                </div>

                <div className="space-y-6">
                  {/* Name Input */}
                  <div className="relative flex items-center group/input">
                    <User className="absolute left-5 text-zinc-600 group-focus-within/input:text-blue-500 transition-colors" size={18} />
                    <input 
                      required
                      placeholder="IDENTIFY YOUR NAME"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-14 pr-6 py-5 text-white outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all font-mono text-xs tracking-widest"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative flex items-center group/input">
                    <Mail className="absolute left-5 text-zinc-600 group-focus-within/input:text-blue-500 transition-colors" size={18} />
                    <input 
                      required
                      type="email"
                      placeholder="YOUR_EMAIL@PROTOCOL.COM"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-14 pr-6 py-5 text-white outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all font-mono text-xs tracking-widest"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="relative flex items-start group/input">
                    <MessageSquare className="absolute left-5 top-5 text-zinc-600 group-focus-within/input:text-blue-500 transition-colors" size={18} />
                    <textarea 
                      required
                      rows={4}
                      placeholder="DESCRIBE YOUR VISION..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-14 pr-6 py-5 text-white outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all font-mono text-xs tracking-widest resize-none"
                    />
                  </div>

                  {/* FIXED BUTTON: Using <a> instead of <button> for better browser compatibility */}
                  <a 
                    href={mailtoUrl}
                    className="w-full py-6 mt-4 bg-white text-black font-black uppercase tracking-[0.4em] text-[11px] rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-blue-600 hover:text-white group/btn active:scale-95 shadow-xl shadow-blue-600/10 cursor-pointer"
                  >
                    Send Transmission <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </a>
                </div>
              </div>
              
              <div className="absolute -inset-10 bg-blue-600/5 blur-[100px] -z-10 rounded-[4rem]"></div>
            </div>
          </div>

          <div className="lg:col-span-6 hidden lg:block pointer-events-none"></div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;