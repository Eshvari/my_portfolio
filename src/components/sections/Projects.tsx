"use client";

import React from "react";
import { projects } from "@/data/data";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GitBranch, ExternalLink, ArrowUpRight, Database } from "lucide-react";
import Image from "next/image";

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative glass p-8 rounded-[2.5rem] group cursor-pointer"
    >
      <div style={{ transform: "translateZ(50px)" }} className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-8">
          <div className="p-3 rounded-2xl bg-lavender/10 text-lavender">
            <Database className="w-6 h-6" />
          </div>
          <div className="flex gap-4">
            {project.links?.github && (
              <a href={project.links.github} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                <GitBranch className="w-5 h-5 text-slate-400 hover:text-foreground" />
              </a>
            )}
            <a href="#" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
              <ExternalLink className="w-5 h-5 text-slate-400 hover:text-foreground" />
            </a>
          </div>
        </div>

        <h3 className="text-2xl font-black mb-4 tracking-tighter group-hover:text-lavender transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-500 font-medium leading-relaxed mb-8 text-sm line-clamp-3">
          {project.description}
        </p>

        {project.bullets && (
          <div className="space-y-3 mb-8 flex-1">
            {project.bullets.map((bullet: string, i: number) => (
              <div key={i} className="flex items-start gap-3 text-xs text-slate-400 font-medium">
                <div className="w-1 h-1 rounded-full bg-pink mt-1.5 shrink-0" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex flex-wrap gap-2">
          {project.tech.map((t: string) => (
            <span key={t} className="text-[10px] px-3 py-1 rounded-full bg-slate-50 dark:bg-white/5 text-slate-500 font-black uppercase tracking-widest border border-slate-100 dark:border-white/10">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-12 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">PROJECTS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
