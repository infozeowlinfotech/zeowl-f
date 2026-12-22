'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const servicesCapabilities = [
  {
    id: '01',
    category: 'FULL-STACK WEB',
    title: 'Custom Web & SaaS Platforms',
    shortTitle: 'Web Development',
    tagline: 'Lightning speed, zero-downtime reliability, and scalable architectures.',
    description: 'We build enterprise-grade web applications, dynamic portals, and high-velocity SaaS products using Next.js, React, Node, and Python. Every platform is optimized for sub-second page loads, tight security, and high user conversion.',
    deliverables: [
      'Bespoke Next.js & React Architectures',
      'Microservices & REST / GraphQL APIs',
      'High-Concurrency Database Optimization',
      'Automated CI/CD & Cloud Infrastructure'
    ],
    metric: '99.9%',
    metricLabel: 'Performance & Uptime',
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'AWS'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    link: '/services/web-development',
  },
  {
    id: '02',
    category: 'NATIVE & HYBRID',
    title: 'Cross-Platform Mobile Apps',
    shortTitle: 'App Development',
    tagline: 'Native performance on iOS & Android with single-codebase efficiency.',
    description: 'From intuitive consumer apps to mission-critical business mobile solutions, we craft fluid mobile experiences with seamless offline caching, background sync, biometrics, and push notifications.',
    deliverables: [
      'iOS & Android Cross-Platform Apps',
      'Real-Time WebSockets & Push Services',
      'Apple Pay / Google Pay & In-App Purchases',
      'App Store Optimization & Submissions'
    ],
    metric: '60 FPS',
    metricLabel: 'Fluid Motion Parity',
    tags: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    link: '/services/app-development',
  },
  {
    id: '03',
    category: 'AUTOMATION & AGENTS',
    title: 'Autonomous AI & Workflow Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Eliminate repetitive friction and operate your business 24/7.',
    description: 'We engineer custom autonomous AI workflows, self-hosted n8n pipelines, and intelligent multi-agent systems that connect your CRM, communications, and database without costly human intervention.',
    deliverables: [
      'Self-Hosted High-Availability n8n Flows',
      'Autonomous Multi-Agent AI Pipelines',
      'Vector Memory & Custom RAG Knowledge Bases',
      'Automated Self-Healing Error Fallbacks'
    ],
    metric: '120k+',
    metricLabel: 'Ops Hours Saved',
    tags: ['n8n', 'OpenAI', 'LangChain', 'Python', 'Webhooks'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      </svg>
    ),
    link: '/services/ai-automation',
  },
  {
    id: '04',
    category: 'PRODUCT DESIGN',
    title: 'Human-Centered UI/UX & Prototypes',
    shortTitle: 'UI/UX Design',
    tagline: 'Designs that convert visitors into passionate brand advocates.',
    description: 'We turn convoluted user journeys into effortless interactive masterpieces. Every layout, typography scale, and micro-interaction is engineered through extensive behavioral user testing and precision UI kits.',
    deliverables: [
      'Comprehensive Design Systems in Figma',
      'Clickable High-Fidelity Prototypes',
      'User Journey & Conversion Rate Optimization',
      'Responsive Mobile-First UI Libraries'
    ],
    metric: '+64%',
    metricLabel: 'User Retention Lift',
    tags: ['Figma', 'Prototyping', 'Design Systems', 'UX Research'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 5-3-3L3 14l-1 5 5-1L19 6Z" />
        <path d="m15 2 3 3" />
      </svg>
    ),
    link: '/services/ui-ux-design',
  },
  {
    id: '05',
    category: 'GROWTH & REVENUE',
    title: 'Data-Driven Digital Marketing & SEO',
    shortTitle: 'Digital Marketing',
    tagline: 'Predictable qualified acquisition pipelines with verified ROI.',
    description: 'We combine technical SEO, content authority syndication, and high-converting paid funnel strategies to drive qualified inbound pipeline rather than vanity impressions.',
    deliverables: [
      'Technical SEO & Core Web Vitals Audits',
      'High-Intent Paid Acquisition Funnels',
      'Conversion-Optimized Landing Page Systems',
      'Multi-Channel Performance Attribution'
    ],
    metric: '3.4x',
    metricLabel: 'Average ROAS Lift',
    tags: ['Technical SEO', 'Google Ads', 'Meta ABM', 'Analytics'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    ),
    link: '/services/digital-marketing',
  },
  {
    id: '06',
    category: 'ENTERPRISE TECH',
    title: 'Custom Software & Enterprise Solutions',
    shortTitle: 'Custom Software',
    tagline: 'Tailor-made software to solve complex operational challenges.',
    description: 'When off-the-shelf software falls short, we engineer proprietary multi-tenant software, legacy cloud migrations, and customized ERP/CRM systems architected around your exact business logic.',
    deliverables: [
      'Tailored ERP & CRM Internal Platforms',
      'Legacy Modernization & Cloud Migrations',
      'Third-Party API & Payment Gateways',
      'Enterprise Role-Based Access Security'
    ],
    metric: '100%',
    metricLabel: 'On-Spec Delivery',
    tags: ['Enterprise', 'Docker', 'Kubernetes', 'Security', 'SaaS'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21 16-9 5-9-5" />
        <path d="m21 12-9 5-9-5" />
        <path d="m21 8-9 5-9-5" />
      </svg>
    ),
    link: '/services/software-development',
  },
];

