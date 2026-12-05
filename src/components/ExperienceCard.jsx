import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export default function ExperienceCard({ experience, index = 0 }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-[#0D211D] border border-[#E9E2D5]/20 shadow-xl transition-all duration-500 hover:border-[#C6A875]/70 flex flex-col justify-between h-[420px]">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/50 to-transparent opacity-90 group-hover:opacity-85 transition-opacity" />
      </div>

      {/* Top Tag */}
      <div className="relative z-10 p-6 flex items-start justify-between">
        <div className="flex items-center space-x-1.5 bg-[#0D211D]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#C6A875]/30 text-[10px] uppercase tracking-widest text-[#C6A875]">
          <Compass className="w-3 h-3" />
          <span>Bespoke Style</span>
        </div>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-6 sm:p-8 space-y-3">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F4ED] group-hover:text-[#C6A875] transition-colors">
          {experience.title}
        </h3>

        <p className="text-xs text-[#E9E2D5]/80 line-clamp-2 leading-relaxed">
          {experience.tagline}
        </p>

        {/* Featured Destinations Pills */}
        <div className="pt-2 flex flex-wrap gap-1.5">
          {experience.destinations.slice(0, 3).map((d) => (
            <span
              key={d}
              className="text-[10px] uppercase tracking-wider text-[#E9E2D5]/60 bg-white/5 px-2 py-0.5 rounded border border-white/5"
            >
              {d}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <div className="pt-3 border-t border-[#E9E2D5]/15 flex items-center justify-between">
          <Link
            to={`/plan?style=${encodeURIComponent(experience.title)}`}
            className="text-xs uppercase tracking-widest text-[#C6A875] group-hover:text-[#F7F4ED] flex items-center space-x-2 transition-colors font-medium"
          >
            <span>Design This Escape</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

