"use client";

import React from "react";
import { skillsCategories } from "@/data/data";
import { motion } from "framer-motion";
import { Terminal, Database, Layout, Cpu, Wrench } from "lucide-react";

const Skills = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-slate-50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">SKILLS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillsCategories.map((category, i) => (
            <motion.div 
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] relative group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
                {i === 0 ? <Terminal className="w-16 h-16" /> : i === 1 ? <Database className="w-16 h-16" /> : i === 2 ? <Layout className="w-16 h-16" /> : <Wrench className="w-16 h-16" />}
              </div>

              <h3 className="text-2xl font-black mb-8 text-lavender tracking-tight">{category.name}</h3>
              
              <div className="space-y-8">
                {category.skills.map((skill, idx) => (
                  <div key={skill.name} className="group/skill">
                    <div className="flex items-center gap-3">
                      {skill.slug && (
                        <img 
                          src={`https://cdn.simpleicons.org/${skill.slug}/${skill.color}`} 
                          alt={skill.name}
                          className="w-5 h-5 group-hover/skill:rotate-12 transition-transform"
                        />
                      )}
                      <span className="text-sm font-black uppercase tracking-widest">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
