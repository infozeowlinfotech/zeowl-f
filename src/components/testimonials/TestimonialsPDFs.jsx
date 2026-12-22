'use client';

import React from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

const testimonialPdfs = [
  { id: 1, client: 'Handwriting Review', title: 'Client Handwritten Testimonial', file: '/handwriting.pdf' },
  { id: 2, client: 'Meridian Estates', title: 'Client Appreciation Letter', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 3, client: 'Digital Creators', title: 'Web Platform Audit & Feedback', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 4, client: 'Mehta Logistics', title: 'Enterprise Delivery Certificate', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 5, client: 'TechNova Solutions', title: 'Mobile App Launch Review', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 6, client: 'FinVibe SaaS', title: 'Q4 Engineering Testimonial', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 7, client: 'AutomateIQ', title: 'AI Pipeline Impact Report', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 8, client: 'Apex Retail', title: 'E-Commerce Migration Review', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 9, client: 'BlueWave Health', title: 'HIPAA Portal Sign-Off', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 10, client: 'UrbanNest Realty', title: 'UI/UX Redesign Feedback', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 11, client: 'Vertex Capital', title: 'Dashboard Analytics Review', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 12, client: 'GreenGrid Energy', title: 'IoT Telemetry Delivery', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 13, client: 'NovaEd Learning', title: 'LMS Platform Endorsement', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 14, client: 'SwiftCargo', title: 'Fleet Tracking App Review', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 15, client: 'Luxe Hospitality', title: 'Booking Engine Sign-Off', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 16, client: 'CloudScale Corp', title: 'DevOps & Cloud Review', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 17, client: 'Kinetix Fitness', title: 'iOS & Android App Feedback', file: '/testimonials/zeowl-testimonials.pdf' },
  { id: 18, client: 'Horizon Media', title: 'Digital Growth Case Sign-Off', file: '/testimonials/zeowl-testimonials.pdf' },
];

export default function TestimonialsPDFs() {
  return (
    <section className="relative w-full py-14 sm:py-20 bg-[#F8FAFC] border-t border-slate-100 font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[2px] bg-[#FF7A18]" />
              <span className="text-[#FF7A18] font-bold text-xs uppercase tracking-[0.22em]">
                VERIFIED DOCUMENTS
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-[#071A35] tracking-tight">
              Client Testimonial <span className="text-[#FF7A18]">PDFs</span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm sm:text-base max-w-md">
            Official signed client appreciation letters, project sign-offs, and verified feedback documents.
          </p>
        </div>

        {/* 6-Per-Line PDF First-Page Preview Grid (18 PDFs total = 3 rows of 6 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {testimonialPdfs.map((pdf) => (
            <a
              key={pdf.id}
              href={pdf.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-[0_16px_32px_rgba(7,26,53,0.12)] hover:border-[#FF7A18]/60 hover:-translate-y-1 transition-all duration-300"
            >
              {/* PDF First Page Preview Container (A4 Aspect Ratio) */}
              <div className="relative w-full aspect-[3/4] bg-slate-100 overflow-hidden border-b border-slate-100">
                <iframe
                  src={`${pdf.file}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                  title={`${pdf.client} - ${pdf.title}`}
                  className="w-full h-full border-0 pointer-events-none select-none scale-[1.02] origin-top"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#071A35]/0 group-hover:bg-[#071A35]/35 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF7A18] text-white text-xs font-bold shadow-lg">
                    Open PDF <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Verified Badge */}
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-emerald-100">
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                  PDF
                </span>
              </div>

              {/* Compact Footer Info */}
              <div className="p-3 bg-white">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF7A18] truncate">
                  {pdf.client}
                </p>
                <h3 className="text-xs font-bold text-[#071A35] leading-snug truncate mt-0.5 group-hover:text-[#FF7A18] transition-colors">
                  {pdf.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
