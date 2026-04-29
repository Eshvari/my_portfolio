"use client";

import React from "react";
import { services } from "@/data/data";
import { motion } from "framer-motion";
import { Layout, Database, BarChart, Cpu, ArrowRight } from "lucide-react";
import Magnetic from "../ui/Magnetic";

const iconMap: Record<string, any> = {
  Layout: Layout,
  Database: Database,
  BarChart: BarChart,
  Cpu: Cpu
};

const FreelanceServices = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-lavender/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter">
              Let's Build <br />
              <span className="text-pink">Together</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 font-medium">
              World-class digital solutions tailored for startups and personal brands. 
              I deliver premium quality with a modern, high-value aesthetic.
            </p>
          </div>
          <Magnetic>
            <button className="px-10 py-6 bg-foreground text-background rounded-3xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all">
              Book a Call
            </button>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Layout;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-[3rem] group hover:bg-white dark:hover:bg-black transition-all cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-lavender/10 text-lavender flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tight group-hover:text-pink transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black text-lavender uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FreelanceServices;
