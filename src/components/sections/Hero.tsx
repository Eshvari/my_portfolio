"use client";

import React from "react";
import { motion } from "framer-motion";
import { heroContent, personalDetails } from "@/data/data";
import Magnetic from "../ui/Magnetic";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-4 overflow-hidden animated-gradient">
      {/* Background Blobs */}
      <div className="blob top-[-10%] left-[-10%] bg-lavender" />
      <div className="blob bottom-[-10%] right-[-10%] bg-pink" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10"
      >
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-lavender to-pink shadow-2xl overflow-hidden">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-background">
              <Image 
                src={heroContent.profilePhoto} 
                alt={personalDetails.name}
                fill
                sizes="(max-width: 768px) 192px, 256px"
                loading="eager"
                className="object-cover"
                style={{ objectPosition: "center 10%" }}
                priority
              />
            </div>
          </div>
        </motion.div>

        <motion.h2 
          variants={itemVariants}
          className="text-lg md:text-xl font-bold text-lavender mb-4 tracking-tight"
        >
          {heroContent.greeting} 👋
        </motion.h2>

        <motion.h1 
          variants={itemVariants}
          className="text-3xl md:text-5xl font-black mb-8 tracking-tighter leading-tight"
        >
          <span className="text-foreground">{personalDetails.role.split(" | ")[0]}</span> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-pink to-blue-accent">
            {personalDetails.role.split(" | ").slice(1).join(" & ")}
          </span>
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-2xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          {heroContent.tagline}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-6">
          <Magnetic>
            <a href="#projects" className="px-8 py-5 bg-lavender text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-lavender/20 hover:shadow-lavender/40 transition-all active:scale-95">
              View Projects <ArrowRight className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${personalDetails.email}`} className="px-8 py-5 glass text-foreground rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-white/10 transition-all active:scale-95">
              Hire Me <Mail className="w-5 h-5 text-pink" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={personalDetails.resumeUrl} download className="px-8 py-5 glass text-foreground rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-white/10 transition-all active:scale-95">
              Resume <Download className="w-5 h-5 text-blue-accent" />
            </a>
          </Magnetic>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center gap-6 mt-8">
          <Magnetic>
            <a 
              href={personalDetails.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0077b5] transition-all"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a 
              href={personalDetails.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all"
            >
              <FaGithub className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a 
              href={`mailto:${personalDetails.email}`} 
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-pink transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
      
      {/* Decorative floating particles simulated by CSS/Motion would go here */}
    </section>
  );
};

export default Hero;
