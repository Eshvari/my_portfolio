"use client";

import React from "react";
import { experience } from "@/data/data";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

const Experience = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-white dark:bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">EDUCATION & INTERNSHIPS</h2>
        </div>

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[3rem] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                <Briefcase className="w-64 h-64" />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <div>
                  <h3 className="text-3xl font-black mb-2 tracking-tight text-lavender">{exp.role}</h3>
                  <p className="text-xl font-bold text-foreground">{exp.company}</p>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-black uppercase tracking-widest text-slate-500">
                  <Calendar className="w-4 h-4 text-pink" />
                  {exp.period}
                </div>
              </div>

              <p className="text-lg text-slate-500 mb-10 max-w-4xl font-medium leading-relaxed">
                {exp.description}
              </p>


            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
