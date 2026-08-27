import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
  Navigation,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const ContactSection: React.FC = () => {
  const { config, showToast } = useSchool();

  const [messageForm, setMessageForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageForm.name || !messageForm.email || !messageForm.message) {
      showToast('Please fill all required fields');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      showToast('Your message has been sent to Sacred Heart Administration!');
    }, 800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3.5 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-rose-900" />
            <span>Connect with Us</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact & <span className="text-rose-900">Campus Location</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We invite prospective parents, alumni, and educational partners to visit our lush green campus or reach out to our administrative team.
          </p>
        </div>

        {/* 3 Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Address */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-900 flex items-center justify-center shadow-xs">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-slate-900">
                Campus Address
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {config.fullAddress}
              </p>
              <p className="text-xs text-amber-700 font-medium">
                Landmark: {config.landmark}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-500 font-mono">
              Pin Code: {config.pinCode}
            </div>
          </div>

          {/* Card 2: Phone & Hotlines */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shadow-xs">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-slate-900">
                Call & Helplines
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <div>
                  <span className="text-slate-400 block text-[11px]">Primary Admission Desk:</span>
                  <a href={`tel:${config.primaryPhone}`} className="font-bold text-rose-950 hover:underline">
                    {config.primaryPhone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Administrative Office:</span>
                  <a href={`tel:${config.secondaryPhone}`} className="font-bold text-rose-950 hover:underline">
                    {config.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-500 font-mono">
              Toll-Free: {config.tollFree}
            </div>
          </div>

          {/* Card 3: Email & Visiting Hours */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-900 flex items-center justify-center shadow-xs">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-slate-900">
                Email & Visiting Hours
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <div>
                  <span className="text-slate-400 block text-[11px]">General Queries:</span>
                  <a href={`mailto:${config.primaryEmail}`} className="font-medium text-rose-900 hover:underline">
                    {config.primaryEmail}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Principal Desk:</span>
                  <a href={`mailto:${config.principalEmail}`} className="font-medium text-rose-900 hover:underline">
                    {config.principalEmail}
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-500">
              Office Hours: <strong>{config.officeHours}</strong>
            </div>
          </div>
        </div>

        {/* 2-Column: Map View Representation & Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Simulated Interactive Campus Map View */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase font-bold tracking-widest">
                  Interactive Map Navigator
                </span>
                <h3 className="font-cinzel text-lg font-bold text-white">
                  Sacred Heart Campus Grounds
                </h3>
              </div>
              <span className="bg-rose-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-rose-800">
                {config.city}, {config.state}
              </span>
            </div>

            {/* Map Frame Graphic */}
            <div className="relative h-72 sm:h-80 bg-slate-200 overflow-hidden flex items-center justify-center">
              <iframe
                title="Sacred Heart School Location Map"
                className="w-full h-full border-0 filter contrast-105"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114886.97495026938!2d86.516584!3d25.885664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ee57448e89f817%3A0xa63a234f9a3e26bb!2sSacred%20Heart%20School!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Pin Banner Callout */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-slate-200 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-rose-900 text-white flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{config.name}</strong>
                    <span className="text-slate-500 text-[11px] truncate max-w-xs">{config.landmark}</span>
                  </div>
                </div>
                <a
                  href={`https://maps.google.com/?q=Sacred+Heart+School+${encodeURIComponent(config.city)}+${encodeURIComponent(config.state)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-rose-950 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-rose-900 transition-colors"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="p-5 bg-slate-50 text-xs text-slate-600 border-t border-slate-200 flex items-center justify-between">
              <span>Visitor parking available inside Main Gate No. 1</span>
              <span className="font-semibold text-rose-900">Security Check Mandatory</span>
            </div>
          </div>

          {/* Right Column: Direct Message / General Enquiry */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl flex flex-col justify-between">
            {sentSuccess ? (
              <div className="my-auto text-center py-10 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-cinzel text-2xl font-bold text-slate-900">
                  Message Dispatched
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                  Thank you for contacting Sacred Heart School. Our administrative office will review your request and get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSentSuccess(false);
                    setMessageForm({ name: '', email: '', phone: '', subject: '', message: '' });
                  }}
                  className="px-5 py-2 bg-rose-900 text-white rounded-xl text-xs font-bold hover:bg-rose-950"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-900">
                    Send Us a Direct Message
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Have general questions regarding campus facilities, transfer certificates, or employment? Leave us a note.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Anand Prakash"
                      value={messageForm.name}
                      onChange={(e) => setMessageForm({ ...messageForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={messageForm.email}
                      onChange={(e) => setMessageForm({ ...messageForm, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={messageForm.phone}
                      onChange={(e) => setMessageForm({ ...messageForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Subject / Category</label>
                    <select
                      value={messageForm.subject}
                      onChange={(e) => setMessageForm({ ...messageForm, subject: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 font-medium text-slate-700"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Admission Question">Admission Question</option>
                      <option value="Transfer Certificate (TC)">Transfer Certificate (TC)</option>
                      <option value="Faculty / Career Application">Faculty / Career Application</option>
                      <option value="Alumni Network">Alumni Network</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Your Message *</label>
                  <textarea
                    rows={4}
                    placeholder="Write your query or message here..."
                    value={messageForm.message}
                    onChange={(e) => setMessageForm({ ...messageForm, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 bg-gradient-to-r from-rose-900 to-rose-800 hover:from-rose-800 hover:to-rose-900 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isSending ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-amber-300" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
