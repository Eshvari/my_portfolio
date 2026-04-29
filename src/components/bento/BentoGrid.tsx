"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div className={cn("bento-grid max-w-7xl mx-auto w-full", className)}>
      {children}
    </div>
  );
};

export default BentoGrid;
