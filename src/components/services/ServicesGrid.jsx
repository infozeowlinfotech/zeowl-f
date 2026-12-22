'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Plus,
  Minus,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const servicesList = [
  {
    number: '01',
    title: 'WEB DEVELOPMENT',
    subtitle: 'MODERN HIGH-PERFORMANCE WEB APPS & PLATFORMS',
    image: '/images for services/01_web-development-removebg-preview.png',
    fullDesc:
      'We engineer high-speed, enterprise-grade web applications and bespoke digital platforms. Using modern architecture with Next.js, React, and headless content systems, we build websites that load in milliseconds, scale effortlessly to millions of visits, and turn traffic into recurring revenue.',
    deliverables: [
      'Custom Corporate & Brand Web Platforms',
      'Headless E-Commerce Architectures',
      'Progressive Web Applications (PWA)',
      'Enterprise API Integration & CMS Solutions',
      'Core Web Vitals & Technical SEO Optimization',
      'Serverless Microservices & Edge Deployments',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    link: '/services/web-development',
  },
  {
    number: '02',
    title: 'UI/UX & PRODUCT DESIGN',
    subtitle: 'HUMAN-CENTERED INTERFACES & FIGMA DESIGN SYSTEMS',
    image: '/images for services/03_ui-ux-design-removebg-preview.png',
    fullDesc:
      'We translate complex user flows into intuitive, visually breathtaking digital products. From deep user research and interactive design systems in Figma to micro-interactions and brand design, we ensure every touchpoint creates genuine emotional resonance and measurable user retention.',
    deliverables: [
      'End-to-End Product Design (Web & Mobile)',
      'Interactive Prototypes & Wireframing in Figma',
      'Scalable Design Systems & Component Libraries',
      'User Journey Mapping & Usability Audits',
      'Conversion Rate Optimization (CRO) Design',
      'Brand Visual Guidelines & Vector Assets',
    ],
    techStack: ['Figma', 'Adobe Creative Cloud', 'Prototyping', 'Design Systems', 'Micro-interactions'],
    link: '/services/ui-ux-design',
  },
  {
    number: '03',
    title: 'CUSTOM SOFTWARE SOLUTIONS',
    subtitle: 'BESPOKE ENTERPRISE ARCHITECTURE & AUTOMATION',
    image: '/images for services/06_custom-software-removebg-preview.png',
    fullDesc:
      'When off-the-shelf software falls short, we build custom enterprise platforms engineered specifically for your business logic. We design secure, high-throughput systems that integrate seamlessly with your existing stack, eliminate manual overhead, and scale as your transaction volume multiplies.',
    deliverables: [
      'Bespoke Enterprise ERP & CRM Platforms',
      'Cloud-Native Microservices Architecture',
      'High-Throughput API Gateway Engineering',
      'Automated Internal Business Portals',
      'Legacy System Modernization & Migration',
      'Role-Based Access Control & Audit Trails',
    ],
    techStack: ['Python', 'Django', 'Node.js', 'Laravel', 'Docker', 'AWS', 'Redis'],
    link: '/services/software-development',
  },
  {
    number: '04',
    title: 'DIGITAL MARKETING & GROWTH',
    subtitle: 'DATA-DRIVEN SEO & PERFORMANCE AD FUNNELS',
    image: '/images for services/05_digital-marketing-removebg-preview.png',
    fullDesc:
      'We build end-to-end digital growth funnels that capture high-intent leads and maximize customer lifetime value. By pairing scientific technical SEO with high-conversion paid media on Google & Meta, we turn organic search and advertising into predictable customer acquisition engines.',
    deliverables: [
      'Comprehensive Technical & On-Page SEO',
      'High-ROAS Google Ads & Meta Ads Funnels',
      'Conversion Rate Optimization (CRO) Testing',
      'Performance Analytics & Multi-Touch Attribution',
      'Content Marketing & Thought Leadership Strategy',
      'Email Lifecycle Marketing & Retention Automation',
    ],
    techStack: ['Google Ads', 'Meta Ads Manager', 'GA4', 'SEMrush', 'HubSpot', 'A/B Testing'],
    link: '/services/digital-marketing',
  },
  {
    number: '05',
    title: 'MOBILE APP DEVELOPMENT',
    subtitle: 'NATIVE & CROSS-PLATFORM IOS & ANDROID APPS',
    image: '/images for services/02_mobile-apps-removebg-preview.png',
    fullDesc:
      'We develop intuitive, rock-solid mobile applications that users love coming back to. Leveraging React Native and Flutter alongside native capabilities, our apps deliver silky-smooth animations, offline-first reliability, instant biometric authentication, and robust push-notification infrastructure.',
    deliverables: [
      'iOS & Android Cross-Platform Development',
      'Fluid 60fps Native Performance & Animations',
      'Offline-First Data Sync & Local Caching',
      'Biometric Security & Mobile Payment Gateways',
      'Real-Time WebSocket Messaging & Notifications',
      'App Store Optimization (ASO) & Release Management',
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    link: '/services/app-development',
  },
  {
    number: '06',
    title: 'AI & WORKFLOW AUTOMATION',
    subtitle: 'AUTONOMOUS AGENTS & ENTERPRISE LLM PIPELINES',
    image: '/images for services/04_ai-automation-removebg-preview.png',
    fullDesc:
      'We implement intelligent AI automation that handles repetitive document parsing, lead qualification, customer support triage, and cross-platform synchronization with zero hallucinations and enterprise-grade guardrails.',
    deliverables: [
      'Autonomous Multi-Agent Workflow Pipelines',
      'Custom LLM Integration with RAG Architectures',
      'End-to-End n8n & Make.com Operations Automations',
      'Automated Document & Invoice Extraction',
      'Intelligent 24/7 AI Customer Support Assistants',
      'CRM & ERP Data Synchronization Pipelines',
    ],
    techStack: ['OpenAI API', 'LangChain', 'n8n', 'Python AI', 'Vector DBs', 'Make.com'],
    link: '/services/ai-automation',
  },
  {
    number: '07',
    title: 'SOCIAL MEDIA MARKETING',
    subtitle: 'HIGH-HOOK VIRAL CONTENT & BRAND ADVOCACY',
    image: '/images for services/06_social-media-marketing.jpg',
    fullDesc:
      'From high-hook viral short-form video to authoritative LinkedIn brand positioning, we craft social media campaigns that capture consumer attention and transform passive scrollers into passionate brand advocates.',
    deliverables: [
      'Social Strategy & Content Editorial Calendar',
      'High-Hook Reels, Shorts & TikTok Production',
      'LinkedIn Thought Leadership & Executive Branding',
      'Community Management & Daily Engagement',
      'Paid Social Amplification & Retargeting',
      'Comprehensive Social Analytics & Growth Audits',
    ],
    techStack: ['Instagram', 'LinkedIn', 'TikTok', 'Meta Business Suite', 'Canva Pro'],
    link: '/services/social-media-marketing',
  },
  {
    number: '08',
    title: 'VIDEO EDITING & MOTION GRAPHICS',
    subtitle: 'COMMERCIAL STORYTELLING & PRODUCT DEMOS',
    image: '/images for services/07_video-editing.jpg',
    fullDesc:
      'We transform raw brand footage into cinematic, high-retention video assets that tell your product’s story with clarity and punch. From product showcases and explainer reels to commercial ads, our edits are designed to hook viewers in the first 3 seconds and drive action.',
    deliverables: [
      'Commercial Ads & Product Explainer Videos',
      'Dynamic Motion Graphics & 3D Logo Intros',
      'Social Media Ads with High 3-Second Hook Rates',
      'Professional Color Grading & Sound Design',
      'Multi-Format Exports (16:9, 9:16, 1:1)',
      'YouTube & Campaign Content Production',
    ],
    techStack: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Cinema 4D'],
    link: '/services/video-editing',
  },
  {
    number: '09',
    title: 'BRAND IDENTITY & STRATEGY',
    subtitle: 'DISTINCTIVE VISUAL LOGOS & BRAND SYSTEMS',
    image: '/images for services/09_branding.jpg',
    fullDesc:
      'A distinctive brand identity gives your company an undeniable presence. We create comprehensive visual branding systems—from logo suites and typography rules to packaging and pitch decks—that convey premium authority and build lasting customer trust.',
    deliverables: [
      'Bespoke Logo Design Suites & Iconography',
      'Comprehensive Brand Style Guides & Typography',
      'Packaging, Stationary & Merchandise Design',
      'Investor Pitch Decks & Corporate Collateral',
      'Brand Positioning & Verbal Tone of Voice',
      'Digital Asset Toolkits for Social & Web',
    ],
    techStack: ['Adobe Illustrator', 'Photoshop', 'Brand Systems', 'Typography Design'],
    link: '/services/branding',
  },
  {
    number: '10',
    title: 'INFLUENCER & ADVOCACY MARKETING',
    subtitle: 'CREATOR COLLABORATIONS & REACH CAMPAIGNS',
    image: '/images for services/10_influencer-marketing.jpg',
    fullDesc:
      'We connect your brand with vetted, high-affinity creators who genuinely resonate with your target demographics. We manage end-to-end outreach, contract negotiation, creative briefing, and ROI tracking to ensure maximum reach and conversion lift.',
    deliverables: [
      'Creator Discovery & Demographic Vetting',
      'Influencer Outreach, Briefing & Contracts',
      'Coordinated Multi-Platform Product Launches',
      'User-Generated Content (UGC) Asset Licensing',
      'Affiliate & Performance Tracking Links',
      'ROI & Campaign Conversion Reports',
    ],
    techStack: ['Influencer Analytics', 'Creator CRM', 'UGC Pipelines', 'Tracking Attribution'],
    link: '/services/influencer-marketing',
  },
];

export default function ServicesGrid() {
  const sectionRef = useRef(null);
  const hoverFollowerRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Smooth mouse follower for the floating image preview
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const el = hoverFollowerRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      // Offset cursor slightly to top-right of pointer
      xTo(e.clientX + 25);
      yTo(e.clientY - 120);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '[data-service-row]',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-services-table]',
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
      id="services-grid"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-white text-[#071A35] font-sans overflow-hidden border-b border-[#EEF2F6]"
    >
      {/* ======================================================== */}
      {/* FLOATING CURSOR-FOLLOWING IMAGE PREVIEW (ON HOVER)       */}
      {/* ======================================================== */}
      <div
        ref={hoverFollowerRef}
        className={`fixed top-0 left-0 w-64 h-48 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(7,26,53,0.25)] border-2 border-white/80 bg-white pointer-events-none z-50 transition-opacity duration-300 transform-gpu select-none ${
          hoveredIndex !== null && openIndex !== hoveredIndex
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-90'
        }`}
        style={{
          boxShadow: '0 25px 60px rgba(7, 26, 53, 0.22), 0 10px 20px rgba(255, 122, 24, 0.15)',
        }}
      >
        {hoveredIndex !== null && (
          <div className="relative w-full h-full p-2 flex items-center justify-center bg-gradient-to-br from-neutral-50 to-orange-50/40">
            <img
              src={servicesList[hoveredIndex].image}
              alt={servicesList[hoveredIndex].title}
              className="w-full h-full object-contain filter drop-shadow-md transition-transform duration-500 hover:scale-105"
            />
            {/* Soft Label at bottom */}
            <div className="absolute bottom-2 left-3 right-3 py-1 px-2.5 rounded-lg bg-[#071A35]/90 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase truncate text-center">
              {servicesList[hoveredIndex].title}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-[1400px] w-[92%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-[#EEF2F6]">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-[#FF7A18] text-xs font-bold font-mono tracking-wider uppercase mb-3 select-none">
              <span className="w-2 h-2 rounded-full bg-[#FF7A18] animate-pulse" />
              <span>OUR COMPLETE SUITE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-[#071A35]">
              Capabilities &amp; <span className="text-[#FF7A18]">Services</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#566579] max-w-md font-normal leading-relaxed">
            Hover over any service to preview its 3D asset, or click to expand its architecture and deliverables.
          </p>
        </div>

        {/* ======================================================== */}
        {/* EDITORIAL ROWS: Giant "01" (Left) + Title (Right)        */}
        {/* ======================================================== */}
        <div data-services-table className="divide-y divide-[#EEF2F6] border-y border-[#EEF2F6]">
          {servicesList.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.number}
                data-service-row
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`transition-colors duration-300 relative ${
                  isOpen ? 'bg-[#FAFCFF]' : 'hover:bg-[#FAFCFF]/60'
                }`}
              >
                {/* Clickable Row Header */}
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-8 sm:py-12 px-4 sm:px-8 flex items-center justify-between gap-6 text-left group cursor-pointer select-none transition-all"
                >
                  {/* Left: Giant 01 Number */}
                  <div className="flex items-center gap-6 sm:gap-14 md:gap-20 min-w-0">
                    <span className="font-mono text-[70px] sm:text-[95px] md:text-[120px] lg:text-[135px] font-black text-[#071A35] tracking-tight leading-none shrink-0 group-hover:text-[#FF7A18] transition-colors">
                      {item.number}
                    </span>

                    {/* Right beside 01: Bold Uppercase Service Name */}
                    <div className="min-w-0">
                      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-black tracking-tight uppercase leading-[1.08] text-[#071A35] group-hover:text-[#FF7A18] transition-colors truncate">
                        {item.title}
                      </h3>
                      <span className="text-xs sm:text-sm font-mono font-bold text-neutral-400 uppercase tracking-wider block mt-1.5 truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Expand / Collapse Toggle Button */}
                  <div className="shrink-0 flex items-center gap-3">
                    <div
                      className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#FF7A18] border-[#FF7A18] text-white rotate-90 shadow-md shadow-orange-500/25'
                          : 'bg-white border-neutral-300 text-[#071A35] group-hover:border-[#FF7A18] group-hover:text-[#FF7A18]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-5 h-5 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-5 h-5 stroke-[2.5]" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded Detailed View (Image floats in slowly & settles into place) */}
                {isOpen && (
                  <div className="px-4 sm:px-8 pb-10 sm:pb-14 pt-0 transition-all duration-500">
                    <div className="pl-0 sm:pl-[120px] md:pl-[160px] lg:pl-[195px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                      
                      {/* Left: Content, Deliverables & Tech Stack */}
                      <div className="lg:col-span-8 flex flex-col justify-start">
                        {/* Detailed Description */}
                        <p className="text-base sm:text-lg text-[#566579] leading-[1.8] font-normal mb-8">
                          {item.fullDesc}
                        </p>

                        {/* Deliverables Checklist Grid */}
                        <div className="mb-8 p-6 sm:p-7 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
                          <h4 className="font-mono text-xs font-bold text-[#071A35] uppercase tracking-wider mb-4">
                            KEY DELIVERABLES &amp; CAPABILITIES:
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {item.deliverables.map((del, dIdx) => (
                              <div key={dIdx} className="flex items-start gap-3">
                                <CheckCircle2 className="w-4 h-4 text-[#FF7A18] shrink-0 mt-0.5" />
                                <span className="text-sm font-semibold text-[#071A35]">
                                  {del}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech Stack Pills + CTA Button */}
                        <div className="flex flex-wrap items-center justify-between gap-5 pt-6 border-t border-neutral-200/80">
                          {/* Tech Stack Badges */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-neutral-400 uppercase mr-1">
                              TECH STACK:
                            </span>
                            {item.techStack.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-xs font-semibold text-[#071A35] shadow-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* View Service Dedicated Page Link */}
                          <Link
                            href={item.link}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#071A35] hover:bg-[#FF7A18] text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-sm hover:shadow-md group/btn cursor-pointer"
                          >
                            <span>Explore Full Service</span>
                            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>

                      {/* Right: Settled 3D Service Asset (Slowly slides in & self-adjusts) */}
                      <div className="lg:col-span-4 flex items-center justify-center relative">
                        <div className="relative w-full aspect-[4/3] max-w-[380px] rounded-3xl bg-gradient-to-br from-neutral-50 via-orange-50/25 to-white border border-neutral-200/80 p-6 flex items-center justify-center shadow-[0_12px_35px_rgba(7,26,53,0.06)] overflow-hidden transition-all duration-700 ease-out transform animate-[fadeIn_0.6s_ease-out]">
                          
                          {/* Ambient soft glow ring */}
                          <div className="absolute inset-0 bg-radial from-[#FF7A18]/15 via-transparent to-transparent pointer-events-none" />
                          
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain filter drop-shadow-xl hover:scale-105 transition-transform duration-500 ease-out"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}