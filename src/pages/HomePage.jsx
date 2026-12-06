import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, HeartHandshake, Trees, Sparkles, ChevronDown, ChevronLeft, ChevronRight, Award, Globe, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import DestinationCard from '../components/DestinationCard';
import DestinationMap from '../components/DestinationMap';
import ExperienceCard from '../components/ExperienceCard';
import HowItWorks from '../components/HowItWorks';
import SustainabilityBanner from '../components/SustainabilityBanner';
import TestimonialSection from '../components/TestimonialSection';
import TravelJournalCard from '../components/TravelJournalCard';
import { destinations } from '../data/destinations';
import { experiences } from '../data/experiences';
import { stories } from '../data/stories';
import { brandInfo } from '../data/brandInfo';

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85",
    alt: "Secluded luxury tropical lagoon in Maldives",
    coordinates: "Atoll 03°12'N, 73°13'E • Maldives",
    badge: "Curated International Luxury"
  },
  {
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2400&q=85",
    alt: "Swiss Alps panoramic mountain sanctuary",
    coordinates: "Zermatt 46°49'N, 08°13'E • Switzerland",
    badge: "Alpine Grandeur & Private Chalets"
  },
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2400&q=85",
    alt: "Sacred emerald jungle canopies in Bali",
    coordinates: "Ubud 08°20'S, 115°05'E • Bali",
    badge: "Soulful Rainforest Retreats"
  },
  {
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=2400&q=85",
    alt: "Sunlit cliffs along the Amalfi Coast, Italy",
    coordinates: "Amalfi 40°38'N, 14°36'E • Italy",
    badge: "La Dolce Vita & Coastal Villas"
  },
  {
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=85",
    alt: "Dubai skyline and golden desert horizon",
    coordinates: "Palm 25°12'N, 55°16'E • Dubai",
    badge: "Arabian Opulence & Desert Escapes"
  }
];

