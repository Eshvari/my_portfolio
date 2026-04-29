"use client";

import React from "react";
import Image from "next/image";
import { certifications } from "@/data/data";
import { motion } from "framer-motion";
import { Award, ShieldCheck, ArrowRight } from "lucide-react";

const Certifications = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-slate-50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">CERTIFICATIONS</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-4 rounded-[2rem] hover:border-lavender/30 transition-all flex flex-col group"
            >
              <div className="relative w-full aspect-[4/3] rounded-xl bg-lavender/10 mb-4 overflow-hidden">
                {cert.image ? (
                  <Image
                    src={cert.image}
                    alt={cert.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-lavender">
                    <ShieldCheck className="w-12 h-12" />
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black mb-1 tracking-tight group-hover:text-pink transition-colors line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
                    {cert.issuer}
                  </p>
                </div>
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[10px] font-black text-blue-accent uppercase tracking-[0.2em] hover:text-lavender transition-colors mt-auto"
                >
                  Verify <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
