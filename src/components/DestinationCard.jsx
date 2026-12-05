import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';

export default function DestinationCard({ destination, index = 0, isLarge = false }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-[#0D211D] border border-[#E9E2D5]/20 shadow-xl transition-all duration-500 hover:shadow-2xl hover:border-[#C6A875]/60 flex flex-col justify-between ${
        isLarge ? 'md:col-span-2 md:row-span-2 min-h-[480px]' : 'min-h-[380px]'
      }`}
    >
      {/* Background Image Container with Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={destination.cardImage}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.85] contrast-[1.05]"
          loading="lazy"
        />
        {/* Subtle Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-85" />
      </div>

      {/* Top Floating Badge */}
      <div className="relative z-10 p-6 flex items-start justify-between">
        <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F7F4ED] bg-[#0D211D]/70 px-3 py-1 rounded-full backdrop-blur-md border border-[#C6A875]/30">
          {destination.region}
        </span>

        <span className="text-[10px] tracking-widest text-[#E9E2D5]/70 font-mono hidden sm:inline-block">
          {destination.coordinates}
        </span>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-6 md:p-8 space-y-3">
        <div className="flex items-baseline space-x-2">
          <span className="text-xs uppercase tracking-widest text-[#C6A875]">
            {destination.country}
          </span>
        </div>

        <h3
          className={`font-serif text-[#F7F4ED] group-hover:text-[#C6A875] transition-colors leading-tight ${
            isLarge ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
          }`}
        >
          {destination.name}
        </h3>

        <p className="text-xs text-[#E9E2D5]/80 line-clamp-2 leading-relaxed">
          {destination.tagline}
        </p>

        {/* Pricing & Duration Bar */}
        <div className="pt-3 border-t border-[#E9E2D5]/15 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase tracking-wider text-[#E9E2D5]/60 block">
              Starting From
            </span>
            <span className="text-sm font-semibold text-[#C6A875]">
              {destination.startingPrice} <span className="text-[10px] text-[#E9E2D5]/60 font-normal">/ person</span>
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="flex items-center text-xs text-[#E9E2D5]/70">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#C6A875]" />
              {destination.duration}
            </span>

            <Link
              to={`/destinations/${destination.slug}`}
              className="w-9 h-9 rounded-full bg-[#C6A875] group-hover:bg-[#F7F4ED] text-[#0D211D] flex items-center justify-center transition-all duration-300 transform group-hover:rotate-45 shadow-md"
              aria-label={`Explore ${destination.name}`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

