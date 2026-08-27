import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Compass,
  ShieldCheck,
  Cpu,
  Trophy,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Star
} from 'lucide-react';
import { whyChoosePillars } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  GraduationCap,
  Compass,
  ShieldCheck,
  Cpu,
  Trophy,
};

export const WhyChooseUs: React.FC = () => {
  const { setIsAdmissionModalOpen } = useSchool();
  const [activePillarId, setActivePillarId] = useState<string>(whyChoosePillars[0].id);

  const activePillar = whyChoosePillars.find((p) => p.id === activePillarId) || whyChoosePillars[0];
  const ActiveIcon = iconMap[activePillar.icon] || Sparkles;

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden font-sans">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-rose-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-900/60 border border-rose-700/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>The Sacred Heart Edge</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Why Choose <span className="text-amber-400">Our Institution?</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-700 via-amber-400 to-rose-700 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Six foundational pillars that make Sacred Heart School the foremost choice for discerning parents aspiring for the comprehensive growth of their children.
          </p>
        </div>

        {/* Interactive 6 Pillars Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left 6 Buttons List */}
          <div className="lg:col-span-5 space-y-3">
            {whyChoosePillars.map((pillar) => {
              const IconComp = iconMap[pillar.icon] || Sparkles;
              const isActive = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-950 to-slate-900 border-amber-400/80 shadow-lg shadow-rose-950/40 translate-x-2'
                      : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 font-bold'
                          : 'bg-slate-800 text-amber-400 group-hover:bg-slate-700'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-playfair font-bold text-base text-white">
                          {pillar.title}
                        </h4>
                        <span className="text-[10px] font-semibold text-amber-400/90 uppercase tracking-wider">
                          ({pillar.badge})
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'text-amber-400 translate-x-1' : 'text-slate-600 group-hover:text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Feature Showcase Card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/40 rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl space-y-6">
            {/* Header of Active Feature */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-md">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Pillar Highlight
                  </span>
                  <h3 className="font-cinzel text-2xl font-black text-white">
                    {activePillar.title}
                  </h3>
                </div>
              </div>

              {/* Stat Metric Pill */}
              <div className="bg-slate-800/90 border border-slate-700 px-4 py-2 rounded-xl text-center">
                <div className="font-cinzel font-black text-2xl text-amber-400">
                  {activePillar.statNumber}
                </div>
                <div className="text-[10px] text-slate-300 font-semibold uppercase tracking-tight">
                  {activePillar.statLabel}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {activePillar.description}
            </p>

            {/* Key Bullet Points */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Key Distinctive Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activePillar.bulletPoints.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-slate-800/60 p-3 rounded-xl border border-slate-700/50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-200 leading-snug">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA Box */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
                <Star className="w-4 h-4 fill-current text-amber-400" />
                <span>Empowering over 2,500+ successful alumni worldwide</span>
              </div>
              <button
                onClick={() => setIsAdmissionModalOpen(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                Apply for 2026–27 Admission
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
