"use client";

import React from "react";
import { personalDetails } from "@/data/data";
import { motion } from "framer-motion";
import { Mail, GitBranch, ExternalLink, Send, MessageSquare } from "lucide-react";
import Magnetic from "../ui/Magnetic";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 md:px-12 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-10 md:p-16 rounded-[3rem] border border-slate-100 dark:border-white/5"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
            Let's <span className="text-pink">Connect</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
            <Magnetic>
              <a href={`mailto:${personalDetails.email}`} className="flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-2xl bg-lavender/10 text-lavender flex items-center justify-center group-hover:scale-110 group-hover:bg-lavender group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Email</p>
                  <p className="text-lg font-bold group-hover:text-lavender transition-colors">{personalDetails.email}</p>
                </div>
              </a>
            </Magnetic>
            
            <Magnetic>
              <a href={`tel:${personalDetails.phone}`} className="flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-2xl bg-pink/10 text-pink flex items-center justify-center group-hover:scale-110 group-hover:bg-pink group-hover:text-white transition-all">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Phone</p>
                  <p className="text-lg font-bold group-hover:text-pink transition-colors">{personalDetails.phone}</p>
                </div>
              </a>
            </Magnetic>
          </div>

          <div className="flex justify-center gap-6">
            {[
              { icon: GitBranch, link: personalDetails.github, color: "hover:text-white hover:bg-black dark:hover:bg-white dark:hover:text-black" },
              { icon: ExternalLink, link: personalDetails.linkedin, color: "hover:text-white hover:bg-[#0077b5]" }
            ].map((social, i) => (
              <Magnetic key={i}>
                <a 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-16 h-16 rounded-2xl glass flex items-center justify-center text-slate-400 ${social.color} transition-all`}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              </Magnetic>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
