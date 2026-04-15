"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Clock, Calendar, Sparkles, Loader2 } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import GlowInput from "@/components/ui/glow-input";
import NeonButton from "@/components/ui/neon-button";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const mockResult = {
  sun: "Leo ♌",
  moon: "Cancer ♋",
  ascendant: "Virgo ♍",
  mercury: "Leo ♌",
  venus: "Gemini ♊",
  mars: "Aries ♈",
  jupiter: "Sagittarius ♐",
  saturn: "Capricorn ♑",
  prediction:
    "Your birth chart reveals a powerful combination of leadership and emotional intelligence. The Sun in Leo gives you natural charisma, while the Moon in Cancer provides deep empathy. Your Virgo ascendant brings analytical precision to everything you do. This is a time of great personal growth — trust the process and embrace the cosmic energies guiding you toward your highest potential.",
};

export default function KundaliPage() {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowResult(true);
    }, 2000);
  };

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="max-w-4xl mx-auto space-y-6"
    >
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
          <Star className="w-7 h-7 text-neon-purple" />
          Kundali <span className="text-gradient">Generator</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Enter your birth details to generate a detailed Kundali with AI-powered
          insights
        </p>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <GlassCard glow>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <GlowInput
                  label="Full Name"
                  type="text"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="relative">
                <GlowInput
                  label="Date of Birth"
                  type="date"
                />
                <Calendar className="absolute right-3 top-[38px] w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
              <div className="relative">
                <GlowInput
                  label="Time of Birth"
                  type="time"
                />
                <Clock className="absolute right-3 top-[38px] w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
              <div className="relative">
                <GlowInput
                  label="Place of Birth"
                  type="text"
                  placeholder="e.g., Mumbai, India"
                />
                <MapPin className="absolute right-3 top-[38px] w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <NeonButton type="submit" className="w-full sm:w-auto" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 inline-block mr-2 animate-spin" />
                  Generating your Kundali...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 inline-block mr-2" />
                  Generate Kundali
                </>
              )}
            </NeonButton>
          </form>
        </GlassCard>
      </motion.div>

      {/* Loading Animation */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-neon-purple/20 animate-ping" />
            <div className="absolute inset-2 rounded-full border-2 border-neon-purple/40 animate-pulse" />
            <div className="absolute inset-4 rounded-full gradient-purple flex items-center justify-center">
              <Star className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          <p className="text-muted-foreground animate-pulse">
            Analyzing planetary positions...
          </p>
        </motion.div>
      )}

      {/* Result */}
      {showResult && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="space-y-6"
        >
          {/* Planetary Positions */}
          <GlassCard>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-neon-purple" />
              Planetary Positions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(mockResult)
                .filter(([key]) => key !== "prediction")
                .map(([planet, sign]) => (
                  <motion.div
                    key={planet}
                    whileHover={{ scale: 1.05 }}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <p className="text-xs text-muted-foreground capitalize mb-1">
                      {planet}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {sign as string}
                    </p>
                  </motion.div>
                ))}
            </div>
          </GlassCard>

          {/* AI Prediction */}
          <GlassCard glow>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              AI-Powered Reading
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mockResult.prediction}
            </p>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  );
}
