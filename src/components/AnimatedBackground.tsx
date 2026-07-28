import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const AnimatedBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050816]">
      {/* Radial Cursor Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-60"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.12), transparent 80%)`,
        }}
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />

      {/* Aurora Orbs & Floating Blobs */}
      {!prefersReducedMotion && (
        <>
          {/* Orb 1: Indigo Top Left */}
          <motion.div
            animate={{
              x: [0, 50, -30, 0],
              y: [0, -40, 30, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px]"
          />

          {/* Orb 2: Purple Right Center */}
          <motion.div
            animate={{
              x: [0, -60, 40, 0],
              y: [0, 50, -30, 0],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[140px]"
          />

          {/* Orb 3: Gold Center Bottom for Boss Level 50 */}
          <motion.div
            animate={{
              x: [0, 40, -40, 0],
              y: [0, -50, 40, 0],
              scale: [0.9, 1.2, 1, 0.9],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-2/3 left-1/4 w-[450px] h-[450px] rounded-full bg-amber-500/15 blur-[150px]"
          />

          {/* Orb 4: Cyan Bottom Right */}
          <motion.div
            animate={{
              x: [0, -40, 30, 0],
              y: [0, -30, 50, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-cyan-500/20 blur-[130px]"
          />
        </>
      )}

      {/* Floating Starfield Particles */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-float"
            style={{
              top: `${(i * 17) % 100}%`,
              left: `${(i * 23) % 100}%`,
              width: `${(i % 3) + 1.5}px`,
              height: `${(i % 3) + 1.5}px`,
              animationDelay: `${(i * 0.4) % 5}s`,
              animationDuration: `${6 + (i % 5)}s`,
              opacity: 0.2 + (i % 5) * 0.15,
            }}
          />
        ))}
      </div>

      {/* Noise Texture Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03]" />
    </div>
  );
};
