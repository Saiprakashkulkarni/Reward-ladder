import React from 'react';
import { motion } from 'motion/react';
import { Check, Lock, Zap } from 'lucide-react';
import { MilestoneStatus } from '../types';

interface ProgressConnectorProps {
  status: MilestoneStatus;
  progressPercent: number; // 0 to 100% of segment filled
  isNextTarget?: boolean;
  levelCode?: string;
  isBossNode?: boolean;
}

export const ProgressConnector: React.FC<ProgressConnectorProps> = ({
  status,
  progressPercent,
  isNextTarget,
  isBossNode,
}) => {
  const isCompleted = status === 'completed';
  const isActive = status === 'unlocked' || isNextTarget;

  return (
    <div className="relative flex flex-col items-center justify-center my-2 h-20 sm:h-24 w-full">
      {/* Vertical Connecting Wire Track */}
      <div className="relative w-1.5 h-full bg-slate-800/80 rounded-full overflow-hidden shadow-inner">
        {/* Fill Line */}
        <motion.div
          initial={{ height: '0%' }}
          animate={{ height: `${progressPercent}%` }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className={`absolute top-0 left-0 w-full rounded-full ${
            isBossNode
              ? 'bg-gradient-to-b from-amber-400 via-orange-500 to-yellow-300 shadow-[0_0_15px_rgba(245,158,11,0.8)]'
              : isCompleted
              ? 'bg-gradient-to-b from-emerald-400 to-green-500 shadow-[0_0_12px_rgba(34,197,94,0.7)]'
              : 'bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_12px_rgba(168,85,247,0.7)]'
          }`}
        />

        {/* Traveling Particle Light Beam */}
        {progressPercent > 0 && progressPercent < 100 && (
          <motion.div
            animate={{ y: ['0%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 right-0 h-4 bg-white/90 rounded-full shadow-[0_0_10px_#ffffff]"
          />
        )}
      </div>

      {/* Central Connector Node Badge */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <motion.div
          whileHover={{ scale: 1.15 }}
          className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 ${
            isBossNode && isActive
              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 border-yellow-200 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.9)] animate-pulse'
              : isCompleted
              ? 'bg-emerald-950 border-emerald-400 text-emerald-400 shadow-[0_0_12px_rgba(34,197,94,0.5)]'
              : isActive
              ? 'bg-indigo-950 border-indigo-400 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.6)]'
              : 'bg-slate-900/90 border-slate-700/80 text-slate-600'
          }`}
        >
          {isCompleted ? (
            <Check className="w-4 h-4 stroke-[3]" />
          ) : isBossNode && isActive ? (
            <Zap className="w-4 h-4 fill-slate-950 text-slate-950 animate-bounce" />
          ) : isActive ? (
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping" />
          ) : (
            <Lock className="w-3.5 h-3.5 opacity-60" />
          )}

          {/* Active Ring Aura */}
          {isActive && (
            <span className="absolute -inset-1.5 rounded-full border border-indigo-500/40 animate-spin-slow pointer-events-none" />
          )}
        </motion.div>
      </div>
    </div>
  );
};
