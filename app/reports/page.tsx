"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Calendar,
  Star,
  Heart,
  Sun,
  Eye,
  Download,
  Filter,
} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import NeonButton from "@/components/ui/neon-button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const filters = ["All", "Kundali", "Daily", "Compatibility"];

const reports = [
  {
    id: 1,
    type: "Kundali",
    title: "Complete Birth Chart Analysis",
    date: "Apr 14, 2026",
    preview:
      "Your Sun in Leo combined with Moon in Cancer reveals a powerful blend of leadership and emotional depth. The 1st house lord in the 10th house indicates...",
    icon: Star,
    gradient: "from-purple-500 to-indigo-500",
    tag: "Detailed",
  },
  {
    id: 2,
    type: "Daily",
    title: "Daily Horoscope — Leo",
    date: "Apr 15, 2026",
    preview:
      "Mercury's transit brings clarity to your communication today. Expect positive developments in your professional sphere. A chance encounter may lead to...",
    icon: Sun,
    gradient: "from-amber-500 to-orange-500",
    tag: "Today",
  },
  {
    id: 3,
    type: "Compatibility",
    title: "Love Compatibility Report",
    date: "Apr 12, 2026",
    preview:
      "Strong Sun-Moon conjunction between your charts indicates deep emotional understanding. Venus aspects suggest passionate chemistry with harmonious...",
    icon: Heart,
    gradient: "from-pink-500 to-rose-500",
    tag: "Premium",
  },
  {
    id: 4,
    type: "Kundali",
    title: "Career & Finance Forecast",
    date: "Apr 10, 2026",
    preview:
      "Saturn's transit through your 10th house suggests significant professional transformation. Jupiter aspect on the 2nd house indicates financial growth...",
    icon: Star,
    gradient: "from-blue-500 to-cyan-500",
    tag: "Detailed",
  },
  {
    id: 5,
    type: "Daily",
    title: "Daily Horoscope — Leo",
    date: "Apr 13, 2026",
    preview:
      "The Moon enters your 5th house today, enhancing creativity and romance. It's a favorable day for artistic pursuits and expressing your feelings...",
    icon: Sun,
    gradient: "from-amber-500 to-orange-500",
    tag: "Past",
  },
  {
    id: 6,
    type: "Compatibility",
    title: "Friend Compatibility Chart",
    date: "Apr 8, 2026",
    preview:
      "Mercury-Mercury conjunction suggests brilliant intellectual rapport. Your communication styles complement each other naturally, making this a strong...",
    icon: Heart,
    gradient: "from-green-500 to-emerald-500",
    tag: "Standard",
  },
];

export default function ReportsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered =
    activeFilter === "All"
      ? reports
      : reports.filter((r) => r.type === activeFilter);

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
            <FileText className="w-7 h-7 text-neon-purple" />
            Your <span className="text-gradient">Reports</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            View and manage your astrology reports
          </p>
        </div>
        <div className="text-sm text-muted-foreground glass px-4 py-2 rounded-xl">
          📊 {reports.length} reports generated
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeInUp} className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer",
              activeFilter === f
                ? "gradient-purple text-white neon-glow"
                : "glass text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            {f}
          </button>
        ))}
      </motion.div>

      {/* Reports List */}
      <motion.div variants={stagger} className="space-y-4">
        {filtered.map((report) => (
          <motion.div key={report.id} variants={fadeInUp}>
            <GlassCard className="group cursor-pointer">
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-r ${report.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                >
                  <report.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-semibold text-foreground">
                      {report.title}
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                      {report.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {report.date}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-neon-purple">{report.type}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {expandedId === report.id
                      ? report.preview
                      : report.preview.substring(0, 100) + "..."}
                  </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <NeonButton
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      setExpandedId(expandedId === report.id ? null : report.id)
                    }
                  >
                    <Eye className="w-4 h-4 inline mr-1" />
                    {expandedId === report.id ? "Less" : "View"}
                  </NeonButton>
                  <NeonButton variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </NeonButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">No reports found for this filter</p>
        </motion.div>
      )}
    </motion.div>
  );
}
