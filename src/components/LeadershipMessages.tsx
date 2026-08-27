import React, { useState } from 'react';
import { Quote, Sparkles, X, ChevronRight, Award, GraduationCap } from 'lucide-react';
import { leadershipMessages } from '../data/schoolData';
import { LeadershipMessage } from '../types';

export const LeadershipMessages: React.FC = () => {
  const [selectedLeader, setSelectedLeader] = useState<LeadershipMessage | null>(null);

  return (
    <section className="py-20 bg-white relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full text-xs font-bold text-amber-950 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Guiding Vision</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Messages from <span className="text-rose-900">Leadership</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base">
            Words of wisdom, mentorship, and vision from the guiding minds charting the pedagogical course of Sacred Heart School.
          </p>
        </div>

        {/* 2-Column Leadership Cards (Principal & Director) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {leadershipMessages.map((leader, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-slate-50 to-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Corner Badge */}
              <div className="absolute top-6 right-6">
                <span className="bg-rose-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  {leader.role}’s Desk
                </span>
              </div>

              <div>
                {/* Leader Profile Header */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shadow-md border-2 border-amber-500/60 flex-shrink-0">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-amber-500 text-slate-950 p-1.5 rounded-lg shadow-sm">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="text-center sm:text-left space-y-1">
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-slate-900">
                      {leader.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-rose-900">
                      {leader.designation}
                    </p>
                    <p className="text-xs text-slate-500">
                      {leader.qualifications}
                    </p>
                  </div>
                </div>

                {/* Quote Box */}
                <div className="bg-rose-50/70 border-l-4 border-rose-900 rounded-r-xl p-4 mb-6 relative">
                  <Quote className="w-8 h-8 text-rose-200 absolute -top-2 right-2 -z-0 pointer-events-none" />
                  <p className="font-playfair italic text-sm sm:text-base text-slate-800 relative z-10 leading-relaxed font-medium">
                    {leader.quote}
                  </p>
                </div>

                {/* Excerpt */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {leader.shortExcerpt}
                </p>
              </div>

              {/* Bottom Actions & Read Full Message Trigger */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div className="text-xs font-mono text-slate-400">
                  Sacred Heart Educational Council
                </div>
                <button
                  onClick={() => setSelectedLeader(leader)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-rose-900 hover:text-rose-700 bg-rose-100/60 hover:bg-rose-100 px-4 py-2 rounded-lg transition-all cursor-pointer"
                >
                  <span>Read Full Address</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Message Lightbox Modal */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedLeader(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-slate-100">
              <img
                src={selectedLeader.image}
                alt={selectedLeader.name}
                className="w-16 h-16 rounded-xl object-cover border border-amber-400"
              />
              <div>
                <span className="text-[11px] font-bold text-rose-900 uppercase tracking-widest">
                  {selectedLeader.role}’s Full Message
                </span>
                <h3 className="font-playfair text-xl sm:text-2xl font-bold text-slate-900">
                  {selectedLeader.name}
                </h3>
                <p className="text-xs text-slate-500">{selectedLeader.qualifications}</p>
              </div>
            </div>

            {/* Quote banner */}
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 mb-6 italic text-slate-800 text-sm font-playfair">
              {selectedLeader.quote}
            </div>

            {/* Full Message Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
              {selectedLeader.fullMessage.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Formal Signature */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Issued for the Academic Session 2026–27
              </div>
              <div className="text-right">
                <div className="font-playfair font-bold text-rose-950 text-sm">
                  {selectedLeader.name}
                </div>
                <div className="text-xs text-slate-500">{selectedLeader.designation}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
