'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  Layers,
  TrendingUp,
} from 'lucide-react';

const projectsData = [
  {
    id: '01',
    domain: 'WEB DEVELOPMENT',
    title: 'Modern Real Estate & Web Engineering Platform',
    category: 'Web Apps',
    categoryLabel: 'EDTECH & WEB PLATFORMS',
    description:
      'High-performance full-stack web application featuring interactive property searches, real-time client consultations, and sub-second page transitions.',
    impact: '+180% Placement Rate',
    users: '15,000+ Active Users',
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    image: '/portfolio/mockup-web-dev.jpg',
  },
  {
    id: '02',
    domain: 'SOFTWARE DEVELOPMENT',
    title: 'FinVibe SaaS Enterprise Analytics Suite',
    category: 'Web Apps',
    categoryLabel: 'FINTECH & ENTERPRISE SAAS',
    description:
      'Comprehensive cloud software platform with real-time analytics, automated multi-currency ledger, live KPI telemetry dashboards, and automated payouts.',
    impact: '$42M+ Processed Vol',
    users: 'Sub-50ms Query Latency',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Chart.js', 'Go'],
    image: '/portfolio/mockup-software-dev.jpg',
  },
  {
    id: '03',
    domain: 'AI & AUTOMATION',
    title: 'AutomateIQ Multi-Agent Intelligence Engine',
    category: 'AI & Automation',
    categoryLabel: 'AI AGENTS & PIPELINES',
    description:
      'Enterprise autonomous AI pipeline and document intelligence system that extracts complex financial records and automates CRM workflows.',
    impact: '1,200+ Hrs Saved/Mo',
    users: '99.4% Extraction Acc',
    tech: ['Python', 'LangChain', 'FastAPI', 'OpenAI', 'Redis'],
    image: '/portfolio/mockup-ai-automation.jpg',
  },
  {
    id: '04',
    domain: 'APP DEVELOPMENT',
    title: 'Nova Health Telemedicine & Patient App',
    category: 'Mobile Apps',
    categoryLabel: 'HEALTHCARE & MOBILE',
    description:
      'Cross-platform telemedicine and EHR application featuring instant specialist video booking, biometric authentication, and digital prescription tracking.',
    impact: '4.9 App Store Rating',
    users: '85k+ Consultations',
    tech: ['Flutter', 'React Native', 'Firebase', 'WebRTC', 'FastAPI'],
    image: '/portfolio/mockup-mobile-app.jpg',
  },
  {
    id: '05',
    domain: 'SOFTWARE DEVELOPMENT',
    title: 'Zenro Omnichannel Cloud Commerce Platform',
    category: 'Web Apps',
    categoryLabel: 'E-COMMERCE & CLOUD',
    description:
      'High-velocity headless commerce storefront engineered with sub-second page loads, unified multi-warehouse inventory, and customized cart checkout.',
    impact: '+64% Checkout Lift',
    users: '99.99% Uptime',
    tech: ['Next.js', 'Shopify Plus', 'Stripe', 'GraphQL', 'Tailwind'],
    image: '/portfolio/mockup-ecommerce.jpg',
  },
  {
    id: '06',
    domain: 'UI/UX DESIGN',
    title: 'Apex Design System Architecture & Figma Tokens',
    category: 'UI/UX Design',
    categoryLabel: 'DESIGN SYSTEM & TOKENS',
    description:
      'Unified design system and component architecture comprising 400+ interactive Figma components, WCAG AAA accessibility tokens, and live React storybook.',
    impact: '3x Design Velocity',
    users: '12 Brands Unified',
    tech: ['Figma', 'Design Tokens', 'Storybook', 'WCAG AAA', 'Tailwind'],
    image: '/portfolio/mockup-uiux-design.jpg',
  },
];

export default function PortfolioGrid({
  activeCategory = 'All Projects',
  setActiveCategory,
  categories = [
    'All Projects',
    'Web Apps',
    'Mobile Apps',
    'UI/UX Design',
    'AI & Automation',
  ],
}) {
  const filteredProjects =
    activeCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects-grid" className="relative w-full py-16 sm:py-20 lg:py-24 bg-white font-sans text-[#06182f] overflow-hidden">
      <div className="max-w-[1440px] w-[94%] sm:w-[92%] mx-auto relative z-10">
        {/* ========================================================================= */}
        {/* Section Header + FILTER BY DOMAIN PILLS                                   */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#06182f]/[0.08]">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f57e20]/10 border border-[#f57e20]/25 text-[#f57e20] text-[11px] sm:text-xs font-bold font-mono uppercase tracking-wider mb-2.5">
              <Layers className="w-3.5 h-3.5" />
              <span>CURATED CASE STUDIES</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-[#06182f] tracking-tight">
              Selected Work & <span className="text-[#f57e20]">Featured Products</span>
            </h2>
            <div className="text-xs sm:text-sm font-medium text-[#64748B] max-w-lg mt-2 mx-auto lg:mx-0">
              Showing <span className="font-bold text-[#06182f] font-mono">{filteredProjects.length}</span> proven engineering solutions engineered with modern technology standards.
            </div>
          </div>

          {/* FILTER BY DOMAIN: Interactive Category Pills */}
          <div className="flex flex-col items-center lg:items-start gap-2.5 w-full lg:w-auto">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B]">
              FILTER BY DOMAIN:
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center lg:justify-start">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory?.(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#f57e20] text-white border-[#f57e20] shadow-[0_4px_16px_rgba(245,126,32,0.3)] scale-[1.02]'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#06182f] border-[#06182f]/10 hover:border-[#f57e20]/50 shadow-xs'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-[#f57e20]'
                      }`}
                    />
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-COLUMN RESPONSIVE BALANCED GRID (1 col mobile, 2 col tablet, 3 col desktop) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col cursor-pointer"
              >
                {/* Full-card Clickable Link Overlay */}
                <Link href="/contact" className="absolute inset-0 z-20" aria-label={`View ${project.title}`}>
                  <span className="sr-only">View Case Study</span>
                </Link>

                {/* Top Device Mockup Image */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#071A35] shadow-[0_10px_30px_rgba(7,26,53,0.08)]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out select-none"
                  />
                </div>

                {/* Overlapping White Floating Card */}
                <div className="relative z-10 -mt-12 mx-4 sm:mx-6 bg-white rounded-tl-[36px] rounded-tr-2xl rounded-b-2xl px-5 py-5 shadow-[0_14px_35px_rgba(7,26,53,0.09)] border border-slate-100 text-center group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_rgba(7,26,53,0.14)] transition-all duration-300">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#071A35] leading-snug group-hover:text-[#f57e20] transition-colors duration-300 line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="font-body text-slate-500 text-xs sm:text-[13px] leading-relaxed mt-1.5 line-clamp-2">
                    {project.tech.join(', ')}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
