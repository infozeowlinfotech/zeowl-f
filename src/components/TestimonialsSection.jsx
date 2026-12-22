'use client';
import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Star,
  Quote,
  FileText,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Headphones,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { fetchTestimonials } from '@/lib/api';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const defaultTestimonialsCards = [
  {
    id: 1,
    tag: 'ENTERPRISE SAAS CLIENT',
    quote: 'The transaction engine isn’t just about processing speed, but engineering pure customer trust.',
    rating: 4.9,
    name: 'Alexander Hayes',
    role: 'CTO, FinVibe Technologies',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    initials: 'AH',
    bgTint: 'from-orange-50/50 via-rose-50/30 to-amber-50/40',
  },
  {
    id: 2,
    tag: 'TELEHEALTH & AI PARTNER',
    quote: 'In digital healthcare, our platform isn’t just code; they crafted a guardian of patient care.',
    rating: 4.8,
    name: 'Dr. Elena Rostova',
    role: 'Chief Medical Officer, Nova Health',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    initials: 'ER',
    bgTint: 'from-blue-50/50 via-teal-50/30 to-emerald-50/30',
  },
  {
    id: 3,
    tag: 'AUTOMATION & AGENTIC AI',
    quote: 'Trust isn’t given; it’s earned. And Zeowl didn’t just earn our trust, but our highest engineering admiration.',
    rating: 5.0,
    name: 'Marcus Vance',
    role: 'VP Engineering, AutomateIQ Solutions',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    initials: 'MV',
    bgTint: 'from-amber-50/40 via-orange-50/30 to-rose-50/40',
  },
  {
    id: 4,
    tag: 'ENTERPRISE REAL ESTATE',
    quote: 'Our client portal isn’t just about property listings; it’s about elevating real human dreams.',
    rating: 4.9,
    name: 'Priya Shah',
    role: 'Managing Director, Meridian Estates',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    initials: 'PS',
    bgTint: 'from-purple-50/40 via-pink-50/30 to-orange-50/30',
  },
  {
    id: 5,
    tag: 'CONSTRUCTION TECH PORTAL',
    quote: 'Zeowl engineered our workflows with relentless precision. Truly transformative execution on every front.',
    rating: 5.0,
    name: 'Jay Patel',
    role: 'Founder, Patel Construction Group',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    initials: 'JP',
    bgTint: 'from-sky-50/40 via-indigo-50/30 to-blue-50/40',
  },
  {
    id: 6,
    tag: 'CREATOR ECONOMY SAAS',
    quote: 'Exceptional creative architecture, intuitive design, and immaculate attention to detail throughout.',
    rating: 4.9,
    name: 'Karan Desai',
    role: 'CEO, Digital Creators Hub',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    initials: 'KD',
    bgTint: 'from-emerald-50/40 via-teal-50/30 to-cyan-50/40',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const [testimonials, setTestimonials] = useState(defaultTestimonialsCards);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [isDocHovered, setIsDocHovered] = useState(false);
  const sliderRef = useRef(null);

  // Next / Previous navigation for testimonials cards
  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Next / Previous navigation for the verified PDF showcase section
  const handlePrevDoc = () => {
    setActiveDocIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNextDoc = () => {
    setActiveDocIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  // Auto-advance for the showcase section (pauses when user hovers)
  useEffect(() => {
    if (!testimonials || testimonials.length <= 1 || isDocHovered) return;
    const timer = setInterval(() => {
      setActiveDocIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [testimonials, isDocHovered]);

  // Auto-scroll when activeSlide changes
  useEffect(() => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cardEl = container.children[activeSlide];
      if (cardEl) {
        cardEl.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }
  }, [activeSlide]);

  // Resolve valid PDF URL for previews and downloads
  const resolvePdfUrl = (item) => {
    const rawPdf = item?.pdf_url || item?.pdf;
    if (!rawPdf) return '/testimonials/zeowl-testimonials.pdf';
    if (
      rawPdf.startsWith('http://') ||
      rawPdf.startsWith('https://') ||
      rawPdf.startsWith('/')
    ) {
      return rawPdf;
    }
    return `http://127.0.0.1:8080/storage/${rawPdf}`;
  };

  const totalTestimonials = testimonials.length;
  const currentTestimonial =
    testimonials[activeDocIndex] || testimonials[0] || defaultTestimonialsCards[0];
  const currentPdfUrl = resolvePdfUrl(currentTestimonial);

  // Fetch dynamic testimonials from Laravel API with fallback to static cards
  useEffect(() => {
    let isMounted = true;
    async function loadTestimonials() {
      try {
        const apiData = await fetchTestimonials();
        if (isMounted && apiData && Array.isArray(apiData) && apiData.length > 0) {
          const tints = [
            'from-orange-50/50 via-rose-50/30 to-amber-50/40',
            'from-blue-50/50 via-teal-50/30 to-emerald-50/30',
            'from-amber-50/40 via-orange-50/30 to-rose-50/40',
            'from-purple-50/40 via-pink-50/30 to-orange-50/30',
            'from-sky-50/40 via-indigo-50/30 to-blue-50/40',
            'from-emerald-50/40 via-teal-50/30 to-cyan-50/40',
          ];
          const sampleAvatars = [
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
          ];
          const mapped = apiData.map((item, index) => {
            const clientName = item.name || item.client_name || 'Client';
            const initials = clientName
              ? clientName
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)
              : 'CL';
            const desigParts = [item.role || item.client_role, item.company, item.designation]
              .filter(Boolean);
            const role = desigParts.length > 0 ? desigParts.join(', ') : 'Verified Client';
            const tag = (item.project_name || item.company || 'CLIENT VERIFIED').toUpperCase();
            return {
              id: item.id || index + 1,
              tag,
              quote: item.content || item.review || item.quote || '',
              rating: item.rating ? Number(item.rating) : 5.0,
              name: clientName,
              role,
              avatar: item.avatar_url || sampleAvatars[index % sampleAvatars.length],
              initials,
              bgTint: tints[index % tints.length],
              pdf: item.pdf_url || item.pdf || null,
            };
          });
          setTestimonials(mapped);
        }
      } catch (err) {
        // Fallback remains in place
      }
    }
    loadTestimonials();
    return () => {
      isMounted = false;
    };
  }, []);

  // Ensure ScrollTrigger and Lenis positions stay accurate after hydration
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      if (typeof window !== 'undefined' && window.lenis) {
        window.lenis.resize();
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [testimonials]);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const isMobile = window.innerWidth < 768;

      // 1. CLIENT TESTIMONIAL CARDS SCROLL ENTRANCE
      gsap.from('[data-testi-card-header]', {
        opacity: 0,
        y: 25,
        duration: 0.5,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-testi-card-header]',
          start: 'top 92%',
          once: true,
        },
      });

      gsap.from('[data-testi-marquee-container]', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-testi-marquee-container]',
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="testimonials-section relative w-full bg-[#FFFFFF] overflow-hidden font-sans text-[#071A36]"
    >
      {/* ======================================================== */}
      {/* CLIENT TESTIMONIALS & PDF SHOWCASE                       */}
      {/* ======================================================== */}
      <div className="testimonials-container max-w-[1450px] w-[92%] mx-auto relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
        {/* PART 2: CLIENT TESTIMONIALS (What Our Clients Say) */}
        <div id="testimonials-cards">
          {/* Section Header */}
          <div
            data-testi-card-header
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <div className="w-6 h-[2px] bg-[#FF7A00] rounded-full" />
              <span className="text-[#FF7A00] uppercase text-[13px] font-bold tracking-[0.12em] font-mono">
                CLIENT TESTIMONIALS
              </span>
              <div className="w-6 h-[2px] bg-[#FF7A00] rounded-full" />
            </div>

            {/* Heading: "What Our" (Dark Navy) + "Clients Say" (Orange) */}
            <h3 className="text-[#071A36] text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-tight leading-[1.1] mb-4">
              What Our <span className="text-[#FF7A00]">Clients Say</span>
            </h3>

            {/* Description */}
            <p className="text-[#64748B] text-[15.5px] sm:text-[17px] leading-[1.6] font-normal">
              Read genuine feedback and experiences from the businesses and clients
              we've worked with.
            </p>
          </div>

          {/* Modern Minimalist Testimonials Carousel matching design */}
          <div
            data-testi-marquee-container
            className="relative w-full py-4 -my-4"
          >
            {/* Scrollable Cards Track */}
            <div
              ref={sliderRef}
              className="flex gap-5 sm:gap-6 items-stretch overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-4 sm:px-6 py-4"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {testimonials.map((card, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div
                    key={card.id || idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`relative w-[290px] sm:w-[350px] md:w-[380px] shrink-0 snap-center rounded-[32px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden ${
                      isActive
                        ? `bg-white border-2 border-[#FF7A00]/40 shadow-[0_20px_50px_rgba(255,122,0,0.12)] -translate-y-1`
                        : `bg-[#FAFAFA] border border-neutral-200/70 hover:border-neutral-300 hover:bg-white shadow-[0_8px_25px_rgba(7,26,54,0.03)] hover:shadow-[0_15px_35px_rgba(7,26,54,0.06)]`
                    }`}
                  >
                    {/* Ambient subtle color aura on active/hover */}
                    <div
                      className={`absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none blur-3xl opacity-60 transition-opacity duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#FF7A00]/20 via-[#FFA84A]/15 to-transparent'
                          : 'bg-neutral-100/60'
                      }`}
                    />

                    {/* TOP: Category Eyebrow */}
                    <div className="relative z-10 mb-5">
                      <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-neutral-400 tracking-[0.14em] uppercase block">
                        {card.tag || 'VERIFIED CLIENT'}
                      </span>
                    </div>

                    {/* MIDDLE: Bold Quote statement + optional Star Rating */}
                    <div className="relative z-10 my-auto pb-4">
                      <p className="font-bold text-[#071A36] text-[17px] sm:text-[19px] leading-[1.38] tracking-tight mb-4">
                        {card.quote}
                      </p>

                      {/* Star Rating + Score */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center text-[#FF7A00] gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < Math.floor(card.rating || 5)
                                  ? 'fill-[#FF7A00] text-[#FF7A00]'
                                  : 'text-neutral-300 fill-neutral-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[13px] font-extrabold text-[#071A36] ml-1">
                          {Number(card.rating || 5).toFixed(1)}
                        </span>
                      </div>
                    </div>

                    {/* BOTTOM ROW: Client Info (Left) + Large Elegant Quote Mark (Right) */}
                    <div className="relative z-10 pt-5 border-t border-neutral-100 flex items-center justify-between">
                      {/* Client Avatar + Details */}
                      <div className="flex items-center gap-3 min-w-0 pr-3">
                        {card.avatar ? (
                          <img
                            src={card.avatar}
                            alt={card.name}
                            className="w-11 h-11 rounded-full object-cover ring-2 ring-[#FF7A00]/20 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#071A36] to-[#FF7A00] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                            {card.initials || 'CL'}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-[#071A36] text-[14px] sm:text-[15px] leading-tight truncate">
                            {card.name}
                          </h4>
                          <span className="text-[11px] sm:text-[12px] text-neutral-400 font-medium block truncate mt-0.5">
                            {card.role}
                          </span>
                        </div>
                      </div>

                      {/* Large Minimalist Double Quote Sign */}
                      <div className="shrink-0 text-neutral-900 select-none">
                        <svg
                          width="24"
                          height="20"
                          viewBox="0 0 24 20"
                          fill="currentColor"
                          className="text-[#071A36]/80 hover:text-[#FF7A00] transition-colors"
                        >
                          <path d="M9.6 0C5.3 1.8 2.4 5.9 2.4 10.8c0 1.5.3 2.9.9 4.1C1.2 16.5 0 18.2 0 20h6.8c0-3.1 1.7-6 4.4-7.5V0H9.6zm14.4 0c-4.3 1.8-7.2 5.9-7.2 10.8 0 1.5.3 2.9.9 4.1-2.1 1.6-3.3 3.3-3.3 5.1h6.8c0-3.1 1.7-6 4.4-7.5V0H24z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Bottom Controller: Counter (e.g. 2 / 6) + Slider Line + Prev/Next Arrows */}
            <div className="flex flex-col items-center justify-center mt-10 sm:mt-12">
              <div className="flex items-center gap-4 sm:gap-6">
                {/* Prev Arrow Button */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous Testimonial"
                  className="w-8 h-8 rounded-full border border-neutral-200 text-neutral-500 hover:text-[#071A36] hover:border-neutral-400 flex items-center justify-center transition-all bg-white hover:bg-neutral-50 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Counter & Progress bar */}
                <div className="flex flex-col items-center gap-1.5 min-w-[140px] sm:min-w-[180px]">
                  <span className="font-mono text-[13px] font-bold text-neutral-600">
                    {activeSlide + 1} / {testimonials.length}
                  </span>
                  {/* Subtle slider line */}
                  <div className="w-full h-[2.5px] bg-neutral-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#071A36] rounded-full transition-all duration-300"
                      style={{
                        width: `${((activeSlide + 1) / testimonials.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Next Arrow Button */}
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next Testimonial"
                  className="w-8 h-8 rounded-full border border-neutral-200 text-neutral-500 hover:text-[#071A36] hover:border-neutral-400 flex items-center justify-center transition-all bg-white hover:bg-neutral-50 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
