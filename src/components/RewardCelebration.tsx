import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, Package, Sparkles, X, Flame, ShieldCheck, Shirt, Coins } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface RewardCelebrationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RewardCelebration: React.FC<RewardCelebrationProps> = ({
  isOpen,
  onClose,
}) => {
  const [boxOpen, setBoxOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      soundFX.play50Celebration();
      setBoxOpen(false);

      // Trigger multi-stage confetti explosion
      const duration = 3.5 * 1000;
      const animationEnd = Date.now() + duration;

      // 1. Initial Mega Center Blast
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#6366F1', '#A855F7', '#22C55E', '#EC4899', '#FFFFFF'],
      });

      // 2. Stars & Gold Coins burst
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.5 },
          shapes: ['star', 'circle'],
          colors: ['#F59E0B', '#FBBF24', '#FEF08A'],
        });
      }, 400);

      // 3. Side Cannon Streams
      const interval: NodeJS.Timeout = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 30 * (timeLeft / duration);

        confetti({
          particleCount,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#F59E0B', '#6366F1', '#22C55E'],
        });
        confetti({
          particleCount,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#A855F7', '#EC4899', '#F59E0B'],
        });
      }, 300);

      // Box opens automatically after 800ms
      const boxTimer = setTimeout(() => {
        setBoxOpen(true);
      }, 800);

      return () => {
        clearInterval(interval);
        clearTimeout(boxTimer);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-2xl animate-shake"
        >
          {/* Shockwave Ripple Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <div className="w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] rounded-full border-2 border-amber-400/40 animate-shockwave" />
            <div className="w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] rounded-full border-2 border-purple-500/40 animate-shockwave [animation-delay:0.3s]" />
          </div>

          {/* Golden Rotating Light Rays */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30 animate-ray-rotate">
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400/50 via-purple-600/20 to-transparent [mask-image:conic-gradient(from_0deg,_white_0deg_15deg,_transparent_15deg_30deg,_white_30deg_45deg,_transparent_45deg_60deg,_white_60deg_75deg,_transparent_75deg_90deg,_white_90deg_105deg,_transparent_105deg_120deg,_white_120deg_135deg,_transparent_135deg_150deg,_white_150deg_165deg,_transparent_165deg_180deg,_white_180deg_195deg,_transparent_195deg_210deg,_white_210deg_225deg,_transparent_225deg_240deg,_white_240deg_255deg,_transparent_255deg_270deg,_white_270deg_285deg,_transparent_285deg_300deg,_white_300deg_315deg,_transparent_315deg_330deg,_white_330deg_345deg,_transparent_345deg_360deg)]" />
          </div>

          {/* Floating Game Emojis & Particle Sprinkles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {['🎁', '🚀', '🏆', '📦', '⚡', '💎', '🔥', '🪙', '✨', '👑', '🌟'].map((emoji, idx) => (
              <div
                key={idx}
                className="absolute text-2xl sm:text-4xl animate-float"
                style={{
                  top: `${15 + (idx * 13) % 70}%`,
                  left: `${10 + (idx * 17) % 80}%`,
                  animationDelay: `${idx * 0.2}s`,
                  animationDuration: `${3 + (idx % 3)}s`,
                }}
              >
                {emoji}
              </div>
            ))}
          </div>

          {/* Main Celebration Dialog Card */}
          <motion.div
            initial={{ scale: 0.7, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="relative w-full max-w-xl glass-card-gold rounded-[32px] p-6 sm:p-10 border-2 border-amber-400/80 shadow-[0_0_80px_rgba(245,158,11,0.5)] text-center overflow-hidden z-20"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Trophy & Level Header */}
            <div className="relative mb-6">
              <motion.div
                animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 text-slate-950 shadow-[0_0_40px_rgba(245,158,11,0.8)] border-2 border-amber-200 mb-4"
              >
                <Trophy className="w-12 h-12 sm:w-16 sm:h-16 fill-slate-950" />
              </motion.div>

              <div className="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs sm:text-sm tracking-widest uppercase mb-2 shadow-[0_0_15px_rgba(245,158,11,0.6)]">
                LEVEL UNLOCKED • 50 REGISTRATIONS
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-yellow-100 tracking-tight drop-shadow-md">
                LEGENDARY ACHIEVEMENT!
              </h2>
              <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-1">
                You have crossed the 50 Milestone threshold and unlocked the EYFI Founder Vault.
              </p>
            </div>

            {/* Unboxing Container / Merch Box Pop Open */}
            <div className="my-6 p-6 rounded-2xl bg-slate-950/80 border border-amber-500/40 relative overflow-hidden">
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4 fill-amber-400" />
                EXCLUSIVE MERCH VAULT UNLOCKED
                <Sparkles className="w-4 h-4 fill-amber-400" />
              </div>

              {/* Animated Merch Box */}
              <motion.div
                animate={boxOpen ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-center gap-4 my-2"
              >
                <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/50 text-amber-300 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
                  <Package className={`w-10 h-10 transition-transform duration-500 ${boxOpen ? 'scale-125 text-yellow-300' : ''}`} />
                </div>
              </motion.div>

              {/* Unlocked Reward Loot Cards */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-left flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-400 text-slate-950 font-bold shrink-0">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-amber-200">Campus Event Grant</h4>
                    <p className="text-[10px] text-amber-300/80">$250 - $1,000 Direct Funding</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-400/30 text-left flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-purple-500 text-white font-bold shrink-0">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-purple-200">Exclusive Merch Box</h4>
                    <p className="text-[10px] text-purple-300/80">Founder Jacket & Tech Gear</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
              <button
                onClick={onClose}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 font-black text-sm tracking-wide shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Flame className="w-4 h-4 fill-slate-950" />
                CLAIM LEGENDARY REWARDS NOW
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
