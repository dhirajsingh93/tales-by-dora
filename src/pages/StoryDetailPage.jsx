import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, ChevronRight, ArrowLeft, ArrowRight, Share2, Trees } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { stories } from '../data/stories';

export default function StoryDetailPage() {
  const { slug } = useParams();
  const story = stories.find((s) => s.slug === slug || s.id === slug);

  if (!story) {
    return (
      <div className="min-h-screen bg-[#0D211D] text-[#F7F4ED] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-4xl mb-4">Article Not Found</h1>
        <p className="text-sm text-[#E9E2D5]/70 max-w-md mb-6">
          The requested journal dispatch could not be found.
        </p>
        <Link
          to="/stories"
          className="px-6 py-3 bg-[#C6A875] text-[#0D211D] text-xs font-semibold uppercase tracking-widest rounded"
        >
          View All Journal Stories
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title={story.title}
        description={story.subtitle}
      />

      {/* Header */}
      <section className="relative pt-36 pb-20 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#E9E2D5]/70">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <Link to="/stories" className="hover:text-white">Journal</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <span className="text-[#C6A875] truncate max-w-[200px]">{story.title}</span>
          </div>

          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C6A875] font-semibold bg-[#142D27] px-3 py-1 rounded-full border border-[#C6A875]/30 inline-block">
              {story.destination}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#F7F4ED] leading-tight">
              {story.title}
            </h1>
            <p className="font-serif italic text-base sm:text-xl text-[#E9E2D5]/90">
              {story.subtitle}
            </p>
          </div>

          {/* Author Meta */}
          <div className="flex items-center space-x-4 pt-4 border-t border-[#142D27]">
            <img
              src={story.authorAvatar}
              alt={story.author}
              className="w-11 h-11 rounded-full object-cover border-2 border-[#C6A875]"
            />
            <div>
              <p className="text-sm font-semibold text-[#F7F4ED]">{story.author}</p>
              <div className="flex items-center space-x-3 text-xs text-[#E9E2D5]/60 mt-0.5">
                <span>{story.authorRole}</span>
                <span>•</span>
                <span className="flex items-center">
                  <Clock className="w-3 h-3 mr-1 text-[#C6A875]" />
                  {story.readTime}
                </span>
                <span>•</span>
                <span>{story.date}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Photography */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E9E2D5] max-h-[500px]">
          <img
            src={story.heroImage}
            alt={story.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        {/* Pull Quote */}
        {story.pullQuote && (
          <div className="border-l-4 border-[#C6A875] pl-6 py-2 my-6">
            <blockquote className="font-serif italic text-xl sm:text-2xl text-[#142D27] leading-relaxed">
              "{story.pullQuote}"
            </blockquote>
          </div>
        )}

        {/* Narrative Paragraphs */}
        <div className="space-y-6 text-sm sm:text-base text-[#242622]/85 leading-relaxed font-light">
          {story.content.map((p, i) => (
            <p key={i}>
              {i === 0 && (
                <span className="font-serif text-5xl font-bold float-left mr-3 leading-none text-[#142D27]">
                  {p.charAt(0)}
                </span>
              )}
              {i === 0 ? p.slice(1) : p}
            </p>
          ))}
        </div>

        {/* Sustainability Note */}
        <div className="bg-[#142D27] text-[#F7F4ED] p-6 rounded-2xl border border-[#C6A875]/30 flex items-center space-x-4 my-8">
          <Trees className="w-8 h-8 text-emerald-400 shrink-0" />
          <div className="text-xs">
            <p className="font-serif text-sm text-[#C6A875] font-semibold">TalesByDora Green Initiative</p>
            <p className="text-[#E9E2D5]/80 mt-0.5">
              Every trip booked with TalesByDora plants 10 indigenous trees at your destination with GPS certificate tracking.
            </p>
          </div>
        </div>

        {/* Article Bottom Actions */}
        <div className="pt-8 border-t border-[#E9E2D5] flex items-center justify-between">
          <Link
            to="/stories"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#142D27] hover:text-[#C6A875] font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>

          <Link
            to="/plan"
            className="px-6 py-3 bg-[#C6A875] text-[#0D211D] text-xs font-semibold uppercase tracking-widest rounded shadow-md hover:bg-[#D9C197] transition-all"
          >
            Plan A Similar Journey
          </Link>
        </div>
      </article>
    </div>
  );
}

