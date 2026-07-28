import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  Flame,
  X,
  Check,
  ChevronUp,
  Award,
  Layers,
  ArrowRight
} from 'lucide-react';
import { REWARD_MILESTONES } from '../data/milestones';
import { Milestone, MilestoneStatus } from '../types';
import { RewardCard } from './RewardCard';
import { ProgressConnector } from './ProgressConnector';
import { RewardCelebration } from './RewardCelebration';
import { soundFX } from '../utils/audio';

export const RewardLadder: React.FC = () => {
  // State for current registration count (default at 50 to showcase the 50 milestone right away!)
  const [registrations, setRegistrations] = useState<number>(50);
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);
  const [isCelebrationOpen, setIsCelebrationOpen] = useState<boolean>(false);

  // Auto Play / Simulation Mode State
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [filterCategory, setFilterCategory] = useState<'all' | 'unlocked' | 'legendary'>('all');

  // Track previous registration value to trigger sound on milestone unlock
  const [prevRegs, setPrevRegs] = useState<number>(50);

  // Auto-play interval
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulating) {
      timer = setInterval(() => {
        setRegistrations((prev) => {
          if (prev >= 220) {
            setIsSimulating(false);
            return 220;
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isSimulating]);

  // Handle registration threshold audio & celebration triggers
  useEffect(() => {
    if (registrations !== prevRegs) {
      // Check if crossing 50 threshold upwards
      if (prevRegs < 50 && registrations >= 50) {
        setIsCelebrationOpen(true);
      } else {
        // Sound check for other unlocks
        REWARD_MILESTONES.forEach((m) => {
          if (prevRegs < m.registrationsRequired && registrations >= m.registrationsRequired) {
            soundFX.playUnlock();
          }
        });
      }
      setPrevRegs(registrations);
    }
  }, [registrations, prevRegs]);

  // Audio mute toggle handler
  const toggleSound = () => {
    const nextState = !soundMuted;
    setSoundMuted(nextState);
    soundFX.setMuted(nextState);
  };

  // Helper to determine milestone status based on registrations
  const getMilestoneStatus = (m: Milestone): MilestoneStatus => {
    if (registrations >= m.registrationsRequired) {
      // If it's the exact highest reached level or currently selected, treat as unlocked/active
      return 'completed';
    }

    // Check if this is the immediate next locked milestone
    const sorted = [...REWARD_MILESTONES].sort((a, b) => a.registrationsRequired - b.registrationsRequired);
    const nextLocked = sorted.find((item) => registrations < item.registrationsRequired);

    if (nextLocked && nextLocked.id === m.id) {
      return 'unlocked'; // Target active progress milestone
    }

    return 'locked';
  };

  // Filtered Milestones list
  const filteredMilestones = REWARD_MILESTONES.filter((m) => {
    const status = getMilestoneStatus(m);
    if (filterCategory === 'unlocked') return status === 'completed' || status === 'unlocked';
    if (filterCategory === 'legendary') return m.isLegendary;
    return true;
  });

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 z-10">
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
        >
          <Flame className="w-4 h-4 fill-indigo-400 text-indigo-400" />
          EYFI AMBASSADOR BATTLE PASS
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-none"
        >
          Ascend The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-amber-300">Reward Ladder</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-xl text-slate-400 font-normal leading-relaxed"
        >
          Refer fellow students, level up your ambassador tier, and unlock grants, exclusive founder merch, and direct founding team pathways.
        </motion.p>
      </div>

      {/* FLOATING INTERACTIVE CONTROLLER BAR */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-[28px] p-5 sm:p-7 mb-12 border border-indigo-500/30 shadow-[0_0_40px_rgba(5,8,22,0.8)]"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Live Registration Slider & Counter */}
          <div className="w-full lg:w-1/2 space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
              <span className="text-slate-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                SIMULATED REGISTRATIONS:
              </span>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-indigo-300">
                {registrations} <span className="text-xs text-slate-400 font-medium">REGS</span>
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="220"
              value={registrations}
              onChange={(e) => {
                setIsSimulating(false);
                setRegistrations(Number(e.target.value));
              }}
              className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500 border border-white/10"
            />

            {/* Quick Jump Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1">
              {[0, 25, 50, 75, 100, 200].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    setIsSimulating(false);
                    soundFX.playClick();
                    setRegistrations(val);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                    registrations === val
                      ? val === 50
                        ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.8)]'
                        : 'bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)]'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {val === 0 ? 'Scout (0)' : val === 50 ? '⭐ 50 (Boss)' : `${val}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-center lg:justify-end">
            {/* Auto Play Progress Button */}
            <button
              onClick={() => {
                soundFX.playClick();
                if (registrations >= 220) setRegistrations(0);
                setIsSimulating(!isSimulating);
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.4)] active:scale-95"
            >
              {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              {isSimulating ? 'PAUSE AUTO' : 'AUTO PROGRESS SIMULATOR'}
            </button>

            {/* Direct 50 Celebration Trigger Button */}
            <button
              onClick={() => {
                soundFX.playClick();
                setRegistrations(50);
                setIsCelebrationOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-400 text-slate-950 font-black text-xs sm:text-sm transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:brightness-110 active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              TEST 50 REG CELEBRATION
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title={soundMuted ? 'Unmute SFX' : 'Mute SFX'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* FILTER TABS & STATS TICKER BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-950/80 border border-white/10 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              filterCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Milestones ({REWARD_MILESTONES.length})
          </button>
          <button
            onClick={() => setFilterCategory('unlocked')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              filterCategory === 'unlocked'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Unlocked Tiers
          </button>
          <button
            onClick={() => setFilterCategory('legendary')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1 ${
              filterCategory === 'legendary'
                ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                : 'text-amber-400 hover:text-amber-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            Legendary Tiers
          </button>
        </div>

        {/* Global Ecosystem Stats Ticker */}
        <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Active Ambassadors: <strong className="text-white">1,420+</strong></span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <span>Grants Pool: <strong className="text-amber-300">$85,000+</strong></span>
          </div>
        </div>
      </div>

      {/* VERTICAL REWARD LADDER CARDS LIST */}
      <div className="relative flex flex-col items-center">
        {filteredMilestones.map((milestone, idx) => {
          const status = getMilestoneStatus(milestone);

          // Calculate percentage connector wire is filled
          const isCompleted = status === 'completed';
          const isNextTarget = status === 'unlocked';
          const req = milestone.registrationsRequired;
          const nextMilestone = filteredMilestones[idx + 1];

          let connectorFillPercent = 0;
          if (isCompleted) {
            connectorFillPercent = 100;
          } else if (isNextTarget && nextMilestone) {
            const prevReq = milestone.registrationsRequired;
            const nextReq = nextMilestone.registrationsRequired;
            const diff = nextReq - prevReq;
            const currentDiff = registrations - prevReq;
            connectorFillPercent = Math.min(100, Math.max(0, Math.round((currentDiff / diff) * 100)));
          }

          return (
            <React.Fragment key={milestone.id}>
              {/* Milestone Reward Card */}
              <RewardCard
                milestone={milestone}
                status={status}
                currentRegistrations={registrations}
                onSelectMilestone={(m) => setSelectedMilestone(m)}
                onTrigger50Celebration={() => setIsCelebrationOpen(true)}
              />

              {/* Progress Connector Wire between cards */}
              {idx < filteredMilestones.length - 1 && (
                <ProgressConnector
                  status={status}
                  progressPercent={connectorFillPercent}
                  isNextTarget={isNextTarget}
                  levelCode={milestone.levelCode}
                  isBossNode={milestone.bossTier}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 50 REGISTRATION CELEBRATION MODAL OVERLAY */}
      <RewardCelebration
        isOpen={isCelebrationOpen}
        onClose={() => setIsCelebrationOpen(false)}
      />

      {/* DETAIL INSPECT DRAWER / MODAL */}
      <AnimatePresence>
        {selectedMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedMilestone(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl glass-card rounded-[32px] p-6 sm:p-8 border border-white/15 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedMilestone(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  {selectedMilestone.levelCode} PERK BREAKDOWN
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
                  {selectedMilestone.title}
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  {selectedMilestone.subtitle}
                </p>
              </div>

              {/* Perks Checklist */}
              <div className="space-y-3 my-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Included Rewards & Privileges
                </h4>
                <div className="space-y-2">
                  {selectedMilestone.perksDetail.map((perk, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                      <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <span className="text-sm font-medium text-slate-200">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedMilestone(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