export default function HomePage({ onOpenAI }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Luxury Travel & Bespoke Journeys"
        description="TalesByDora crafts extraordinary, bespoke international luxury travel experiences. Discover private islands, alpine chalets, and purposeful journeys."
      />

      {/* ========================================================
          1. CINEMATIC HERO SLIDER SECTION (2s Auto-Slide)
         ======================================================== */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0D211D]">
        {/* Cinematic Background Slider with Smooth Crossfade & Subtle Zoom */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="sync">
            <motion.img
              key={activeSlide.image}
              src={activeSlide.image}
              alt={activeSlide.alt}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.02 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.9, ease: 'easeInOut' }, scale: { duration: 2.5, ease: 'easeOut' } }}
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] contrast-[1.08]"
            />
          </AnimatePresence>
          {/* Subtle Dark Luxury Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/30 to-black/60 z-[1]" />
        </div>

        {/* Floating Travel Coordinates & Location Stamp */}
        <div className="absolute top-28 left-6 sm:left-12 z-10 hidden sm:flex items-center space-x-3 text-[11px] tracking-[0.25em] uppercase text-[#E9E2D5]/80 font-mono">
          <div className="w-2 h-2 rounded-full bg-[#C6A875] animate-ping" />
          <span>{activeSlide.coordinates}</span>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#F7F4ED] space-y-6 pt-16">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] font-medium text-[#C6A875] bg-[#0D211D]/70 px-4 py-1.5 rounded-full border border-[#C6A875]/30 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C6A875]" />
            <span>{activeSlide.badge}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.08] text-[#F7F4ED]">
            Some Journeys Stay <br className="hidden sm:block" />
            <span className="italic font-normal font-serif-italic text-[#E9E2D5]">With You Forever.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            Discover extraordinary places, meaningful experiences, and tailor-made journeys thoughtfully designed around you.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/destinations"
              className="w-full sm:w-auto px-8 py-4 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/plan"
              className="w-full sm:w-auto px-8 py-4 bg-[#0D211D]/80 hover:bg-[#142D27] text-[#F7F4ED] text-xs font-semibold uppercase tracking-[0.2em] rounded border border-[#C6A875]/50 backdrop-blur-md transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Design Your Journey</span>
            </Link>
          </div>
        </div>

        {/* Slider Controls: Dots & Arrows */}
        <div className="absolute bottom-8 left-6 sm:left-12 z-10 flex items-center space-x-3">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="w-8 h-8 rounded-full border border-[#C6A875]/40 bg-[#0D211D]/60 text-[#C6A875] hover:bg-[#C6A875] hover:text-[#0D211D] flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.coordinates}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'w-7 bg-[#C6A875]'
                    : 'w-2 bg-[#E9E2D5]/40 hover:bg-[#E9E2D5]/70'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="w-8 h-8 rounded-full border border-[#C6A875]/40 bg-[#0D211D]/60 text-[#C6A875] hover:bg-[#C6A875] hover:text-[#0D211D] flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center space-y-2 text-[#E9E2D5]/70">
          <span className="text-[10px] tracking-[0.25em] uppercase">Scroll to Discover</span>
          <div className="w-5 h-9 rounded-full border border-[#C6A875]/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-[#C6A875] animate-bounce" />
          </div>
        </div>
      </section>

      {/* ========================================================
          2. BRAND INTRODUCTION: "Travel Beyond the Ordinary"
         ======================================================== */}
      <section className="py-24 sm:py-32 bg-[#F7F4ED] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Editorial Prose */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
                TalesByDora Philosophy
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#142D27] leading-[1.15]">
                Travel Beyond <br />
                <span className="italic font-serif-italic text-[#C6A875]">The Ordinary.</span>
              </h2>

              <div className="w-16 h-[1.5px] bg-[#C6A875]" />

              <p className="text-sm sm:text-base text-[#242622]/80 leading-relaxed font-light">
                We believe that travel at its highest level is an art form. It is the art of unhurried mornings, private sanctuaries, unscripted discoveries, and seamless execution that liberates your spirit.
              </p>

              <p className="text-xs sm:text-sm text-[#242622]/70 leading-relaxed font-light">
                TalesByDora is an international boutique travel brand powered by a dedicated women-led team across India. For every journey we craft, we handle every dimension—from bespoke visa assistance and private jet charters to curating Michelin reservations and planting 10 trees at your destination to offset your carbon footprint.
              </p>

              {/* Verified Metrics Highlights */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E9E2D5]">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#142D27] block">
                    {brandInfo.metrics.rating}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#242622]/60 mt-1 block">
                    {brandInfo.metrics.reviewCount} Organic Reviews
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#142D27] block">
                    10 Trees
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#242622]/60 mt-1 block">
                    Planted Per Trip
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#142D27] block">
                    100%
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#242622]/60 mt-1 block">
                    Bespoke Itineraries
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142D27] hover:text-[#C6A875] transition-colors"
                >
                  <span>Discover Our Story & Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Asymmetrical Editorial Composition */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-8 rounded-2xl overflow-hidden shadow-2xl border border-[#E9E2D5]">
                  <img
                    src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80"
                    alt="Swiss alpine landscape"
                    className="w-full h-[440px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="col-span-4 space-y-4 -mt-12">
                  <div className="rounded-2xl overflow-hidden shadow-xl border border-[#E9E2D5]">
                    <img
                      src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80"
                      alt="Bali jungle sanctuary"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-4 bg-[#142D27] text-[#F7F4ED] rounded-xl shadow-lg border border-[#C6A875]/40 text-center">
                    <p className="font-serif italic text-sm text-[#C6A875]">"Travel Beyond Dreams"</p>
                    <span className="text-[9px] uppercase tracking-widest text-[#E9E2D5]/60 mt-1 block">
                      TalesByDora
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. FEATURED DESTINATIONS — ASYMMETRIC EDITORIAL GRID
         ======================================================== */}
      <section className="py-24 bg-[#0D211D] text-[#F7F4ED] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C6A875]">
                Curated Sanctuaries
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED] leading-tight">
                Featured Destinations
              </h2>
              <p className="text-xs sm:text-sm text-[#E9E2D5]/70 max-w-xl leading-relaxed">
                Handpicked global destinations where natural wonder, architectural grace, and cultural depth intertwine.
              </p>
            </div>

            <Link
              to="/destinations"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A875] hover:text-white transition-colors"
            >
              <span>View All 8 Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <DestinationCard destination={destinations[0]} isLarge={true} />
            <DestinationCard destination={destinations[1]} />
            <DestinationCard destination={destinations[2]} />
            <DestinationCard destination={destinations[3]} />
            <DestinationCard destination={destinations[4]} />
          </div>
        </div>
      </section>

      {/* ========================================================
          4. INTERACTIVE DESTINATION MAP
         ======================================================== */}
      <section className="py-20 bg-[#142D27] text-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationMap />
        </div>
      </section>

      {/* ========================================================
          5. CURATED TRAVEL EXPERIENCES
         ======================================================== */}
      <section className="py-28 bg-[#F7F4ED] text-[#242622]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
              Travel Styles & Themes
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#142D27] leading-tight">
              Curated Travel Experiences
            </h2>
            <div className="w-16 h-[1.5px] bg-[#C6A875] mx-auto mt-4 mb-4" />
            <p className="text-sm text-[#242622]/70 leading-relaxed">
              Every traveler seeks a distinct resonance. Whether celebrating sacred union, personal renewal, or multigenerational joy, we tailor every moment around your purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((exp, idx) => (
              <ExperienceCard key={exp.id} experience={exp} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          6. SIGNATURE BRAND EXPERIENCE — SPLIT LAYOUT
         ======================================================== */}
      <section className="py-28 bg-[#0D211D] text-[#F7F4ED] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Photo Composition */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden border border-[#C6A875]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80"
                  alt="Amalfi coast private villa terrace"
                  className="w-full h-[520px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#142D27] border border-[#C6A875]/40 p-6 rounded-2xl shadow-2xl max-w-xs">
                <p className="text-xs uppercase tracking-widest text-[#C6A875]">The Tales Guarantee</p>
                <p className="font-serif text-base text-[#F7F4ED] mt-1">
                  "Behind every serene moment lies 24/7 dedicated human vigilance."
                </p>
              </div>
            </div>

            {/* Right Pillars */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C6A875]">
                  Why TalesByDora
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED] leading-tight mt-2">
                  The Art of Thoughtful Travel.
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#142D27] border border-[#C6A875]/40 flex items-center justify-center shrink-0 text-[#C6A875]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#F7F4ED]">Tailor-Made, Never Catalogued</h3>
                    <p className="text-xs text-[#E9E2D5]/70 mt-1 leading-relaxed">
                      We reject fixed package formulas. Every route, boutique property, and private guide is selected specifically for your personality.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#142D27] border border-[#C6A875]/40 flex items-center justify-center shrink-0 text-[#C6A875]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#F7F4ED]">Seamless Logistics, Visa & Forex</h3>
                    <p className="text-xs text-[#E9E2D5]/70 mt-1 leading-relaxed">
                      From complex Schengen and Australian visas to forex currency cards and private transfers, we absorb all bureaucratic friction.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#142D27] border border-[#C6A875]/40 flex items-center justify-center shrink-0 text-[#C6A875]">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#F7F4ED]">Women-Led & Purpose-Driven</h3>
                    <p className="text-xs text-[#E9E2D5]/70 mt-1 leading-relaxed">
                      Empathy, exceptional communication, and social empowerment are core to who we are. 10 trees planted for every single trip booked.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/plan"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#0D211D] bg-[#C6A875] hover:bg-[#D9C197] px-7 py-4 rounded transition-all shadow-xl"
                >
                  <span>Plan With A Travel Designer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. HOW IT WORKS — 4-STEP INTERACTIVE TIMELINE
         ======================================================== */}
      <HowItWorks />

      {/* ========================================================
          8. SUSTAINABILITY SECTION (PLANT A TREE)
         ======================================================== */}
      <SustainabilityBanner />

      {/* ========================================================
          9. TRAVEL STORIES / EDITORIAL JOURNAL
         ======================================================== */}
      <section className="py-28 bg-[#F7F4ED] text-[#242622]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
                The Journal
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#142D27] leading-tight">
                Stories of Wanderlust
              </h2>
              <p className="text-xs sm:text-sm text-[#242622]/70 max-w-xl leading-relaxed">
                First-person dispatches from our travelers exploring sacred Balinese springs, European train journeys, and desert night skies.
              </p>
            </div>

            <Link
              to="/stories"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#142D27] hover:text-[#C6A875] transition-colors"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <TravelJournalCard story={stories[0]} isFeatured={true} />
            <TravelJournalCard story={stories[1]} />
            <TravelJournalCard story={stories[2]} />
          </div>
        </div>
      </section>

      {/* ========================================================
          10. TESTIMONIALS (VERIFIED TALES BY DREAMER)
         ======================================================== */}
      <TestimonialSection />

      {/* ========================================================
          11. FINAL IMMERSIVE CTA
         ======================================================== */}
      <section className="relative py-32 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=85"
            alt="Scenic evening landscape"
            className="w-full h-full object-cover filter brightness-[0.4] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-transparent to-[#0D211D]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Start Your Chapter
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            Your Next Extraordinary Journey Begins Here.
          </h2>

          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-xl mx-auto font-light leading-relaxed">
            Tell us what inspires you. We'll help you turn it into a journey worth remembering for a lifetime.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/plan"
              className="w-full sm:w-auto px-9 py-4 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-2xl transition-all duration-300"
            >
              Plan Your Journey
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-9 py-4 bg-white/10 hover:bg-white/20 text-[#F7F4ED] text-xs font-semibold uppercase tracking-[0.2em] rounded border border-white/20 backdrop-blur-md transition-all duration-300"
            >
              Speak with a Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

