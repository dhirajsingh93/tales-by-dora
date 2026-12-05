import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { experiences } from '../data/experiences';

export default function ExperiencesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? experiences
    : experiences.filter((e) => e.id === activeTab);

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Curated Travel Experiences & Luxury Themes"
        description="From secluded honeymoon escapes to multigenerational family adventures and solo spiritual renewals. Explore tailor-made travel styles by TalesByDora."
      />

      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=2000&q=80"
            alt="Scenic ocean journey"
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Signature Travel Styles
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            Curated Experiences
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            Every journey begins with a feeling. Select your preferred travel rhythm and let us choreograph every detail around your vision.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-[#142D27] border-b border-[#C6A875]/20 sticky top-16 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center overflow-x-auto space-x-2 no-scrollbar">
            <button
              onClick={() => setActiveTab('all')}
              className={`text-xs uppercase tracking-widest px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeTab === 'all'
                  ? 'bg-[#C6A875] text-[#0D211D] font-semibold'
                  : 'text-[#E9E2D5]/70 hover:text-white bg-[#0D211D]'
              }`}
            >
              All Styles
            </button>
            {experiences.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`text-xs uppercase tracking-widest px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  activeTab === exp.id
                    ? 'bg-[#C6A875] text-[#0D211D] font-semibold'
                    : 'text-[#E9E2D5]/70 hover:text-white bg-[#0D211D]'
                }`}
              >
                {exp.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences Showcase */}
      <section className="py-20 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {filtered.map((exp, idx) => (
            <div
              key={exp.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Photo */}
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E9E2D5] h-[420px] relative group">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#0D211D]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-[#C6A875] border border-[#C6A875]/30">
                    Bespoke Theme
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#142D27]">
                    0{idx + 1} • Travel Style
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#142D27] mt-1 leading-tight">
                    {exp.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#C6A875] tracking-wide mt-1">
                    {exp.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#242622]/80 leading-relaxed font-light">
                  {exp.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 pt-2">
                  <p className="text-[11px] uppercase tracking-wider text-[#142D27] font-semibold">
                    Signature Inclusions:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#242622]/75">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A875] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Curator Note */}
                <div className="p-4 bg-white rounded-xl border border-[#E9E2D5] text-xs text-[#242622]/70 italic border-l-4 border-l-[#C6A875]">
                  "{exp.curatorNote}"
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <Link
                    to={`/plan?style=${encodeURIComponent(exp.title)}`}
                    className="inline-flex items-center space-x-2 px-6 py-3.5 bg-[#142D27] hover:bg-[#0D211D] text-[#C6A875] text-xs font-semibold uppercase tracking-[0.18em] rounded shadow-md transition-all"
                  >
                    <span>Design This Experience</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

