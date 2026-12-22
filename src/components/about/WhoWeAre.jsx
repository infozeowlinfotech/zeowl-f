'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhoWeAre() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '[data-story-header]',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-story-split]',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-story-split]',
            start: 'top 85%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 font-sans overflow-hidden bg-white border-b border-[#EEF2F6]"
    >
      {/* Decorative Subtle Side Wave Graphics matching reference image */}
      <div className="absolute top-1/4 left-0 -translate-y-1/2 w-48 sm:w-64 h-64 pointer-events-none select-none opacity-70">
        <svg viewBox="0 0 300 350" fill="none" className="w-full h-full text-orange-200/50">
          <path d="M-40 60 C 80 90, 180 180, 130 280 C 100 330, -10 360, -40 330" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M-60 140 C 40 160, 120 230, 90 320" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      <div className="absolute top-1/3 right-0 -translate-y-1/4 w-48 sm:w-64 h-64 pointer-events-none select-none opacity-70">
        <svg viewBox="0 0 300 350" fill="none" className="w-full h-full text-orange-200/50">
          <path d="M340 40 C 220 70, 120 150, 150 260 C 180 330, 300 350, 340 330" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M360 110 C 250 140, 170 200, 200 300" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      <div className="max-w-[1360px] w-[92%] mx-auto relative z-10">
        
        {/* ======================================================== */}
        {/* 1. TOP HEADER (Centered)                                 */}
        {/* ======================================================== */}
        <div data-story-header className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          {/* Eyebrow: — OUR STORY — */}
          <div className="flex items-center justify-center gap-3 mb-3.5">
            <div className="w-6 h-[2px] bg-[#FF7A18] rounded-full" />
            <span className="text-[#FF7A18] font-bold text-xs sm:text-[13px] tracking-[0.14em] uppercase font-mono">
              OUR STORY
            </span>
            <div className="w-6 h-[2px] bg-[#FF7A18] rounded-full" />
          </div>

          {/* Heading: About Zeowl Infotech */}
          <h2 className="text-[#071A35] font-black tracking-tight leading-[1.12] text-3xl sm:text-4xl lg:text-[46px] mb-4">
            About Zeowl Infotech
          </h2>

          {/* Subtitle */}
          <p className="text-[#566579] text-base sm:text-lg leading-relaxed font-normal">
            A technology and creative company committed to building scalable digital solutions, brands and experiences.
          </p>
        </div>

        {/* ======================================================== */}
        {/* 2. SPLIT LAYOUT (Left Column vs Right Column)            */}
        {/* ======================================================== */}
        <div
          data-story-split
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start relative"
        >
          {/* LEFT COLUMN: Watermark "About" + Who We Are + Our Approach */}
          <div className="lg:col-span-5 relative flex flex-col justify-start">
            
            {/* Soft Gray Giant Watermark "About" */}
            <div
              className="text-[#E9EDF2]/90 font-black text-[80px] sm:text-[105px] lg:text-[120px] leading-none select-none pointer-events-none -mb-6 lg:-mb-10 -ml-1 font-sans"
              aria-hidden="true"
            >
              About
            </div>

            {/* Block 1: — Who We Are */}
            <div className="relative z-10 mb-8 sm:mb-10">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-6 h-[2.5px] bg-[#FF7A18] rounded-full" />
                <h3 className="text-2xl sm:text-[26px] font-black text-[#071A35] tracking-tight">
                  Who We Are
                </h3>
              </div>
              <p className="text-sm sm:text-[15.5px] text-[#566579] leading-[1.8] font-normal pl-8">
                Zeowl Infotech is an engineering and creative studio that helps businesses turn ambitious ideas into scalable digital products, memorable brand identities, and high-performance digital experiences.
              </p>
            </div>

            {/* Block 2: — Our Approach */}
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-6 h-[2.5px] bg-[#FF7A18] rounded-full" />
                <h3 className="text-2xl sm:text-[26px] font-black text-[#071A35] tracking-tight">
                  Our Approach
                </h3>
              </div>
              <p className="text-sm sm:text-[15.5px] text-[#566579] leading-[1.8] font-normal pl-8">
                We combine deep technical strategy, thoughtful human-centric design, dependable engineering craft, and proactive support to build technology solutions that create real business value and sustainable growth.
              </p>
            </div>

          </div>

          {/* Thin Vertical Divider (Desktop only) */}
          <div className="hidden lg:block absolute left-[44%] top-6 bottom-6 w-[1px] bg-[#EEF2F6]" />

          {/* RIGHT COLUMN: — Our Story (Expanded Content across all Services) */}
          <div className="lg:col-span-7 lg:pl-10 flex flex-col justify-start pt-2 lg:pt-6">
            
            {/* Header: — Our Story */}
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="w-6 h-[2.5px] bg-[#FF7A18] rounded-full" />
              <h3 className="text-2xl sm:text-[26px] font-black text-[#071A35] tracking-tight">
                Our Story
              </h3>
            </div>

            {/* Expanded Content covering all service areas */}
            <div className="space-y-4 text-sm sm:text-[15.5px] text-[#566579] leading-[1.85] font-normal pl-8">
              <p>
                <strong className="text-[#071A35] font-semibold">Zeowl Infotech</strong> started with a simple belief &mdash; technology and creativity can solve real business problems. What began as a dedicated team with big ideas has now grown into a full-service digital company trusted by ambitious businesses across industries.
              </p>

              <p>
                Today, our engineering spans the entire modern digital spectrum: building ultra-fast <strong className="text-[#071A35] font-medium">Web Applications</strong>, developing fluid <strong className="text-[#071A35] font-medium">Mobile Apps (iOS &amp; Android)</strong>, orchestrating autonomous <strong className="text-[#071A35] font-medium">AI &amp; Automation Workflows</strong>, crafting human-centered <strong className="text-[#071A35] font-medium">UI/UX Design Systems</strong>, engineering scalable <strong className="text-[#071A35] font-medium">Custom Software</strong>, and accelerating revenue via data-driven <strong className="text-[#071A35] font-medium">Digital Marketing</strong>.
              </p>

              <p>
                With a passion for building impactful solutions and zero technical compromises, we continue to evolve, learn, and deliver digital experiences that create lasting business momentum for every partner we work with.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}