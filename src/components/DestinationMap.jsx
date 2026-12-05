import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { destinations } from '../data/destinations';

export default function DestinationMap() {
  const [activePin, setActivePin] = useState(destinations[0]);
  const navigate = useNavigate();

  return (
    <div className="relative w-full rounded-3xl bg-[#0D211D] border border-[#C6A875]/30 overflow-hidden shadow-2xl p-6 lg:p-10">
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C6A875" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between gap-8 mb-8">
        <div>
          <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#C6A875] font-semibold mb-2">
            <Compass className="w-4 h-4" />
            <span>Interactive World Atlas</span>
          </div>
          <h3 className="font-serif text-3xl md:text-4xl text-[#F7F4ED]">
            Curated Global Havens
          </h3>
          <p className="text-xs text-[#E9E2D5]/70 max-w-lg mt-2 leading-relaxed">
            Click any pin to inspect the destination’s bespoke signature itinerary, seasonal windows, and luxury inclusions.
          </p>
        </div>

        {/* Selected Destination Quick Pill */}
        {activePin && (
          <div className="bg-[#142D27]/80 border border-[#C6A875]/40 p-4 rounded-xl backdrop-blur-md max-w-xs flex items-center space-x-4 shadow-xl">
            <img
              src={activePin.cardImage}
              alt={activePin.name}
              className="w-14 h-14 rounded-lg object-cover border border-[#C6A875]/30"
            />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase tracking-widest text-[#C6A875] block">
                {activePin.country}
              </span>
              <p className="font-serif text-base text-[#F7F4ED] font-medium truncate">
                {activePin.name}
              </p>
              <button
                onClick={() => navigate(`/destinations/${activePin.slug}`)}
                className="text-xs text-[#C6A875] hover:underline flex items-center space-x-1 mt-1 font-medium"
              >
                <span>Explore Details</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stylized Minimalist Luxury World Map Canvas */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#091815] rounded-2xl border border-[#142D27] overflow-hidden flex items-center justify-center p-4">
        {/* Abstract World Outlines */}
        <svg
          viewBox="0 0 1000 450"
          className="w-full h-full text-[#142D27]/60 fill-current select-none"
        >
          {/* North America */}
          <path d="M120,80 Q200,60 250,110 Q280,180 200,230 Q140,210 110,140 Z" opacity="0.3" />
          {/* South America */}
          <path d="M220,240 Q290,250 270,360 Q230,420 200,340 Z" opacity="0.3" />
          {/* Europe */}
          <path d="M460,70 Q540,60 550,130 Q490,170 450,120 Z" opacity="0.5" />
          {/* Africa */}
          <path d="M460,180 Q560,180 550,300 Q500,370 450,260 Z" opacity="0.35" />
          {/* Asia */}
          <path d="M570,70 Q790,60 840,180 Q760,260 620,220 Z" opacity="0.5" />
          {/* Australia */}
          <path d="M780,290 Q890,290 870,390 Q770,390 770,330 Z" opacity="0.45" />

          {/* Curved connecting flight paths */}
          <path
            d="M 500,120 Q 580,140 600,180 T 670,260 T 790,280 T 820,330"
            fill="none"
            stroke="#C6A875"
            strokeWidth="0.8"
            strokeDasharray="4 4"
            className="opacity-40"
          />
          <path
            d="M 510,140 Q 560,180 630,320"
            fill="none"
            stroke="#C6A875"
            strokeWidth="0.8"
            strokeDasharray="4 4"
            className="opacity-30"
          />
        </svg>

        {/* Interactive Destination Map Pins */}
        {destinations.map((dest) => {
          const isSelected = activePin?.id === dest.id;
          return (
            <div
              key={dest.id}
              style={{
                left: `${dest.mapPosition.x}%`,
                top: `${dest.mapPosition.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
            >
              {/* Pulse circle */}
              <div
                className={`absolute -inset-2 rounded-full transition-all duration-300 ${
                  isSelected ? 'bg-[#C6A875]/30 animate-ping' : 'group-hover:bg-[#C6A875]/20'
                }`}
              />

              {/* Pin Button */}
              <button
                onClick={() => setActivePin(dest)}
                onMouseEnter={() => setActivePin(dest)}
                className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                  isSelected
                    ? 'bg-[#C6A875] text-[#0D211D] scale-125 ring-4 ring-[#C6A875]/30'
                    : 'bg-[#142D27] text-[#C6A875] border border-[#C6A875]/70 hover:scale-110'
                }`}
                aria-label={`Select destination ${dest.name}`}
              >
                <MapPin className="w-3.5 h-3.5" />
              </button>

              {/* Label */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap text-[10px] uppercase tracking-widest px-2 py-0.5 rounded transition-all duration-200 pointer-events-none ${
                  isSelected
                    ? 'bg-[#0D211D] text-[#C6A875] border border-[#C6A875]/40 opacity-100'
                    : 'bg-black/60 text-[#F7F4ED] opacity-0 group-hover:opacity-100'
                }`}
              >
                {dest.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Destination Pills Below Map for Easy Access */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {destinations.map((dest) => (
          <button
            key={dest.id}
            onClick={() => setActivePin(dest)}
            className={`text-xs px-3.5 py-1.5 rounded-full transition-all duration-200 uppercase tracking-widest ${
              activePin?.id === dest.id
                ? 'bg-[#C6A875] text-[#0D211D] font-semibold shadow-md'
                : 'bg-[#142D27] text-[#E9E2D5]/80 hover:text-white hover:bg-[#1B3A33] border border-[#E9E2D5]/10'
            }`}
          >
            {dest.name}
          </button>
        ))}
      </div>
    </div>
  );
}