export default function WhyZeowl() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = servicesCapabilities[activeIdx];

  return (
    <section id="why-zeowl" className="relative w-full bg-white text-[#071A35] py-20 sm:py-24 lg:py-28 font-sans overflow-hidden border-t border-[#EEF1F4]">
      
      {/* Decorative clean ambient glows */}
      <div className="absolute top-1/3 left-[-100px] w-[500px] h-[500px] bg-[#FF7A18]/[0.03] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-[-100px] w-[500px] h-[500px] bg-[#FF7A18]/[0.02] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[88rem] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10">

        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#FF7A18] rounded-full" />
            <span className="text-[#FF7A18] uppercase text-xs sm:text-sm font-bold tracking-[0.16em] font-mono">
              WHY CHOOSE ZEOWL INFOTECH
            </span>
            <div className="w-8 h-[2px] bg-[#FF7A18] rounded-full" />
          </div>

          <h2 className="font-black tracking-tight leading-[1.08] text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#071A35] mb-5">
            Built for Results.{' '}
            <span className="text-[#FF7A18] inline-block">Designed for Growth.</span>
          </h2>

          <p className="text-[#566579] text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            We don't just deliver code—we engineer end-to-end digital capabilities across all core verticals to give ambitious companies a competitive unfair advantage.
          </p>
        </div>

        {/* UNIQUE MODERN INTERACTIVE SERVICES HUB (White Glassmorphic Architecture) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: 6 Service Capability Navigation Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
            {servicesCapabilities.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group relative rounded-2xl p-3.5 sm:p-4 transition-all duration-300 cursor-pointer border flex items-center justify-between
                    ${isSelected
                      ? 'bg-gradient-to-r from-orange-50/50 via-white to-white border-[#FF7A18] shadow-[0_8px_24px_rgba(255,122,24,0.12)] translate-x-1 sm:translate-x-2'
                      : 'bg-[#FCFBF9] border-[#EEF1F4] hover:bg-white hover:border-gray-300 shadow-xs'
                    }
                  `}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Icon container */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0
                      ${isSelected
                        ? 'bg-[#FF7A18] text-white shadow-md shadow-[#FF7A18]/25 scale-105'
                        : 'bg-white text-[#071A35] border border-[#EEF1F4] group-hover:text-[#FF7A18] group-hover:border-[#FF7A18]/40'
                      }
                    `}>
                      {item.icon}
                    </div>

                    {/* Text preview */}
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[10px] font-mono font-bold tracking-wider ${isSelected ? 'text-[#FF7A18]' : 'text-gray-400'}`}>
                          {item.id}
                        </span>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-gray-400">
                          {item.category}
                        </span>
                      </div>
                      <h3 className={`text-sm sm:text-[15px] font-bold leading-snug transition-colors ${isSelected ? 'text-[#071A35]' : 'text-[#071A35]/80 group-hover:text-[#FF7A18]'}`}>
                        {item.shortTitle}
                      </h3>
                    </div>
                  </div>

                  {/* Indicator Arrow */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isSelected ? 'bg-[#FF7A18] text-white translate-x-0 opacity-100 shadow-sm' : 'text-gray-300 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Rich Dynamic Details Cockpit in White Theme */}
          <div className="lg:col-span-7 bg-[#FCFBF9] rounded-[28px] border border-[#EEF1F4] p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(7,26,53,0.04)] relative overflow-hidden flex flex-col justify-between">
            
            {/* Top Right Background Watermark Number */}
            <div className="absolute top-2 right-6 font-mono font-black text-[9rem] leading-none text-[#EEF1F4]/70 select-none pointer-events-none -z-0">
              {activeService.id}
            </div>

            <div className="relative z-10">
              {/* Category pill & Metric badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3E8] border border-[#FF7A18]/20 text-[#FF7A18] text-xs font-bold font-mono tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A18] animate-pulse" />
                  {activeService.category}
                </span>

                <div className="inline-flex items-baseline gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#EEF1F4] shadow-xs">
                  <span className="text-[#FF7A18] font-black text-sm font-mono">
                    {activeService.metric}
                  </span>
                  <span className="text-[#566579] font-semibold text-xs">
                    {activeService.metricLabel}
                  </span>
                </div>
              </div>

              {/* Service Detailed Heading */}
              <h3 className="text-2xl sm:text-3xl font-black text-[#071A35] mb-2 tracking-tight">
                {activeService.title}
              </h3>

              {/* Tagline */}
              <p className="text-[#FF7A18] text-sm sm:text-[15px] font-semibold mb-4">
                "{activeService.tagline}"
              </p>

              {/* Deep descriptive copy */}
              <p className="text-[#566579] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {activeService.description}
              </p>

              {/* Deliverables Checklist (2-Column Grid) */}
              <div className="mb-6 pt-5 border-t border-[#EEF1F4]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#071A35] mb-3">
                  Core Engineering Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeService.deliverables.map((d, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#071A35]/90 font-medium">
                      <div className="w-4.5 h-4.5 rounded-full bg-[#FF7A18] text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold shadow-xs">
                        ✓
                      </div>
                      <span className="leading-snug">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#566579] mr-1">
                  Stack:
                </span>
                {activeService.tags.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-[#EEF1F4] text-[#071A35] font-semibold text-xs shadow-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions: Explore Service button + Start consultation */}
            <div className="relative z-10 pt-5 border-t border-[#EEF1F4] flex flex-wrap items-center justify-between gap-4">
              <Link
                href={activeService.link}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF7A18] hover:bg-[#071A35] text-white font-bold text-sm rounded-full shadow-md shadow-[#FF7A18]/20 transition-all duration-300 group"
              >
                <span>Explore {activeService.shortTitle}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>

              <Link
                href="/contact"
                className="text-xs sm:text-sm font-bold text-[#071A35] hover:text-[#FF7A18] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Discuss Your Project</span>
                <span>↗</span>
              </Link>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
