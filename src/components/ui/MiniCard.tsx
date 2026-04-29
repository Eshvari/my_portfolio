"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, ExternalLink, GitBranch } from "lucide-react";
import { personalDetails } from "@/data/data";

const MiniCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-6 right-6 z-50 hidden lg:block"
    >
      <div className="glass p-4 rounded-2xl border border-white/20 shadow-2xl flex flex-col gap-3 min-w-[200px]">
        <div>
          <h3 className="font-bold text-sm">{personalDetails.name}</h3>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">{personalDetails.role}</p>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-[10px]">
            <MapPin className="w-3 h-3 text-blue-500" />
            <span>{personalDetails.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px]">
            <Mail className="w-3 h-3 text-blue-500" />
            <span>{personalDetails.email}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3.5 h-3.5 hover:text-blue-500 transition-colors" />
          </a>
          <a href={personalDetails.github} target="_blank" rel="noopener noreferrer">
            <GitBranch className="w-3.5 h-3.5 hover:text-blue-500 transition-colors" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default MiniCard;
