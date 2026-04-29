"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { bentoVariant } from "@/lib/motion";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoCard = ({ children, className, delay = 0 }: BentoCardProps) => {
  return (
    <motion.div
      variants={bentoVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={cn(
        "pro-card p-8 flex flex-col justify-between overflow-hidden hover:overflow-y-auto scrollbar-hide",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default BentoCard;
