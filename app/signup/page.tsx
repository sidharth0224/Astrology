"use client";

import { motion } from "framer-motion";
import { Mail, Eye, EyeOff, Sparkles, User } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import GlowInput from "@/components/ui/glow-input";
import NeonButton from "@/components/ui/neon-button";
import StarField from "@/components/ui/star-field";
import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-8">
      <StarField />

      {/* Ambient glow */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-neon-pink/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-neon-purple/15 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="relative z-10 w-full max-w-md"
      >
        <GlassCard glow className="p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-neon-purple" />
              <span className="text-2xl font-bold text-gradient">CosmicAI</span>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">
              Begin Your Cosmic Journey
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Create an account to unlock your destiny
            </p>
          </div>

          {/* Google Button */}
          <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl glass border border-white/10 hover:bg-white/5 transition-all duration-300 mb-6 cursor-pointer">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm font-medium text-foreground">
              Continue with Google
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-muted-foreground uppercase">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <GlowInput
                label="Full Name"
                type="text"
                placeholder="Your name"
              />
              <User className="absolute right-3 top-[38px] w-4 h-4 text-muted-foreground" />
            </div>

            <div className="relative">
              <GlowInput
                label="Email"
                type="email"
                placeholder="you@example.com"
              />
              <Mail className="absolute right-3 top-[38px] w-4 h-4 text-muted-foreground" />
            </div>

            <div className="relative">
              <GlowInput
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 accent-neon-purple"
              />
              <span className="text-sm text-muted-foreground">
                I agree to the{" "}
                <Link href="#" className="text-neon-purple hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-neon-purple hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <NeonButton type="submit" className="w-full" size="md">
              Create Account
            </NeonButton>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-neon-purple hover:underline font-medium"
            >
              Sign in
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </main>
  );
}
