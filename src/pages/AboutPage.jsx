import React from 'react';
import { Link } from 'react-router-dom';
import { Trees, ShieldCheck, HeartHandshake, Compass, Award, ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { brandInfo } from '../data/brandInfo';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="About Our Story & Purpose"
        description="Learn about TalesByDora: an international boutique travel company founded by Kapil Kumar and powered by a women-led workforce, dedicated to conscious luxury travel and reforestation."
      />

      {/* Hero Header */}
      <section className="relative pt-36 pb-24 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
            alt="Scenic mountain journey"
            className="w-full h-full object-cover filter brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Our Story & Heritage
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            Crafting Journeys With Soul.
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            TalesByDora was born from a fundamental belief: that genuine luxury is not found in mass-market itineraries, but in intimacy, flawless execution, and deep human purpose.
          </p>
        </div>
      </section>

      {/* Main Story Narrative */}
      <section className="py-24 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
                The Origin
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#142D27] leading-tight">
                Beyond Standard Tourism.
              </h2>
              <div className="w-16 h-[1.5px] bg-[#C6A875]" />

              <p className="text-sm text-[#242622]/80 leading-relaxed">
                Founded by <strong className="text-[#142D27] font-semibold">Kapil Kumar</strong> and centered around the philosophy of <em className="font-serif">"Travel Beyond Dreams,"</em> TalesByDora sets a new standard for modern luxury travel. Rather than offering transactional cookie-cutter vacation packages, we design singular, highly personalized global voyages.
              </p>

              <p className="text-sm text-[#242622]/80 leading-relaxed">
                Every itinerary is handcrafted from scratch by our senior travel designers. We take time to understand our travelers' distinct tastes—from sleep rhythms and architecture preferences to culinary curiosities and unhurried pacing.
              </p>

              <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] shadow-sm space-y-3">
                <h3 className="font-serif text-xl text-[#142D27]">Complete Behind-the-Scenes Mastery</h3>
                <p className="text-xs text-[#242622]/70 leading-relaxed">
                  Travel should be pure immersion, not logistical anxiety. TalesByDora manages everything behind the curtain—from complicated visa processing and foreign exchange advisory to private aviation transfers, fast-track airport security, and curated dining.
                </p>
              </div>
            </div>

            {/* Right Images */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E9E2D5]">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
                  alt="Luxury resort relaxation"
                  className="w-full h-80 object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#142D27] text-[#F7F4ED] p-6 rounded-2xl border border-[#C6A875]/30">
                  <span className="font-serif text-3xl font-bold text-[#C6A875] block">
                    {brandInfo.metrics.rating}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#E9E2D5]/70 mt-1 block">
                    Verified Global Rating
                  </span>
                  <p className="text-[11px] text-[#E9E2D5]/50 mt-2">
                    Across 250+ organic client reviews
                  </p>
                </div>

                <div className="bg-[#0D211D] text-[#F7F4ED] p-6 rounded-2xl border border-[#C6A875]/30">
                  <span className="font-serif text-3xl font-bold text-[#C6A875] block">
                    35+
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#E9E2D5]/70 mt-1 block">
                    Curated Destinations
                  </span>
                  <p className="text-[11px] text-[#E9E2D5]/50 mt-2">
                    Europe, Asia, Middle East, Oceania
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Pillars: Women-Led & Tree Planting */}
      <section className="py-24 bg-[#0D211D] text-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C6A875]">
              Conscious Impact
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED]">
              Travel With Real Purpose
            </h2>
            <div className="w-16 h-[1.5px] bg-[#C6A875] mx-auto mt-4 mb-4" />
            <p className="text-sm text-[#E9E2D5]/75 leading-relaxed">
              We reject empty corporate rhetoric. Our social and environmental commitments are concrete, measurable, and woven directly into our everyday operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Women-Led Workforce */}
            <div className="bg-[#142D27] p-8 sm:p-10 rounded-3xl border border-[#C6A875]/30 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#0D211D] border border-[#C6A875]/40 flex items-center justify-center text-[#C6A875]">
                <HeartHandshake className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl text-[#F7F4ED]">
                Women-Led Operational Model
              </h3>

              <p className="text-xs sm:text-sm text-[#E9E2D5]/80 leading-relaxed">
                TalesByDora is powered by a heavily women-led remote-first workforce across India. We believe deeply in providing flexible, dignified career opportunities for skilled women—particularly brilliant professionals re-entering the workforce after maternity or career pauses.
              </p>

              <ul className="space-y-2 text-xs text-[#E9E2D5]/70 pt-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A875] shrink-0" />
                  <span>Empathetic, meticulous travel planning and client care</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A875] shrink-0" />
                  <span>Remote-first leadership in operations, design, and marketing</span>
                </li>
              </ul>
            </div>

            {/* Tree Planting Reforestation */}
            <div className="bg-[#142D27] p-8 sm:p-10 rounded-3xl border border-[#C6A875]/30 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#0D211D] border border-[#C6A875]/40 flex items-center justify-center text-emerald-400">
                <Trees className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl text-[#F7F4ED]">
                10 Trees Planted For Every Journey
              </h3>

              <p className="text-xs sm:text-sm text-[#E9E2D5]/80 leading-relaxed">
                To offset the carbon footprint of international flights and hospitality, TalesByDora plants 10 indigenous trees at the traveler’s destination for every single booking made.
              </p>

              <ul className="space-y-2 text-xs text-[#E9E2D5]/70 pt-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Exact GPS coordinates shared with clients</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Personalized digital certificate of reforestation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Official Business Information */}
      <section className="py-20 bg-[#F7F4ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
            Verified Headquarters
          </span>
          <h2 className="font-serif text-3xl text-[#142D27]">
            Assotech Business Cresterra
          </h2>
          <p className="text-xs text-[#242622]/70 leading-relaxed max-w-lg mx-auto">
            Sector 135, Noida - 201301, Uttar Pradesh, India. <br />
            Official Registered Email: <a href="mailto:info@talesbydora.com" className="text-[#C6A875] underline">info@talesbydora.com</a> | 
            Concierge Line: <a href="tel:+919354910181" className="text-[#C6A875] underline">+91 93549 10181</a>
          </p>

          <div className="pt-4">
            <Link
              to="/plan"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-lg transition-all"
            >
              <span>Begin Your Journey With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

