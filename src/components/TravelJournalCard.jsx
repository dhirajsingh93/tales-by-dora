import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';

export default function TravelJournalCard({ story, isFeatured = false }) {
  return (
    <article
      className={`group bg-white rounded-2xl border border-[#E9E2D5] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:border-[#C6A875]/50 flex flex-col justify-between ${
        isFeatured ? 'lg:col-span-2 md:grid md:grid-cols-2 gap-6' : ''
      }`}
    >
      {/* Image Container */}
      <div className={`overflow-hidden relative ${isFeatured ? 'h-full min-h-[320px]' : 'h-60'}`}>
        <img
          src={story.heroImage}
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-[#0D211D]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-[#C6A875] border border-[#C6A875]/30">
          {story.destination}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-xs text-[#242622]/60">
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#C6A875]" />
              {story.readTime}
            </span>
            <span>•</span>
            <span>{story.date}</span>
          </div>

          <h3
            className={`font-serif text-[#142D27] group-hover:text-[#C6A875] transition-colors leading-tight ${
              isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            <Link to={`/stories/${story.slug}`}>
              {story.title}
            </Link>
          </h3>

          <p className="text-xs text-[#242622]/70 leading-relaxed line-clamp-3">
            {story.subtitle}
          </p>
        </div>

        {/* Author & Read More */}
        <div className="pt-4 border-t border-[#E9E2D5] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <img
              src={story.authorAvatar}
              alt={story.author}
              className="w-7 h-7 rounded-full object-cover border border-[#C6A875]"
            />
            <div className="text-left">
              <p className="text-xs font-medium text-[#142D27] leading-none">
                {story.author}
              </p>
              <p className="text-[10px] text-[#242622]/50 mt-0.5">
                {story.authorRole}
              </p>
            </div>
          </div>

          <Link
            to={`/stories/${story.slug}`}
            className="text-xs uppercase tracking-widest text-[#142D27] group-hover:text-[#C6A875] flex items-center space-x-1 font-semibold transition-colors"
          >
            <span>Read Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

