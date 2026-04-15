"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, Loader2 } from "lucide-react";
import ChatBubble from "@/components/ui/chat-bubble";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

const mockResponses = [
  "Based on your Leo Sun and Cancer Moon, this week brings powerful energy for career transformation. Jupiter's transit through your 10th house suggests an important professional opportunity is on the horizon. Stay open to unexpected meetings — they could change your trajectory! 🌟",
  "Your Venus in Gemini creates a fascinating dynamic in your love life. You crave variety and intellectual stimulation in relationships. This month, Mercury's direct motion in your 7th house suggests clarity in communication with your partner. Express your feelings openly. 💫",
  "The current Saturn retrograde in your 6th house is asking you to reassess your daily routines and health habits. This is an excellent time to start a meditation practice or yoga routine. Your body is responding to cosmic energies — listen to what it tells you. ✨",
  "Looking at your natal chart, Mars in Aries in your 8th house gives you incredible resilience and transformation ability. Major financial shifts are indicated between April and June. Trust your instincts with investments, but do thorough research first. 🔮",
  "Your Virgo ascendant brings analytical precision to everything you do. Combined with your Leo Sun, you have a unique blend of creativity and perfectionism. The upcoming Full Moon in your sign will illuminate hidden talents. Embrace what makes you unique! 🌙",
];

const suggestions = [
  "🔮 What does my birth chart say about my career?",
  "💫 Is this a good time for love?",
  "✨ What should I focus on this month?",
  "🌙 Tell me about my Moon sign",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Namaste! 🙏 I'm your AI Astrologer. I have deep knowledge of Vedic and Western astrology. Ask me anything about your horoscope, planetary transits, love, career, or spiritual growth. I'm here to guide you through the cosmic energies!",
      isUser: false,
      timestamp: "Now",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response =
        mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const aiMsg: Message = {
        id: Date.now() + 1,
        text: response,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 pb-4 border-b border-white/5 shrink-0"
      >
        <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center neon-glow">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-foreground">
            AI Astrologer
          </h1>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Online — Ready to guide you
          </p>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 scrollbar-thin">
        <AnimatePresence>
          {messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              message={msg.text}
              isUser={msg.isUser}
              timestamp={msg.timestamp}
            />
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            <div className="glass neon-border rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-2 pb-4 shrink-0"
        >
          {suggestions.map((s) => (
            <motion.button
              key={s}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => sendMessage(s)}
              className="glass neon-border rounded-xl px-3 py-2 text-xs text-foreground hover:bg-white/5 transition-all cursor-pointer"
            >
              {s}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Input */}
      <div className="shrink-0 pt-4 border-t border-white/5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-3"
        >
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your stars..."
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all backdrop-blur-sm"
              disabled={isTyping}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!input.trim() || isTyping}
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center transition-all cursor-pointer",
              input.trim()
                ? "gradient-purple neon-glow text-white"
                : "glass text-muted-foreground"
            )}
          >
            {isTyping ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
