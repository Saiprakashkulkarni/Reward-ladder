import React from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { RewardLadder } from './components/RewardLadder';
import { Flame, ShieldCheck, ArrowUpRight, Sparkles, Trophy } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen text-white bg-[#050816] selection:bg-indigo-500 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Animated Aurora & Cursor Spotlight Background */}
      <AnimatedBackground />

      {/* EYFI CHALLENGE HEADER NAVBAR */}
      <header className="relative z-20 w-full border-b border-white/10 bg-slate-950/60 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-400 text-slate-950 font-black shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-wider text-white">
                  EYFI<span className="text-indigo-400">.CHALLENGE</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  SEASON 01
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                Official Campus Ambassador Progression System
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-300">
            <a href="#reward-ladder" className="text-white flex items-center gap-1.5 hover:text-indigo-400 transition-colors">
              <Trophy className="w-4 h-4 text-amber-400" />
              REWARD LADDER
            </a>
            <a href="#about" className="hover:text-white transition-colors">PERKS & GRANTS</a>
            <a href="#leaderboard" className="hover:text-white transition-colors">CAMPUS LEADERBOARD</a>
            <a href="#faq" className="hover:text-white transition-colors">RULES</a>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <a
              href="https://ambassador.eyfichallenge.com/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              JOIN AS AMBASSADOR
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10">
        <RewardLadder />
      </main>

      {/* FOOTER */}
      <footer className="relative z-20 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl py-10 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>EYFI Challenge Official Ambassador Program • Designed for College Leaders </span>
          </div>
          <p className="text-xs text-slate-500">
            All milestones, event grants, merch drops, and founding opportunities are subject to verified student registration guidelines.
          </p>
        </div>
      </footer>
    </div>
  );
}

