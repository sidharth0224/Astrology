"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export default function ChatBubble({ message, isUser, timestamp }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={cn("flex", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed",
          isUser
            ? "gradient-purple text-white rounded-br-md"
            : "glass neon-border text-foreground rounded-bl-md"
        )}
      >
        <p>{message}</p>
        {timestamp && (
          <p
            className={cn(
              "text-[10px] mt-1",
              isUser ? "text-white/60" : "text-muted-foreground"
            )}
          >
            {timestamp}
          </p>
        )}
      </div>
    </motion.div>
  );
}
