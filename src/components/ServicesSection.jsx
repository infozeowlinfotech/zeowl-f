'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const services = [
  {
    id: '01',
    title: 'Web Development',
    desc: 'Modern, scalable and high-performance websites and web applications.',
    image: '/images for services/01_web-development-removebg-preview.png',
    link: '/services/web-development',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Mobile App Development',
    desc: 'Powerful mobile applications for Android and iOS.',
    image: '/images for services/02_mobile-apps-removebg-preview.png',
    link: '/services/app-development',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'UI/UX & Product Design',
    desc: 'Human-centered designs that create real impact.',
    image: '/images for services/03_ui-ux-design-removebg-preview.png',
    link: '/services/ui-ux-design',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 5-3-3L3 14l-1 5 5-1L19 6Z" />
        <path d="m15 2 3 3" />
      </svg>
    ),
  },
  {
    id: '04',
    title: 'AI & Automation',
    desc: 'Intelligent solutions to streamline operations and scale your business.',
    image: '/images for services/04_ai-automation-removebg-preview.png',
    link: '/services/ai-automation',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      </svg>
    ),
  },
  {
    id: '05',
    title: 'Digital Marketing',
    desc: 'Data-driven strategies to grow your brand online.',
    image: '/images for services/05_digital-marketing-removebg-preview.png',
    link: '/services/digital-marketing',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    ),
  },
  {
    id: '06',
    title: 'Custom Software Solutions',
    desc: 'Tailored software to solve your unique business challenges.',
    image: '/images for services/06_custom-software-removebg-preview.png',
    link: '/services/software-development',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21 16-9 5-9-5" />
        <path d="m21 12-9 5-9-5" />
        <path d="m21 8-9 5-9-5" />
      </svg>
    ),
  },
];

const highlights = [
  'Strategy-Driven Approach',
  'Scalable & Secure Solutions',
  'End-to-End Support',
];

export default function ServicesSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="services" className="relative w-full bg-[#FAF9F6] py-12 sm:py-16 lg:py-20 font-sans overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#FF7A18]/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[88rem] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Grid: Left Column (Intro) + Right Column (2x3 Services Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* LEFT SIDE: Heading, Desc, Checkmarks, CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Sub-eyebrow */}
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-5 h-[2px] bg-[#FF7A18]"></div>
              <span className="text-[#FF7A18] uppercase tracking-wider text-[11px] sm:text-xs font-bold">
                OUR SERVICES
              </span>
            </div>

            {/* Title with swoosh brush */}
            <div className="relative mb-4">
              <h2 className="text-[#071A35] font-black text-2xl sm:text-3xl lg:text-[2.35rem] xl:text-[2.65rem] leading-[1.12] tracking-tight">
                We Turn Complex Ideas Into{' '}
                <span className="text-[#FF7A18] block sm:inline">Digital Experiences.</span>
              </h2>
              {/* Hand-drawn underline accent */}
              <div className="w-24 sm:w-32 mt-1.5 text-[#FF7A18]">
                <svg viewBox="0 0 140 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                  <path d="M 3 14 C 45 4, 95 3, 137 6 C 95 10, 45 13, 3 14 Z" fill="#FF7A18" />
                </svg>
              </div>
            </div>

            {/* Paragraph description */}
            <p className="text-[#566579] text-xs sm:text-sm leading-relaxed mb-6 max-w-md">
              From strategy and design to development and growth, we offer end-to-end digital solutions that help businesses innovate, scale and stay ahead.
            </p>

            {/* Checklist items with Orange Check icons */}
            <div className="space-y-2.5 mb-7">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-4.5 h-4.5 rounded-[4px] bg-[#FF7A18] flex items-center justify-center text-white shrink-0 shadow-xs shadow-[#FF7A18]/25">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-[#071A35] font-medium text-xs sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#FF7A18] to-[#FF6200] text-white font-bold text-xs sm:text-sm rounded-full shadow-md shadow-[#FF7A18]/25 hover:shadow-lg hover:shadow-[#FF7A18]/35 hover:scale-[1.02] transition-all duration-300 group"
              >
                <span>Explore All Services</span>
                <span className="ml-1.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">↗</span>
              </Link>

              <Link
                href="/our-process"
                className="inline-flex items-center gap-2 text-[#071A35] font-semibold text-xs sm:text-sm hover:text-[#FF7A18] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-xs flex items-center justify-center text-[#071A35] group-hover:border-[#FF7A18] group-hover:text-[#FF7A18] group-hover:scale-105 transition-all">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span>How We Work</span>
              </Link>
            </div>

          </div>


          {/* RIGHT SIDE: 3-column / 2-row Compact Grid of Service Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
            {services.map((service, index) => {
              const isHovered = hoveredCard === index;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative rounded-[20px] p-4 sm:p-4.5 flex flex-col justify-between transition-all duration-300 ease-out cursor-pointer
                    ${isHovered 
                      ? 'bg-[#06182F] text-white shadow-xl shadow-[#06182F]/20 border border-transparent -translate-y-1.5' 
                      : 'bg-white text-[#071A35] border border-[#EEF1F4] shadow-[0_2px_16px_rgba(0,0,0,0.03)] hover:border-transparent'
                    }
                  `}
                >
                  {/* Top Row: Icon Badge & 3D Illustration Graphic */}
                  <div className="relative w-full mb-2">
                    {/* Corner Icon in Orange Badge */}
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105
                      ${isHovered ? 'bg-[#FF7A18] text-white' : 'bg-[#FFF3E8] text-[#FF7A18]'}
                    `}>
                      <span className="scale-85">{service.icon}</span>
                    </div>

                    {/* 3D Illustration Floating on Top/Center */}
                    <div className="w-full h-20 sm:h-22 flex items-center justify-center my-0.5 pointer-events-none transform group-hover:scale-108 transition-transform duration-300">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="max-h-full max-w-[105px] sm:max-w-[115px] object-contain drop-shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Body: Title and Description */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className={`font-bold text-sm sm:text-[15px] mb-1.5 leading-snug transition-colors
                        ${isHovered ? 'text-white' : 'text-[#071A35]'}
                      `}>
                        {service.title}
                      </h3>
                      <p className={`text-[11px] sm:text-xs leading-relaxed mb-3 line-clamp-2 transition-colors
                        ${isHovered ? 'text-white/70' : 'text-[#566579]'}
                      `}>
                        {service.desc}
                      </p>
                    </div>

                    {/* Bottom: Learn More link + Arrow Button */}
                    <Link
                      href={service.link}
                      className="inline-flex items-center gap-1.5 pt-1 group/btn"
                    >
                      <span className={`text-[11px] sm:text-xs font-bold transition-colors
                        ${isHovered ? 'text-white group-hover/btn:text-[#FF7A18]' : 'text-[#071A35] group-hover/btn:text-[#FF7A18]'}
                      `}>
                        Learn More
                      </span>
                      <div className="w-5 h-5 rounded-full bg-[#FF7A18] text-white flex items-center justify-center transform group-hover/btn:translate-x-0.5 group-hover/btn:scale-105 transition-all duration-200 shadow-xs shadow-[#FF7A18]/30">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
