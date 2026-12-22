'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  Compass,
  Lightbulb,
  HeartHandshake,
  Sun,
  TrendingUp,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const coreValues = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Embracing modern tech & ideas.',
  },
  {
    icon: HeartHandshake,
    title: 'Client-Centric',
    desc: 'Your growth is our priority.',
  },
  {
    icon: Sun,
    title: 'Quality',
    desc: 'Excellence in every deliverable.',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    desc: 'Long-term value & measurable ROI.',
  },
];

export default function MissionVision() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '[data-mv-header]',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-mv-card]',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-mv-cards]',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-val-item]',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-values-strip]',
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="mission-vision"
      ref={containerRef}
      className="relative w-full py-14 sm:py-16 lg:py-20 bg-white font-sans overflow-hidden border-b border-[#EEF2F6]"
    >
      <div className="max-w-[1240px] w-[92%] mx-auto relative z-10">
        
        {/* Header: Compact Eyebrow + Title */}
        <div data-mv-header className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2.5 mb-2.5">
            <div className="w-5 h-[2px] bg-[#FF7A18] rounded-full" />
            <span className="text-[#FF7A18] font-bold text-xs tracking-wider uppercase font-mono">
              PURPOSE &amp; VALUES
            </span>
            <div className="w-5 h-[2px] bg-[#FF7A18] rounded-full" />
          </div>

          <h2 className="text-[#071A35] font-black tracking-tight text-2xl sm:text-3xl lg:text-[34px]">
            Our Mission, Vision &amp; <span className="text-[#FF7A18]">Core Values</span>
          </h2>
        </div>

        {/* ======================================================== */}
        {/* 1. COMPACT 2-CARD GRID: Mission & Vision                 */}
        {/* ======================================================== */}
        <div
          data-mv-cards
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch mb-8"
        >
          {/* Card 1: Our Mission */}
          <div
            data-mv-card
            className="rounded-[24px] p-6 sm:p-7 border border-[#FDE5D2] bg-gradient-to-br from-[#FFF9F4] to-[#FFFFFF] shadow-[0_4px_20px_rgba(255,122,24,0.04)] flex items-start gap-4 sm:gap-5 hover:border-[#FF7A18]/40 hover:shadow-[0_8px_25px_rgba(255,122,24,0.08)] transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-[#FF7A18] flex items-center justify-center shrink-0">
              <Target className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#071A35] tracking-tight mb-1.5">
                Our Mission
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#566579] leading-[1.65] font-normal">
                To deliver innovative, reliable and result-driven digital solutions that help businesses grow, scale operations smoothly, and stay ahead in the digital world.
              </p>
            </div>
          </div>

          {/* Card 2: Our Vision */}
          <div
            data-mv-card
            className="rounded-[24px] p-6 sm:p-7 border border-[#E0E8F5] bg-gradient-to-br from-[#F6F9FD] to-[#FFFFFF] shadow-[0_4px_20px_rgba(7,26,53,0.03)] flex items-start gap-4 sm:gap-5 hover:border-[#071A35]/30 hover:shadow-[0_8px_25px_rgba(7,26,53,0.07)] transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-[#071A35] flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6 text-[#FF7A18] stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#071A35] tracking-tight mb-1.5">
                Our Vision
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#566579] leading-[1.65] font-normal">
                To be a trusted global technology partner recognized for world-class engineering integrity, human-centric design, and creating long-term business value.
              </p>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. INTEGRATED 4 CORE VALUES (Part of same section)       */}
        {/* ======================================================== */}
        <div
          data-values-strip
          className="rounded-[24px] bg-[#FAFCFF] border border-[#EEF2F6] p-5 sm:p-6 shadow-[0_4px_16px_rgba(7,26,53,0.02)]"
        >
          <div className="text-center mb-4">
            <span className="font-mono text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
              OUR 4 CORE PRINCIPLES
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  data-val-item
                  className="bg-white rounded-2xl p-4 border border-[#EEF2F6] hover:border-orange-200 hover:shadow-sm transition-all duration-200 flex flex-col items-center text-center group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF6EE] border border-[#FDE6D2] flex items-center justify-center text-[#FF7A18] mb-2.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-[#FF7A18]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#071A35] mb-1">
                    {val.title}
                  </h4>
                  <p className="text-[11px] text-[#566579] leading-tight">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}