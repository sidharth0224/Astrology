"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Users,
  FileText,
  MessageSquare,
  TrendingUp,
  Activity,
  BarChart3,
  Clock,
} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const stats = [
  { icon: Users, label: "Total Users", value: "2,847", change: "+12%", color: "text-blue-400" },
  { icon: FileText, label: "Reports Generated", value: "8,234", change: "+24%", color: "text-purple-400" },
  { icon: MessageSquare, label: "Chat Sessions", value: "15,691", change: "+18%", color: "text-cyan-400" },
  { icon: TrendingUp, label: "Revenue", value: "₹4.2L", change: "+31%", color: "text-green-400" },
];

const recentUsers = [
  { name: "Priya Sharma", email: "priya@example.com", joined: "2 hours ago", plan: "Premium" },
  { name: "Arjun Mehta", email: "arjun@example.com", joined: "5 hours ago", plan: "Free" },
  { name: "Sneha Patel", email: "sneha@example.com", joined: "1 day ago", plan: "Premium" },
  { name: "Raj Kumar", email: "raj@example.com", joined: "2 days ago", plan: "Free" },
  { name: "Anita Desai", email: "anita@example.com", joined: "3 days ago", plan: "Premium" },
];

const activityLog = [
  { action: "Kundali generated", user: "Priya S.", time: "10 min ago", type: "report" },
  { action: "New signup", user: "Arjun M.", time: "1 hour ago", type: "auth" },
  { action: "Chat session started", user: "Sneha P.", time: "2 hours ago", type: "chat" },
  { action: "Payment received ₹999", user: "Raj K.", time: "4 hours ago", type: "payment" },
  { action: "Report downloaded", user: "Anita D.", time: "6 hours ago", type: "report" },
];

export default function AdminPage() {
  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
          <Shield className="w-7 h-7 text-neon-purple" />
          Admin <span className="text-gradient">Panel</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Platform overview and user management
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={stagger}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeInUp}>
            <GlassCard className="p-4">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs text-green-400 font-medium">
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-neon-purple" />
                Usage Analytics
              </h2>
              <select className="glass px-3 py-1.5 rounded-lg text-xs text-foreground bg-transparent border border-white/10 focus:outline-none cursor-pointer">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            {/* Mock Chart */}
            <div className="flex items-end gap-2 h-48">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, type: "spring" }}
                  className="flex-1 rounded-t-lg gradient-purple opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-[10px] text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {h * 10} users
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Activity Log */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="h-full">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-neon-cyan" />
              Recent Activity
            </h2>
            <div className="space-y-3">
              {activityLog.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-purple mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{item.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.user} · {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Users Table */}
      <motion.div variants={fadeInUp}>
        <GlassCard>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-neon-blue" />
            Recent Users
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-muted-foreground border-b border-white/5">
                  <th className="pb-3 pr-4">User</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Joined</th>
                  <th className="pb-3">Plan</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-purple flex items-center justify-center text-white text-xs font-bold">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-sm text-muted-foreground">
                      {user.email}
                    </td>
                    <td className="py-3 pr-4 text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {user.joined}
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          user.plan === "Premium"
                            ? "bg-neon-purple/10 text-neon-purple border border-neon-purple/20"
                            : "bg-white/5 text-muted-foreground border border-white/10"
                        }`}
                      >
                        {user.plan}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
