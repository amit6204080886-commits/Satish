import React, { useState } from 'react';
import {
  Monitor,
  BookMarked,
  FlaskConical,
  Bot,
  Trophy,
  Music,
  Bus,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { schoolFacilities } from '../data/schoolData';
import { SchoolFacility } from '../types';

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  BookMarked,
  FlaskConical,
  Bot,
  Trophy,
  Music,
  Bus,
  HeartPulse
};

export const FacilitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedFacility, setSelectedFacility] = useState<SchoolFacility | null>(null);

  const categories = [
    { id: 'all', label: 'All Campus Facilities' },
    { id: 'academic', label: 'Academic & Labs' },
    { id: 'technology', label: 'Digital & AI' },
    { id: 'sports', label: 'Sports Complex' },
    { id: 'arts', label: 'Arts & Studios' },
    { id: 'wellness', label: 'Health & Transport' },
  ];

  const filteredFacilities =
    activeCategory === 'all'
      ? schoolFacilities
      : schoolFacilities.filter((f) => f.category === activeCategory);

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Infrastructure & Amenities</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            World-Class <span className="text-rose-900">Campus Facilities</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Spanning 12.5 acres of modern architecture and green open spaces, our infrastructure provides an enriching environment for academic, creative, and physical excellence.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-rose-950 text-amber-300 shadow-md border border-amber-400/40 -translate-y-0.5'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFacilities.map((facility) => {
            const IconComp = iconMap[facility.icon] || Sparkles;
            return (
              <div
                key={facility.id}
                className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image Banner */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Category Chip */}
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm border border-amber-400/40 text-amber-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {facility.specifications}
                  </div>

                  {/* Quick Expand Button */}
                  <button
                    onClick={() => setSelectedFacility(facility)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-rose-900 text-white transition-colors cursor-pointer"
                    title="View facility details"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white">
                    <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold truncate">
                      {facility.name}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-rose-900">
                      {facility.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {facility.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-2 pt-2">
                      {facility.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Read More Trigger */}
                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-500">
                      Sacred Heart Standards
                    </span>
                    <button
                      onClick={() => setSelectedFacility(facility)}
                      className="text-xs font-bold text-rose-900 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Explore Specs</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Facility Detail Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Image */}
            <div className="relative h-64 sm:h-72">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-rose-900 text-white p-2 rounded-full transition-colors cursor-pointer"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="bg-amber-400 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
                  {selectedFacility.specifications}
                </span>
                <h3 className="font-cinzel text-2xl sm:text-3xl font-bold mt-1">
                  {selectedFacility.name}
                </h3>
                <p className="text-xs text-amber-200">{selectedFacility.tagline}</p>
              </div>
            </div>

            {/* Modal Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Detailed Overview
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedFacility.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Infrastructure Features & Equipment
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedFacility.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Open for student campus visits on working days
                </span>
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="px-5 py-2 bg-rose-900 text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-rose-950 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
