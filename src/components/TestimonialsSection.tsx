import React, { useState } from 'react';
import { Star, Quote, Sparkles, ChevronLeft, ChevronRight, UserCheck } from 'lucide-react';
import { testimonials } from '../data/schoolData';

export const TestimonialsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setActiveIdx((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full text-xs font-bold text-amber-950 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Community Voices</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Parent & Alumni <span className="text-rose-900">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Discover why generations of families place their unwavering trust in Sacred Heart School for their children’s character and academic formation.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((test, idx) => (
            <div
              key={test.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* Rating stars & Quote icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-rose-100 group-hover:text-rose-200 transition-colors" />
                </div>

                {/* Highlight Quote */}
                <h3 className="font-playfair text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {test.quote}
                </h3>

                {/* Full story */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {test.story}
                </p>
              </div>

              {/* Author Profile */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3.5">
                <img
                  src={test.avatar}
                  alt={test.authorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-playfair font-bold text-sm text-slate-900">
                      {test.authorName}
                    </h4>
                    <span className="text-[10px] font-bold bg-rose-100 text-rose-900 px-2 py-0.2 rounded-full">
                      {test.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{test.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
