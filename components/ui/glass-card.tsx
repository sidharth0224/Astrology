"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  glow?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ glow = false, children, className }: GlassCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "glass rounded-2xl p-6",
        glow && "neon-border animate-pulse-glow",
        "hover:border-neon-purple/30 transition-all duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
