"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  children: React.ReactNode;
}

export default function NeonButton({
  variant = "primary",
  size = "md",
  glow = true,
  children,
  className,
  ...props
}: NeonButtonProps) {
  const variants = {
    primary: "gradient-purple text-white hover:opacity-90",
    secondary: "glass border border-neon-purple/40 text-white hover:bg-neon-purple/10",
    ghost: "bg-transparent text-neon-purple hover:bg-neon-purple/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "rounded-xl font-medium transition-all duration-300 cursor-pointer",
        "focus:outline-none focus:ring-2 focus:ring-neon-purple/50",
        glow && variant === "primary" && "neon-glow hover:neon-glow-strong",
        variants[variant],
        sizes[size],
        className
      )}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
