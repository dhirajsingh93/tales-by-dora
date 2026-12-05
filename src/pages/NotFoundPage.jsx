import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Home } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#0D211D] text-[#F7F4ED] flex items-center justify-center p-6 relative overflow-hidden">
      <SEOHead
        title="404 — Lost In Wanderlust"
        description="The requested page could not be located in our travel atlas. Return to TalesByDora."
      />

      {/* Background graphic */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
          alt="Quiet horizons"
          className="w-full h-full object-cover opacity-15 filter blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/90 to-[#0D211D]" />
      </div>

      <div className="relative z-10 max-w-xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#142D27] border border-[#C6A875]/40 flex items-center justify-center mx-auto text-[#C6A875]">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
          Coordinates Uncharted • Error 404
        </span>

        <h1 className="font-serif text-5xl sm:text-6xl text-[#F7F4ED] leading-tight">
          Lost in Wanderlust.
        </h1>

        <p className="text-sm text-[#E9E2D5]/75 leading-relaxed font-light">
          The page or route you are searching for has drifted beyond our charted atlas. 
          Allow us to guide you back to our curated sanctuaries.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-xl transition-all flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            to="/destinations"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#142D27] hover:bg-[#1B3A33] border border-[#C6A875]/40 text-[#F7F4ED] text-xs font-semibold uppercase tracking-[0.2em] rounded transition-all flex items-center justify-center space-x-2"
          >
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

