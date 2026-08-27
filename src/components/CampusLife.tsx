import React, { useState } from 'react';
import {
  Shield,
  Sparkles,
  Users,
  Feather,
  Cpu,
  Leaf,
  Music,
  Clock,
  CheckCircle2,
  Trophy,
  Award,
  Sun,
  Flame
} from 'lucide-react';
import { houseSystems, schoolClubs } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

const clubIconMap: Record<string, React.ElementType> = {
  Cpu,
  Feather,
  Leaf,
  Music
};

export const CampusLife: React.FC = () => {
  const { config } = useSchool();
  const [activeHouseTab, setActiveHouseTab] = useState<string>(houseSystems[0].id);

  const dailySchedule = [
    { time: '07:30 AM – 07:45 AM', activity: 'Arrival & Morning Reflection / General Assembly', icon: Sun },
    { time: '07:45 AM – 10:15 AM', activity: 'Academic Period Block 1 (Core Disciplines & STEM Labs)', icon: Sparkles },
    { time: '10:15 AM – 10:45 AM', activity: 'Nutrition & Social Interaction Break', icon: Clock },
    { time: '10:45 AM – 12:45 PM', activity: 'Academic Period Block 2 (Languages & Visual Arts)', icon: Sparkles },
    { time: '12:45 PM – 01:30 PM', activity: 'House Activities, Athletics & Club Sessions', icon: Trophy },
    { time: '01:30 PM', activity: 'School Dispersal & Supervised GPS Transport Boarding', icon: Shield }
  ];

  return (
    <section id="campus-life" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-900/80 border border-rose-600/60 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300 uppercase tracking-widest">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Student Life & Culture</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Vibrant <span className="text-amber-400">Campus Life</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-700 via-amber-400 to-rose-700 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Beyond academic excellence, Sacred Heart School pulsates with dynamic house traditions, creative student clubs, leadership opportunities, and lifelong friendships.
          </p>
        </div>

        {/* 1. Four Houses System Showcase */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mb-2">
              The Four House Brotherhood & Sisterhood
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
              Every student belongs to one of four historic houses, competing throughout the year in academics, debates, sports, and cultural festivals for the coveted Sacred Heart Cock House Trophy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {houseSystems.map((house) => (
              <div
                key={house.id}
                className="bg-slate-950/80 rounded-3xl p-6 border border-slate-800 hover:border-amber-400/60 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* House Emblem & Color Pill */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${house.accentBg} text-white flex items-center justify-center font-black shadow-md border border-white/20`}>
                      <Shield className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${house.textColor} bg-white/10`}>
                      {house.colorName}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-cinzel text-xl font-bold text-white mb-1">
                      {house.name}
                    </h4>
                    <p className="text-xs text-amber-300 font-semibold italic">
                      “{house.motto}”
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {house.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Guiding Virtue: <strong className="text-white">{house.virtue}</strong></span>
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Student Clubs & Societies */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mb-2">
              Co-Curricular Clubs & Societies
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Empowering students to pursue passions outside textbooks through weekly guild sessions, peer mentorship, and competitive expos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolClubs.map((club) => {
              const IconComp = clubIconMap[club.icon] || Sparkles;
              return (
                <div
                  key={club.id}
                  className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-slate-700/80 shadow-md space-y-4 hover:border-amber-400/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">
                      {club.category}
                    </span>
                    <h4 className="font-playfair text-lg font-bold text-white mt-0.5">
                      {club.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {club.description}
                  </p>
                  <div className="space-y-1.5 pt-2 border-t border-slate-700/60">
                    {club.activities.slice(0, 2).map((act, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3 h-3 text-amber-400 flex-shrink-0" />
                        <span className="truncate">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. A Day in the Life (Daily Schedule) */}
        <div className="bg-slate-950/90 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white mb-2">
              A Day in the Life at Sacred Heart
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              A balanced rhythm of intellectual rigour, physical vibrancy, spiritual reflection, and creative recreation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailySchedule.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-rose-950 border border-rose-700 text-amber-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-amber-400">
                      {item.time}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5">
                      {item.activity}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
