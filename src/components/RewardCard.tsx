import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Users,
  PackageCheck,
  Award,
  Shirt,
  Trophy,
  Coins,
  Sparkles,
  Compass,
  Landmark,
  Briefcase,
  Flame,
  Crown,
  CheckCircle2,
  Lock,
  ChevronRight,
  Zap,
  Star,
  Gift,
  Info
} from 'lucide-react';
import { Milestone, MilestoneStatus } from '../types';
import { soundFX } from '../utils/audio';

interface RewardCardProps {
  milestone: Milestone;
  status: MilestoneStatus;
  currentRegistrations: number;
  onSelectMilestone?: (milestone: Milestone) => void;
  onTrigger50Celebration?: () => void;
}

// Map string icon names to Lucide icon components dynamically
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Users': return Users;
    case 'PackageCheck': return PackageCheck;
    case 'Award': return Award;
    case 'Shirt': return Shirt;
    case 'Trophy': return Trophy;
    case 'Coins': return Coins;
    case 'Sparkles': return Sparkles;
    case 'Compass': return Compass;
    case 'Landmark': return Landmark;
    case 'Briefcase': return Briefcase;
    case 'Flame': return Flame;
    case 'Crown': return Crown;
    default: return Gift;
  }
};

export const RewardCard: React.FC<RewardCardProps> = ({
  milestone,
  status,
  currentRegistrations,
  onSelectMilestone,
  onTrigger50Celebration,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const isCompleted = status === 'completed';
  const isUnlocked = status === 'unlocked';
  const isLocked = status === 'locked';
  const isBossTier = milestone.bossTier;

  // Calculate percentage toward this milestone from previous threshold
  const req = milestone.registrationsRequired;
  const isZeroLvl = req === 0;
  const progressPercent = isZeroLvl
    ? 100
    : Math.min(100, Math.max(0, Math.round((currentRegistrations / req) * 100)));

  // Mouse tilt handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max 8 deg
    const rotateY = ((x - centerX) / centerX) * 8;

    setTilt({ x: rotateX, y: rotateY });
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    soundFX.playHover();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleCardClick = () => {
    soundFX.playClick();
    if (onSelectMilestone) {
      onSelectMilestone(milestone);
    }
    if (isBossTier && (isUnlocked || isCompleted) && onTrigger50Celebration) {
      onTrigger50Celebration();
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{
        transformStyle: 'preserve-3d',
        transform: !prefersReducedMotion && isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      }}
      className={`relative w-full max-w-2xl mx-auto rounded-[24px] cursor-pointer transition-shadow duration-300 overflow-hidden ${
        isBossTier && (isUnlocked || isCompleted)
          ? 'glass-card-gold ring-2 ring-amber-400/60 shadow-[0_0_50px_rgba(245,158,11,0.3)]'
          : isCompleted
          ? 'glass-card-completed ring-1 ring-emerald-500/40 shadow-[0_0_30px_rgba(34,197,94,0.15)]'
          : isUnlocked
          ? 'glass-card-active ring-1 ring-indigo-500/50 shadow-[0_0_35px_rgba(99,102,241,0.25)]'
          : 'glass-card opacity-70 hover:opacity-90 grayscale-[30%]'
      }`}
    >
      {/* Spotlight Effect following mouse */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.15), transparent 70%)`,
          }}
        />
      )}

      {/* Rotating Halo / Light Rays for Boss 50 Milestone */}
      {isBossTier && (isUnlocked || isCompleted) && (
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-amber-400/20 via-orange-500/20 to-yellow-300/10 blur-2xl animate-spin-slow pointer-events-none" />
      )}

      {/* Header Banner / Milestone Badge Row */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {/* Level Code & Regs Count */}
          <div className="flex items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase ${
                isBossTier
                  ? 'bg-amber-400 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(245,158,11,0.6)]'
                  : isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : isUnlocked
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {milestone.levelCode}
            </span>

            <span className="text-xs font-semibold text-slate-400 tracking-wide flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              {milestone.registrationsLabel}
            </span>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            {isBossTier && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center gap-1 animate-pulse">
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                LEGENDARY
              </span>
            )}

            {isCompleted ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-400/30 flex items-center gap-1.5 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                COMPLETED
              </span>
            ) : isUnlocked ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.3)] animate-pulse">
                <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                UNLOCKED
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-slate-500 border border-slate-800 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 opacity-70" />
                LOCKED
              </span>
            )}
          </div>
        </div>

        {/* Big Reward Title & Subtitle */}
        <div className="mb-6">
          <h3
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 ${
              isBossTier && (isUnlocked || isCompleted)
                ? 'bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 bg-clip-text text-transparent drop-shadow-sm'
                : 'text-white'
            }`}
          >
            {milestone.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed">
            {milestone.subtitle}
          </p>
        </div>

        {/* Reward Items List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {milestone.rewards.map((item) => {
            const IconComp = getIconComponent(item.iconName);
            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-2xl flex items-start gap-3 transition-all duration-200 ${
                  item.highlight && (isUnlocked || isCompleted)
                    ? 'bg-gradient-to-r from-indigo-500/15 to-purple-500/15 border border-indigo-500/30 shadow-sm'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    isBossTier && (isUnlocked || isCompleted)
                      ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.6)]'
                      : isCompleted
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isUnlocked
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  <IconComp className="w-5 h-5 stroke-[2.2]" />
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-100 truncate flex items-center gap-1.5">
                    {item.title}
                    {item.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block shrink-0" />
                    )}
                  </h4>
                  <p className="text-xs text-slate-400 leading-snug line-clamp-2 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Bar & Unlock Indicator */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-400 flex items-center gap-1">
              {isCompleted ? (
                <span className="text-emerald-400 font-bold">Progress 100% Complete</span>
              ) : (
                <span>Requirement: <strong className="text-slate-200">{milestone.unlockRequirementText}</strong></span>
              )}
            </span>
            <span
              className={
                isCompleted
                  ? 'text-emerald-400 font-bold'
                  : isUnlocked
                  ? 'text-indigo-400 font-bold'
                  : 'text-slate-500'
              }
            >
              {currentRegistrations} / {milestone.registrationsRequired} Regs ({progressPercent}%)
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className={`h-full rounded-full transition-all duration-300 ${
                isBossTier
                  ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-300 shadow-[0_0_12px_rgba(245,158,11,0.8)]'
                  : isCompleted
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]'
                  : isUnlocked
                  ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]'
                  : 'bg-slate-700'
              }`}
            />
          </div>
        </div>

        {/* Bottom CTA / Action Bar */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Info className="w-3.5 h-3.5 text-slate-500" />
            <span>Click card to inspect full perk details</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              isBossTier && (isUnlocked || isCompleted)
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.5)] font-extrabold'
                : isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40'
                : isUnlocked
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-slate-200'
            }`}
          >
            {isBossTier && (isUnlocked || isCompleted) ? (
              <>
                <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                EXPLODE CELEBRATION
              </>
            ) : isCompleted ? (
              <>
                VIEW UNLOCKED PERKS
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            ) : isUnlocked ? (
              <>
                ACTIVE MILESTONE
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                VIEW LOCK REQUIREMENTS
                <Lock className="w-3 h-3" />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
