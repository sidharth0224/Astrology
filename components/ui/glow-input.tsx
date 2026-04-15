"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface GlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const GlowInput = forwardRef<HTMLInputElement, GlowInputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm font-medium text-foreground/80">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full px-4 py-3 rounded-xl",
            "bg-white/[0.03] border border-white/10",
            "text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30",
            "transition-all duration-300",
            "backdrop-blur-sm",
            error && "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/30",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

GlowInput.displayName = "GlowInput";
export default GlowInput;
