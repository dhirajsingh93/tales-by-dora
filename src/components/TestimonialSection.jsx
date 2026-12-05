import React, { useState } from 'react';
import { verifiedReviews, reviewStats } from '../data/reviews';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? verifiedReviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === verifiedReviews.length - 1 ? 0 : prev + 1));
  };

  const current = verifiedReviews[currentIndex];

  return (
    <section className="py-24 bg-[#0D211D] text-[#F7F4ED] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C6A875]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#C6A875] bg-[#142D27] px-3.5 py-1.5 rounded-full border border-[#C6A875]/30">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tales by Dreamer • Verified Client Voices</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F7F4ED]">
            Memories That Linger
          </h2>

          <div className="flex items-center justify-center space-x-2 text-xs text-[#E9E2D5]/70 pt-1">
            <div className="flex text-[#C6A875]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C6A875]" />
              ))}
            </div>
            <span className="font-semibold text-[#F7F4ED]">{reviewStats.score} / {reviewStats.maxScore}</span>
            <span>•</span>
            <span>{reviewStats.totalReviews} Organic Global Traveler Reviews</span>
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="relative bg-[#142D27]/80 border border-[#C6A875]/30 rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl backdrop-blur-xl">
          <Quote className="w-12 h-12 text-[#C6A875]/25 absolute top-8 left-8" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            {/* Star Rating */}
            <div className="flex text-[#C6A875] space-x-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C6A875]" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#F7F4ED] max-w-3xl leading-relaxed">
              "{current.quote}"
            </blockquote>

            {/* Author Info */}
            <div className="pt-4 flex flex-col items-center space-y-1">
              <img
                src={current.avatar}
                alt={current.author}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#C6A875] mb-2 shadow-md"
              />
              <h4 className="font-serif text-lg text-[#F7F4ED] font-medium tracking-wide">
                {current.author}
              </h4>
              <p className="text-xs text-[#C6A875] tracking-widest uppercase">
                {current.trip} • {current.location}
              </p>
              <span className="text-[10px] text-[#E9E2D5]/50 tracking-wider">
                {current.date}
              </span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E9E2D5]/10">
            <div className="text-xs text-[#E9E2D5]/60">
              Story {currentIndex + 1} of {verifiedReviews.length}
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={prevReview}
                className="w-10 h-10 rounded-full border border-[#C6A875]/40 text-[#C6A875] hover:bg-[#C6A875] hover:text-[#0D211D] flex items-center justify-center transition-colors shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={nextReview}
                className="w-10 h-10 rounded-full border border-[#C6A875]/40 text-[#C6A875] hover:bg-[#C6A875] hover:text-[#0D211D] flex items-center justify-center transition-colors shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Source Verification Note */}
        <p className="text-center text-[11px] text-[#E9E2D5]/50 mt-6 max-w-md mx-auto">
          {reviewStats.sourceNote}
        </p>
      </div>
    </section>
  );
}

