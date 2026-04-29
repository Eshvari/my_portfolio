"use client";

import React from "react";
import { aboutBio, personalDetails } from "@/data/data";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const About = () => {
  return (
    <section className="py-24 px-4 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] rounded-[32px] overflow-hidden border-8 border-white dark:border-white/10 shadow-2xl shadow-lavender/20"
        >
          <Image 
            src="/profile.jpeg" 
            alt="Ishwari Lamkhade"
            fill
            sizes="(max-width: 768px) 100vw, 32rem"
            loading="eager"
            className="object-cover"
            style={{ objectPosition: "center 10%" }}
          />
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-lavender/20 blur-3xl rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-black mb-8 tracking-tighter uppercase">
            ABOUT ME
          </h2>
          <p className="text-lg md:text-xl text-slate-500 mb-12 leading-relaxed font-medium">
            {aboutBio.text}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutBio.highlights.map((highlight, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 glass p-4 rounded-2xl hover:border-lavender/30 transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-accent" />
                <span className="text-sm font-black uppercase tracking-widest">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
