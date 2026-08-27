import React, { useState } from 'react';
import {
  Compass,
  Target,
  HeartHandshake,
  Award,
  BookOpen,
  Sparkles,
  CheckCircle,
  Clock,
  MapPin,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const AboutSection: React.FC = () => {
  const { config, setIsProspectusModalOpen } = useSchool();
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'ethos'>('vision');

  const ethosPillars = [
    {
      title: 'Intellectual Acumen',
      desc: 'Fostering deep analytical inquiry, scientific curiosity, and independent creative problem-solving skills.',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-800'
    },
    {
      title: 'Moral Integrity & Empathy',
      desc: 'Inculcating unshakeable honesty, spiritual grounding, humility, and active compassion for the underprivileged.',
      icon: HeartHandshake,
      color: 'from-rose-600 to-rose-900'
    },
    {
      title: 'Leadership & Resilience',
      desc: 'Building courageous, visionary leaders who remain undaunted by obstacles and take ownership of their future.',
      icon: Compass,
      color: 'from-amber-500 to-amber-700'
    },
    {
      title: 'Global Environmental Stewardship',
      desc: 'Developing environmentally conscious citizens dedicated to sustainable living, social justice, and national progress.',
      icon: Target,
      color: 'from-emerald-600 to-emerald-900'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden font-sans">
      {/* Background subtle accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100/80 border border-rose-200 px-3 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Legacy & Heritage</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            About <span className="text-rose-900">{config.name}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed">
            Established in {config.establishedYear}, {config.name} has been a cornerstone of quality education in {config.city}, {config.state}—shaping generations of enlightened scholars, thinkers, and nation builders.
          </p>
        </div>

        {/* Two Column Narrative & Campus Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          {/* Left Column: Rich Narrative & Tabs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900">
                A Beacon of Academic Distinction & Spiritual Humanism
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Sacred Heart School was founded with a profound commitment to providing an inclusive, child-centered educational environment that merges traditional Indian moral ethos with contemporary global standards.
              </p>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Under the guidance of the Central Board of Secondary Education (CBSE), we offer a progressive educational continuum from Nursery through Grade XII across Science, Commerce, and Humanities streams. Our campus is not merely a collection of classrooms, but a vibrant ecosystem where curiosity is celebrated and every student discovers their true calling.
              </p>
            </div>

            {/* Vision / Mission / Ethos Switcher */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex border-b border-slate-200 gap-4">
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`pb-3 font-semibold text-sm transition-colors relative cursor-pointer ${
                    activeTab === 'vision' ? 'text-rose-900 font-bold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Our Vision
                  {activeTab === 'vision' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-900 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`pb-3 font-semibold text-sm transition-colors relative cursor-pointer ${
                    activeTab === 'mission' ? 'text-rose-900 font-bold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Our Mission
                  {activeTab === 'mission' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-900 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('ethos')}
                  className={`pb-3 font-semibold text-sm transition-colors relative cursor-pointer ${
                    activeTab === 'ethos' ? 'text-rose-900 font-bold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Core Ethos
                  {activeTab === 'ethos' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-900 rounded-full" />
                  )}
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="pt-2 text-sm text-slate-700 leading-relaxed min-h-[100px]">
                {activeTab === 'vision' && (
                  <div className="space-y-2 animate-fade-in">
                    <p className="font-medium text-slate-900">
                      “To be a globally admired center of holistic education that nurtures intellectually astute, morally upright, emotionally resilient, and socially proactive global leaders.”
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-slate-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Fostering 21st-century critical thinking</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Rootedness in universal ethical values</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeTab === 'mission' && (
                  <div className="space-y-2 animate-fade-in">
                    <p className="font-medium text-slate-900">
                      “To impart transformative education combining scientific rigor, aesthetic refinement, spiritual awareness, and community service through state-of-the-art facilities and compassionate mentorship.”
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-slate-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>100% Student-centric experiential pedagogy</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Equitable opportunity for every learner</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeTab === 'ethos' && (
                  <div className="space-y-2 animate-fade-in">
                    <p className="font-medium text-slate-900">
                      “<span className="font-cinzel text-rose-950 font-bold">{config.subMotto}</span> – Virtue and Knowledge form the twin pillars upon which character and human dignity are constructed.”
                    </p>
                    <p className="text-xs text-slate-600">
                      Every morning assembly, classroom lesson, and sports field interaction at Sacred Heart is imbued with mutual respect, secular harmony, discipline, and joyful camaraderie.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Action row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setIsProspectusModalOpen(true)}
                className="inline-flex items-center gap-2 bg-rose-900 hover:bg-rose-950 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm cursor-pointer"
              >
                <span>Download Institutional Prospectus</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
              <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                <MapPin className="w-4 h-4 text-rose-900" />
                <span>{config.city}, {config.state}, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Institutional Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80"
                  alt="Sacred Heart School Campus Building"
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-2">
                  <span className="text-[11px] font-mono text-amber-400 uppercase tracking-widest font-semibold">
                    Campus Infrastructure
                  </span>
                  <h4 className="font-cinzel text-lg font-bold">12.5 Acres of Lush Eco-Friendly Greenery</h4>
                </div>
              </div>

              {/* Floating Floating Stat Badge */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-slate-900 text-white p-4 rounded-xl shadow-xl border border-amber-500/40 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold font-cinzel text-amber-400">40+ Yrs</div>
                    <div className="text-[10px] text-slate-300 font-medium uppercase tracking-tight">
                      Pedagogical Trust
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating CBSE Recognition Badge */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-rose-950 text-white p-3.5 rounded-xl shadow-lg border border-amber-400/40 text-center max-w-[160px]">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                  CBSE Affiliated
                </span>
                <span className="text-xs font-semibold text-slate-200">
                  Nursery to XII Co-Ed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ethosPillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} text-white flex items-center justify-center shadow-md`}>
                    <IconComp className="w-6 h-6 text-amber-300" />
                  </div>
                  <h4 className="font-playfair text-lg font-bold text-slate-900">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-rose-900 font-semibold">
                  <span>Core Pillar 0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
