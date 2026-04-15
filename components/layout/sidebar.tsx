"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Settings,
  Star,
  Shield,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/kundali", icon: Star, label: "Kundali" },
  { href: "/chat", icon: MessageSquare, label: "AI Chat" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/admin", icon: Shield, label: "Admin" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden lg:flex flex-col w-64 min-h-screen glass-strong border-r border-white/5"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 p-6 border-b border-white/5">
        <Sparkles className="w-7 h-7 text-neon-purple" />
        <span className="text-xl font-bold text-gradient">CosmicAI</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
                isActive
                  ? "gradient-purple text-white neon-glow"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/5">
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center text-white font-bold text-sm">
            SA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              Star Seeker
            </p>
            <p className="text-xs text-muted-foreground truncate">
              star@cosmic.ai
            </p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
        </div>
      </div>
    </motion.aside>
  );
}
