import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Play,
  Download,
  ShieldCheck,
  Award,
  Users,
  Building,
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { heroSlides, quickStats } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

export const HeroSection: React.FC = () => {
  const {
    config,
    setIsAdmissionModalOpen,
    setIsProspectusModalOpen,
    setIsVideoTourOpen,
  } = useSchool();

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col justify-between bg-slate-950 text-white overflow-hidden pt-28 pb-12">
      {/* Background Image Slides with Smooth Dissolve */}
      {heroSlides.map((s, index) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url(${s.image})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            transition: 'transform 7s ease-out, opacity 1s ease-in-out',
          }}
        >
          {/* Multi-layer gradient overlays for contrast & brand palette */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-rose-950/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
          {/* Subtle Royal Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(#D4AF37 1.5px, transparent 1.5px)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>
      ))}

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 my-auto z-10 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Top Admission Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-900/90 to-rose-950/90 border border-amber-400/50 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 shadow-lg animate-fade-in">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="tracking-wide uppercase font-semibold">
              Admissions Open 2026–27 | Nursery to Grade XII
            </span>
          </div>

          {/* Main School Title with Royal Typography */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-10 bg-amber-400 rounded-full" />
              <p className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.25em] text-amber-300 font-semibold">
                Welcome to Excellence
              </p>
            </div>
            <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase leading-[1.1] drop-shadow-md">
              {config.name}
            </h1>
            <p className="font-playfair text-xl sm:text-2xl md:text-3xl text-amber-300/95 font-medium italic">
              “{config.motto}”
            </p>
          </div>

          {/* Subtitle & Descriptive paragraph */}
          <p className="font-sans text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed font-normal max-w-2xl text-shadow">
            Affiliated to {config.board}. A sanctuary of disciplined character building, academic brilliance, modern STEAM laboratories, and vibrant sports culture in {config.city}, {config.state}.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            {/* Primary Admission Button */}
            <button
              onClick={() => setIsAdmissionModalOpen(true)}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transform hover:-translate-y-0.5 transition-all flex items-center gap-2.5 group cursor-pointer"
            >
              <GraduationCap className="w-5 h-5 text-slate-950" />
              <span className="tracking-wide">Admission Enquiry</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Explore School */}
            <button
              onClick={() => handleScrollTo('about')}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 hover:border-amber-400/60 backdrop-blur-md shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>Explore School</span>
            </button>

            {/* Virtual Video Tour Trigger */}
            <button
              onClick={() => setIsVideoTourOpen(true)}
              className="px-4 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-amber-200 hover:text-white bg-rose-950/60 hover:bg-rose-900/70 border border-rose-800/60 backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-rose-700 text-white flex items-center justify-center shadow-xs">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span>Virtual Tour</span>
            </button>
          </div>

          {/* Quick bullet trust points */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>CBSE Curriculum</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Smart Classrooms</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Safe GPS Bus Fleet</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls & Indicators */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-8 bg-amber-400 shadow-sm'
                  : 'w-2 bg-slate-600 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
            className="p-2 rounded-full bg-slate-900/70 hover:bg-rose-900 border border-slate-700 hover:border-amber-400 text-white transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="p-2 rounded-full bg-slate-900/70 hover:bg-rose-900 border border-slate-700 hover:border-amber-400 text-white transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Quick Key Highlights Bar */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 -mb-6">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-950/20 border border-slate-200/80 p-4 sm:p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-slate-800">
          {quickStats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-rose-50/50 transition-colors border-b lg:border-b-0 lg:border-r last:border-r-0 border-slate-100"
            >
              <span className="font-cinzel font-black text-2xl sm:text-3xl text-rose-950">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
