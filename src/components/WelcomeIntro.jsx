'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Auto-dismiss after 4.5 seconds to reveal the main home page
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -30, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[9999] w-full h-screen bg-[#071A35] flex flex-col items-center justify-center overflow-hidden select-none font-sans"
        >
          {/* 1. 3D Animation Video Background */}
          <video
            src="/logo/logo_reveal.mp4"
            autoPlay
            muted
            playsInline
            onEnded={() => setVisible(false)}
            className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
          />

          {/* Ambient Brand Glows */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#071A35]/80 via-[#071A35]/50 to-[#071A35]/90 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-[#FF7A18]/20 rounded-full blur-[130px] pointer-events-none animate-pulse" />

          {/* 2. Animated 3D Orbital Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border border-[#FF7A18]/25 border-dashed pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full border border-white/10 pointer-events-none"
          />

          {/* 3. Center Logo & Company Name */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 p-5 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
              <img
                src="/logo/ZEOWL-white.png"
                alt="Zeowl Infotech Logo"
                className="h-16 sm:h-24 w-auto object-contain"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-[#FF7A18] font-bold text-xs sm:text-sm tracking-[0.35em] uppercase mb-3"
            >
              WELCOME TO
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20, letterSpacing: '0.15em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.04em' }}
              transition={{ delay: 0.5, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-white font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            >
              ZEOWL <span className="text-[#FF7A18]">INFOTECH</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-4 text-slate-300 text-xs sm:text-sm tracking-[0.2em] uppercase font-medium"
            >
              Engineering Digital Experiences
            </motion.p>

            {/* Animated Loading Bar */}
            <div className="mt-8 w-48 sm:w-64 h-1 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 4.3, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-[#FF7A18] to-amber-400 rounded-full"
              />
            </div>
          </div>

          {/* 4. Skip Intro Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-8 z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#FF7A18] text-white text-xs sm:text-sm font-semibold backdrop-blur-md border border-white/15 transition-all duration-300 cursor-pointer"
          >
            <span>Skip Intro</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
