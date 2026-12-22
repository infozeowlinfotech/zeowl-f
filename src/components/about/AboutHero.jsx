'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ribbonPillars = [
  'Engineering Digital Solutions You Can Trust',
  'Scalable Web & Mobile Architecture',
  'Intelligent AI & Automation Workflows',
  'Human-Centered UI/UX Systems',
  'High-Velocity Delivery & 100% IP Ownership',
];

export default function AboutHero() {
  const containerRef = useRef(null);
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '[data-banner-title]',
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.85 }
      )
        .fromTo(
          '[data-hero-content]',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.3'
        );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-white font-sans overflow-hidden">
      
      {/* ======================================================== */}
      {/* 1. TOP CINEMATIC HEADER BANNER (Matching Reference Image) */}
      {/* ======================================================== */}
      <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] bg-gradient-to-r from-[#071A35] via-[#0F2D59] to-[#071A35] flex flex-col justify-between items-center pt-24 sm:pt-28 select-none overflow-hidden">
        
        {/* Subtle Tech / Engineers Background Texture */}
        <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20 mix-blend-luminosity">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80"
            alt="Zeowl Engineering Team"
            className="w-full h-full object-cover object-center grayscale"
          />
        </div>

        {/* Ambient Brand Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/60 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#FF7A18]/15 rounded-full blur-[100px] pointer-events-none" />

        {/* Giant Bold "ABOUT US" in Center */}
        <div data-banner-title className="relative z-10 my-auto text-center px-4">
          <h1 className="text-white font-black text-[56px] sm:text-[78px] md:text-[96px] lg:text-[112px] tracking-tight uppercase leading-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]">
            ABOUT US
          </h1>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 2. ENLARGED BLUE TICKER RIBBON STRIP                     */}
      {/* ======================================================== */}
      <div className="w-full bg-[#071A35] border-y border-[#0F2D59] py-5 sm:py-6 overflow-hidden select-none shadow-[0_10px_30px_rgba(7,26,53,0.1)]">
        <div className="flex gap-12 sm:gap-16 items-center w-max animate-testimonial-marquee">
          {[...ribbonPillars, ...ribbonPillars, ...ribbonPillars].map((pillar, i) => (
            <div key={i} className="flex items-center gap-4 sm:gap-6 shrink-0 text-white font-bold text-sm sm:text-base tracking-wider uppercase">
              {/* Rotating 360-degree Big Asterisk */}
              <span className="inline-block text-[#FF7A18] font-black text-2xl sm:text-3xl leading-none animate-[spin_6s_linear_infinite] select-none">
                ✱
              </span>
              <span>{pillar}</span>
              <span className="inline-block text-[#FF7A18] font-black text-2xl sm:text-3xl leading-none animate-[spin_6s_linear_infinite] select-none">
                ✱
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}