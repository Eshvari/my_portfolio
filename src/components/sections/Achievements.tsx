"use client";

import React from "react";
import { achievements } from "@/data/data";
import BentoCard from "../bento/BentoCard";
import { Trophy } from "lucide-react";
import Image from "next/image";

const Achievements = () => {
  return (
    <BentoCard className="md:col-span-2 md:row-span-1" delay={0.3}>
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="w-5 h-5 text-yellow-500" />
        <h2 className="font-bold text-lg">Achievements</h2>
      </div>
      
      <div className="flex overflow-x-auto gap-8 pb-4 snap-x snap-mandatory hide-scrollbar">
        {achievements.map((item, i) => (
          <div key={i} className="group/achieve min-w-[280px] sm:min-w-[320px] snap-center flex-shrink-0">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-4 bg-slate-50 dark:bg-slate-900">
              <Image 
                src={item.image ?? "/achievements/achievement-1.jpeg"}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, 320px"
                loading={i === 0 ? "eager" : "lazy"}
                className="object-cover group-hover/achieve:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-sm font-bold mb-1 leading-tight">{item.title}</h3>
            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-wider mb-2">{item.metric}</p>
            {item.description && (
              <p className="text-xs text-slate-500 line-clamp-3">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    </BentoCard>
  );
};

export default Achievements;
