import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  Trophy,
  PartyPopper,
  Flame,
  ChevronRight
} from 'lucide-react';
import { upcomingEvents } from '../data/schoolData';
import { SchoolEvent } from '../types';

export const EventsActivities: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  return (
    <section id="activities" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <PartyPopper className="w-3.5 h-3.5 text-amber-600" />
            <span>Celebrations & Milestones</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Events & <span className="text-rose-900">Activities</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A vibrant calendar packed with cultural galas, athletic championships, science symposia, and patriotic assemblies.
          </p>
        </div>

        {/* Featured Events 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Event Image Banner with Date Badge Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Floating Date Badge */}
                <div className="absolute top-4 left-4 bg-rose-950 text-white rounded-2xl p-2.5 text-center shadow-lg border border-amber-400/40 min-w-[58px]">
                  <span className="block font-cinzel font-black text-xl leading-none text-amber-400">
                    {event.day}
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-200 mt-0.5">
                    {event.month}
                  </span>
                </div>

                {/* Category Pill */}
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm text-amber-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-slate-700">
                  {event.category}
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-playfair text-lg font-bold line-clamp-1">
                    {event.title}
                  </h3>
                </div>
              </div>

              {/* Event Content Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-col gap-1 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 font-medium text-rose-900">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase text-amber-700 tracking-wider">
                    {event.dateStr}
                  </span>
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="text-xs font-bold text-rose-900 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Itinerary</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Annual Signature Event Highlight Box */}
        <div className="bg-gradient-to-r from-rose-950 via-slate-950 to-rose-950 rounded-3xl p-6 sm:p-10 text-white border border-amber-500/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Flagship Annual Celebration</span>
            </div>
            <h3 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              “TARANG” – The Grand Annual Cultural Fiesta
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Featuring over 1,500 student performers, symphony choirs, theatrical productions, folk dances of India, and exhibitions. Attended by distinguished state dignitaries, parents, and alumni.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <a
              href="#gallery"
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md"
            >
              Browse Event Photos
            </a>
          </div>
        </div>
      </div>

      {/* Event Details Itinerary Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
            >
              ✕
            </button>

            <span className="text-[10px] font-bold text-rose-900 uppercase tracking-widest">
              Event Details & Schedule
            </span>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-3">
              {selectedEvent.title}
            </h3>

            <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Date: <strong>{selectedEvent.dateStr}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Time: <strong>{selectedEvent.time}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Venue: <strong>{selectedEvent.venue}</strong></span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              {selectedEvent.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-400">Parents & Guardians Welcome</span>
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2 bg-rose-900 text-white rounded-xl text-xs font-bold hover:bg-rose-950 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
