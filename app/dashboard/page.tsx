"use client";

import { motion } from "framer-motion";
import {
  Sun,
  Star,
  Heart,
  TrendingUp,
  Calendar,
  Sparkles,
  ArrowRight,
  MessageSquare,
  FileText,
  Zap,
} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import NeonButton from "@/components/ui/neon-button";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const zodiacSign = {
  name: "Leo",
  symbol: "♌",
  element: "Fire",
  ruling: "Sun",
  date: "Jul 23 — Aug 22",
};

const dailyHoroscope = {
  sign: "Leo",
  date: "April 15, 2026",
  text: "Today the stars align beautifully for you, Leo. Jupiter's influence brings unexpected opportunities in your career. Trust your intuition when making important decisions. Your charisma is at its peak — use it to strengthen relationships and forge new connections.",
  lucky: { number: 7, color: "Gold", time: "2:00 PM" },
};

const quickActions = [
  {
    icon: Star,
    label: "Generate Kundali",
    href: "/kundali",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    icon: MessageSquare,
    label: "AI Chat",
    href: "/chat",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: FileText,
    label: "View Reports",
    href: "/reports",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Heart,
    label: "Compatibility",
    href: "#",
    gradient: "from-red-500 to-orange-500",
  },
];

const recentReports = [
  {
    type: "Kundali",
    date: "Apr 14, 2026",
    preview: "Detailed birth chart analysis with 12 house predictions...",
  },
  {
    type: "Daily",
    date: "Apr 14, 2026",
    preview: "Venus transit brings harmony to your relationships...",
  },
  {
    type: "Compatibility",
    date: "Apr 12, 2026",
    preview: "Strong emotional and intellectual compatibility detected...",
  },
];

export default function DashboardPage() {
  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={fadeInUp} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Welcome back, <span className="text-gradient">Star Seeker</span> ✨
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s your cosmic overview for today
          </p>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { icon: Sun, label: "Zodiac", value: `${zodiacSign.symbol} ${zodiacSign.name}`, color: "text-amber-400" },
          { icon: TrendingUp, label: "Luck Score", value: "87%", color: "text-green-400" },
          { icon: Calendar, label: "Reports", value: "12", color: "text-blue-400" },
          { icon: Zap, label: "AI Chats", value: "34", color: "text-purple-400" },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Horoscope */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <GlassCard glow className="h-full">
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-semibold text-foreground">
                Daily Horoscope
              </h2>
              <span className="ml-auto text-xs text-muted-foreground">
                {dailyHoroscope.date}
              </span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{zodiacSign.symbol}</span>
              <div>
                <p className="font-semibold text-foreground">
                  {dailyHoroscope.sign}
                </p>
                <p className="text-xs text-muted-foreground">
                  {zodiacSign.element} Sign · Ruled by {zodiacSign.ruling}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {dailyHoroscope.text}
            </p>
            <div className="flex gap-4 text-xs">
              <span className="glass px-3 py-1.5 rounded-lg">
                🔢 Lucky #{dailyHoroscope.lucky.number}
              </span>
              <span className="glass px-3 py-1.5 rounded-lg">
                🎨 {dailyHoroscope.lucky.color}
              </span>
              <span className="glass px-3 py-1.5 rounded-lg">
                ⏰ {dailyHoroscope.lucky.time}
              </span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="h-full">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Link key={action.label} href={action.href}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass rounded-xl p-4 text-center cursor-pointer hover:bg-white/5 transition-all group"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.gradient} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}
                    >
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs font-medium text-foreground">
                      {action.label}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Recent Reports */}
      <motion.div variants={fadeInUp}>
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-neon-blue" />
              Recent Reports
            </h2>
            <Link href="/reports">
              <NeonButton variant="ghost" size="sm">
                View all
                <ArrowRight className="w-4 h-4 inline ml-1" />
              </NeonButton>
            </Link>
          </div>
          <div className="space-y-3">
            {recentReports.map((report, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                className="glass rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all"
              >
                <div className="w-10 h-10 rounded-lg gradient-purple flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {report.type.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {report.type} Report
                    </p>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                      {report.type}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-1">
                    {report.preview}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
                  {report.date}
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
