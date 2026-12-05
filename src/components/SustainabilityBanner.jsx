import React from 'react';
import { Link } from 'react-router-dom';
import { Trees, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { brandInfo } from '../data/brandInfo';

export default function SustainabilityBanner() {
  return (
    <section className="py-24 bg-[#142D27] text-[#F7F4ED] relative overflow-hidden">
      {/* Background forest image with moody overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80"
          alt="Lush forest canopy"
          className="w-full h-full object-cover opacity-20 filter contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D211D] via-[#142D27]/95 to-[#0D211D]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#C6A875] bg-[#0D211D]/80 px-3.5 py-1.5 rounded-full border border-[#C6A875]/30">
              <Trees className="w-3.5 h-3.5 text-emerald-400" />
              <span>Conscious Luxury • Plant A Tree Initiative</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F7F4ED] leading-tight">
              Leaving Every Destination Greener Than We Found It.
            </h2>

            <p className="text-sm text-[#E9E2D5]/80 leading-relaxed font-light max-w-2xl">
              We believe true luxury travel carries deep responsibility. For every trip booked with TalesByDora, 
              we plant <strong className="text-[#C6A875] font-semibold">10 indigenous trees</strong> at the traveler’s destination to offset carbon emissions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0D211D]/70 p-4 rounded-xl border border-[#C6A875]/20 backdrop-blur-sm">
                <div className="flex items-center space-x-2 text-xs text-[#C6A875] font-medium mb-1">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>GPS Geolocation Tracking</span>
                </div>
                <p className="text-xs text-[#E9E2D5]/70 leading-relaxed">
                  Every traveler receives exact GPS coordinates and a verified digital certificate for their 10 planted trees.
                </p>
              </div>

              <div className="bg-[#0D211D]/70 p-4 rounded-xl border border-[#C6A875]/20 backdrop-blur-sm">
                <div className="flex items-center space-x-2 text-xs text-[#C6A875] font-medium mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Women-Led Empowerment</span>
                </div>
                <p className="text-xs text-[#E9E2D5]/70 leading-relaxed">
                  A remote-first operational model empowering women returning to leadership and operations after career pauses.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#0D211D] bg-[#C6A875] hover:bg-[#D9C197] px-6 py-3.5 rounded transition-all shadow-lg"
              >
                <span>Read Our Purpose & Mission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Editorial Photography Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#C6A875]/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80"
                alt="Planting sapling in natural soil"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0D211D]/80 backdrop-blur-md border border-[#C6A875]/30">
                <p className="text-[11px] uppercase tracking-widest text-[#C6A875] font-mono">
                  Verified Initiative
                </p>
                <p className="font-serif text-lg text-[#F7F4ED] mt-1">
                  "10 Trees Planted For Every Journey Booked"
                </p>
                <span className="text-[11px] text-[#E9E2D5]/60 mt-0.5 block">
                  Delivered with coordinates directly to your travel dashboard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

