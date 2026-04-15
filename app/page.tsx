"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  Star,
  MessageSquare,
  Phone,
  ArrowRight,
  Zap,
  Heart,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import StarField from "@/components/ui/star-field";
import GlassCard from "@/components/ui/glass-card";
import NeonButton from "@/components/ui/neon-button";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const features = [
  {
    icon: Brain,
    title: "AI Predictions",
    description:
      "Get hyper-personalized astrology readings powered by advanced AI that analyzes your unique planetary positions.",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    icon: Star,
    title: "Kundali Generator",
    description:
      "Generate detailed birth charts with precise planetary calculations and AI-interpreted insights.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: MessageSquare,
    title: "AI Astrology Chat",
    description:
      "Chat with our AI astrologer anytime. Ask questions about love, career, health, and get instant cosmic guidance.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Phone,
    title: "WhatsApp Integration",
    description:
      "Get astrology readings right on WhatsApp. Simply send your question and receive AI-powered predictions.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Daily Horoscope",
    description:
      "Start each day with personalized cosmic insights tailored to your zodiac sign and birth chart.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Heart,
    title: "Compatibility",
    description:
      "Discover your cosmic compatibility with anyone. AI-powered analysis of planetary alignments for relationships.",
    gradient: "from-red-500 to-pink-500",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Astrology Enthusiast",
    review:
      "CosmicAI has completely changed how I approach astrology. The AI predictions are incredibly accurate and detailed!",
    avatar: "PS",
  },
  {
    name: "Arjun Mehta",
    role: "Spiritual Seeker",
    review:
      "The Kundali generator is phenomenal. I've never seen such detailed birth chart analysis with AI-powered interpretations.",
    avatar: "AM",
  },
  {
    name: "Sneha Patel",
    role: "Daily User",
    review:
      "I love the daily horoscope feature. It's like having a personal astrologer in my pocket. The chat feature is brilliant!",
    avatar: "SP",
  },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarField />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        {/* Ambient glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-neon-blue/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-neon-pink/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-sm text-neon-purple">
              <Sparkles className="w-4 h-4" />
              AI-Powered Cosmic Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="text-foreground">Unlock Your</span>{" "}
            <span className="text-gradient neon-text">Destiny</span>
            <br />
            <span className="text-foreground">with AI-Powered</span>{" "}
            <span className="text-gradient neon-text">Astrology</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Experience the future of astrology. Get personalized Kundali
            readings, AI-powered predictions, and cosmic guidance — all in one
            beautiful platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <NeonButton size="lg" className="group">
                Get Your Reading
                <ArrowRight className="w-5 h-5 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
              </NeonButton>
            </Link>
            <Link href="/chat">
              <NeonButton variant="secondary" size="lg">
                <MessageSquare className="w-5 h-5 inline-block mr-2" />
                Try AI Chat Free
              </NeonButton>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "50K+", label: "Readings" },
              { value: "99%", label: "Accuracy" },
              { value: "24/7", label: "AI Support" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-gradient">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-neon-purple uppercase tracking-wider">
              Features
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-foreground">
              Cosmic Intelligence at Your{" "}
              <span className="text-gradient">Fingertips</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Powered by advanced AI and ancient Vedic wisdom, CosmicAI brings
              you the most comprehensive astrology platform ever created.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp}>
                <GlassCard className="h-full group cursor-pointer">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-neon-purple uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-foreground">
              Loved by <span className="text-gradient">Star Seekers</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeInUp}>
                <GlassCard className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center text-white font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    &ldquo;{t.review}&rdquo;
                  </p>
                  <div className="flex gap-1 mt-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-neon-purple text-neon-purple"
                      />
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <GlassCard glow className="text-center py-16 px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Sparkles className="w-12 h-12 text-neon-purple mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Ready to Discover Your{" "}
                <span className="text-gradient">Cosmic Path</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of seekers who have unlocked their destiny with
                AI-powered astrology.
              </p>
              <Link href="/signup">
                <NeonButton size="lg">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 inline-block ml-2" />
                </NeonButton>
              </Link>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </main>
  );
}
