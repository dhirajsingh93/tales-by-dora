import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Clock, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import TravelJournalCard from '../components/TravelJournalCard';
import { stories } from '../data/stories';

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Travel Stories & Editorial Journal — Tales by Dreamer"
        description="First-person narratives, traveler essays, and behind-the-scenes dispatches on mindful luxury travel, curated by TalesByDora."
      />

      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
            alt="Open travel journal"
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Tales by Dreamer
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            The Travel Journal
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            Personal reflections, slow travel insights, and first-hand dispatches from our global community of mindful wanderers.
          </p>
        </div>
      </section>

      {/* Editorial Journal Grid */}
      <section className="py-24 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, idx) => (
              <TravelJournalCard
                key={story.id}
                story={story}
                isFeatured={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

