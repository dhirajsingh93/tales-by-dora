import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Calendar, Sparkles, CheckCircle, ShieldCheck, ArrowRight, MessageCircle, ChevronRight, Trees } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { destinations } from '../data/destinations';
import { brandInfo } from '../data/brandInfo';

export default function DestinationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (d) => d.slug === id || d.id === id
  );

  const [activeDay, setActiveDay] = useState(0);

  if (!destination) {
    return (
      <div className="min-h-screen bg-[#0D211D] text-[#F7F4ED] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-4xl mb-4">Destination Not Found</h1>
        <p className="text-sm text-[#E9E2D5]/70 max-w-md mb-6">
          The requested luxury destination could not be located in our curated portfolio.
        </p>
        <Link
          to="/destinations"
          className="px-6 py-3 bg-[#C6A875] text-[#0D211D] text-xs font-semibold uppercase tracking-widest rounded"
        >
          View All Destinations
        </Link>
      </div>
    );
  }

  const whatsappInquiryUrl = `https://wa.me/${brandInfo.contact.whatsapp}?text=${encodeURIComponent(
    `Hello TalesByDora Concierge, I would like to enquire about curating the ${destination.name} (${destination.signaturePackage}) itinerary.`
  )}`;

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title={`${destination.name} Luxury Travel Itinerary & Bespoke Packages`}
        description={destination.description}
      />

      {/* ========================================================
          1. CINEMATIC HERO
         ======================================================== */}
      <section className="relative h-[75vh] min-h-[550px] flex items-end pb-16 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        {/* Background Hero */}
        <div className="absolute inset-0 z-0">
          <img
            src={destination.heroImage}
            alt={destination.name}
            className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/40 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#E9E2D5]/70 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <Link to="/destinations" className="hover:text-white">Destinations</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <span className="text-[#C6A875]">{destination.name}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C6A875] font-semibold block">
                {destination.country} • {destination.region}
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#F7F4ED] leading-none">
                {destination.name}
              </h1>
              <p className="font-serif italic text-lg sm:text-xl text-[#E9E2D5]/90">
                "{destination.editorialQuote}"
              </p>
            </div>

            {/* Quick Pricing Card */}
            <div className="bg-[#142D27]/90 border border-[#C6A875]/40 rounded-2xl p-6 backdrop-blur-md shadow-2xl space-y-3 min-w-[280px]">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#E9E2D5]/60 block">
                  Indicative Package Starting From
                </span>
                <span className="font-serif text-3xl font-semibold text-[#C6A875]">
                  {destination.startingPrice}
                </span>
                <span className="text-xs text-[#E9E2D5]/70 block mt-0.5">
                  ({destination.startingPriceUSD}) / person
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-[#E9E2D5]/80 pt-2 border-t border-[#C6A875]/20">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1 text-[#C6A875]" />
                  {destination.duration}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-[#C6A875]" />
                  {destination.bestSeason}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. EDITORIAL ESSENCE & INCLUSIONS
         ======================================================== */}
      <section className="py-20 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
                  The Experience
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#142D27] leading-tight mt-2">
                  {destination.tagline}
                </h2>
                <div className="w-16 h-[1.5px] bg-[#C6A875] mt-4 mb-5" />
                <p className="text-sm sm:text-base text-[#242622]/80 leading-relaxed font-light">
                  {destination.description}
                </p>
              </div>

              {/* Day-by-Day Itinerary Explorer */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#142D27]">
                    Curated Signature Itinerary: <span className="text-[#C6A875]">{destination.signaturePackage}</span>
                  </h3>
                </div>

                <div className="space-y-3">
                  {destination.itineraryOverview.map((item, idx) => {
                    const isOpen = activeDay === idx;
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                          isOpen
                            ? 'bg-white border-[#C6A875] shadow-md'
                            : 'bg-white/60 border-[#E9E2D5] hover:border-[#C6A875]/50'
                        }`}
                      >
                        <button
                          onClick={() => setActiveDay(isOpen ? -1 : idx)}
                          className="w-full p-4 sm:p-5 flex items-center justify-between text-left"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="font-mono text-xs uppercase font-semibold text-[#C6A875] bg-[#142D27] px-2.5 py-1 rounded">
                              {item.day}
                            </span>
                            <span className="font-serif text-lg text-[#142D27] font-medium">
                              {item.title}
                            </span>
                          </div>
                          <span className="text-[#C6A875] font-serif text-lg font-bold">
                            {isOpen ? '—' : '+'}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#242622]/75 leading-relaxed border-t border-[#E9E2D5]/50">
                            {item.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Booking Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0D211D] text-[#F7F4ED] rounded-3xl p-8 border border-[#C6A875]/40 shadow-2xl sticky top-28 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C6A875] font-semibold block mb-1">
                    TalesByDora Inclusions
                  </span>
                  <h3 className="font-serif text-2xl text-[#F7F4ED]">
                    What’s Included in This Journey
                  </h3>
                </div>

                <ul className="space-y-3 text-xs text-[#E9E2D5]/90">
                  {destination.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start space-x-2.5">
                      <CheckCircle className="w-4 h-4 text-[#C6A875] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                {/* Sustainability Notice */}
                <div className="flex items-center space-x-3 bg-[#142D27] p-3.5 rounded-xl border border-emerald-600/30 text-xs text-[#E9E2D5]">
                  <Trees className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    10 trees will be planted at {destination.name} to offset your carbon footprint.
                  </span>
                </div>

                {/* Primary Actions */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => navigate(`/plan?destination=${encodeURIComponent(destination.name)}`)}
                    className="w-full py-4 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-xl transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Customize This Itinerary</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-transparent hover:bg-white/5 border border-[#C6A875]/40 text-[#C6A875] hover:text-[#F7F4ED] text-xs font-semibold uppercase tracking-[0.18em] rounded transition-all flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. EDITORIAL GALLERY
         ======================================================== */}
      {destination.gallery && destination.gallery.length > 0 && (
        <section className="py-20 bg-[#142D27] text-[#F7F4ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C6A875] font-semibold">
                Visual Essence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F4ED] mt-1">
                Scenes From {destination.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {destination.gallery.map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-xl border border-[#C6A875]/20 h-72">
                  <img
                    src={img}
                    alt={`${destination.name} scene ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

