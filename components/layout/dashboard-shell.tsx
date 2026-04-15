"use client";

import Sidebar from "@/components/layout/sidebar";
import { Menu, X, Bell, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Star,
  MessageSquare,
  FileText,
  Shield,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mobileLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/kundali", icon: Star, label: "Kundali" },
  { href: "/chat", icon: MessageSquare, label: "Chat" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/admin", icon: Shield, label: "Admin" },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 glass-strong border-r border-white/5 z-10">
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-neon-purple" />
                <span className="text-lg font-bold text-gradient">
                  CosmicAI
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="cursor-pointer"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {mobileLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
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
          </div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <header className="h-16 glass-strong border-b border-white/5 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-foreground cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-purple/30 w-64 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-neon-purple rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full gradient-purple flex items-center justify-center text-white text-xs font-bold cursor-pointer">
              SA
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
