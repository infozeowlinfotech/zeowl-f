'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// 4 Custom Icons matching user reference mockup
function LightbulbIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}

function PeopleGroupIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function SunQualityIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function TrendGrowthIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

const valuesData = [
  {
    title: 'Innovation',
    desc: 'We embrace new ideas and technologies.',
    icon: LightbulbIcon,
  },
  {
    title: 'Client-Centric',
    desc: 'Our clients’ success is our priority.',
    icon: PeopleGroupIcon,
  },
  {
    title: 'Quality',
    desc: 'We deliver excellence in every project.',
    icon: SunQualityIcon,
  },
  {
    title: 'Growth',
    desc: 'We believe in long-term relationships and progress.',
    icon: TrendGrowthIcon,
  },
];

export default function CoreValues() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '[data-value-card]',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="core-values"
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-white font-sans overflow-hidden"
    >
      <div className="max-w-[1240px] w-[92%] mx-auto relative z-10 flex flex-col items-center">
        
        {/* Header: — OUR CORE VALUES — */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-6 h-[2px] bg-[#FF7A18] rounded-full" />
          <span className="text-[#FF7A18] font-bold text-xs sm:text-[13px] tracking-[0.14em] uppercase font-mono">
            OUR CORE VALUES
          </span>
          <div className="w-6 h-[2px] bg-[#FF7A18] rounded-full" />
        </div>

        {/* Subtitle */}
        <p className="text-[#566579] text-base sm:text-lg font-normal mb-12 sm:mb-14 text-center">
          The principles that drive everything we do.
        </p>

        {/* 4 Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {valuesData.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                data-value-card
                className="bg-white border border-[#EEF2F6] rounded-3xl p-8 sm:p-9 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(7,26,53,0.03)] hover:shadow-[0_15px_40px_rgba(255,122,24,0.1)] hover:border-[#FF7A18]/40 transition-all duration-300 hover:-translate-y-1.5 group cursor-default"
              >
                {/* Icon in soft warm background */}
                <div className="w-14 h-14 rounded-2xl bg-[#FFF6EE] border border-[#FDE6D2] flex items-center justify-center text-[#FF7A18] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-[#FF7A18]" />
                </div>

                <h3 className="text-xl font-bold text-[#071A35] tracking-tight mb-2.5">
                  {val.title}
                </h3>

                <p className="text-sm text-[#566579] leading-[1.65] font-normal">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}