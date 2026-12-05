import React, { useState, useMemo } from 'react';
import { Search, Filter, Compass, SlidersHorizontal } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import DestinationCard from '../components/DestinationCard';
import DestinationMap from '../components/DestinationMap';
import { destinations } from '../data/destinations';

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');

  const regions = ['All', 'Europe', 'Southeast Asia', 'Indian Ocean', 'Middle East', 'Oceania'];
  const experienceTypes = ['All', 'Honeymoon', 'Luxury Retreat', 'Family Adventures', 'Culture & Art', 'Solo Travel', 'Wellness'];

  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.signaturePackage.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRegion =
        selectedRegion === 'All' ||
        (selectedRegion === 'Europe' && (dest.region.includes('Europe') || dest.country === 'Switzerland' || dest.country === 'Italy')) ||
        (selectedRegion === 'Southeast Asia' && (dest.region === 'Southeast Asia' || dest.country === 'Indonesia' || dest.country === 'Thailand')) ||
        (selectedRegion === 'Indian Ocean' && (dest.region === 'Indian Ocean' || dest.name === 'Maldives' || dest.name === 'Mauritius')) ||
        (selectedRegion === 'Middle East' && (dest.region === 'Middle East' || dest.name.includes('Dubai'))) ||
        (selectedRegion === 'Oceania' && (dest.region === 'Oceania' || dest.name === 'Australia'));

      const matchesExperience =
        selectedExperience === 'All' ||
        dest.idealFor.some((exp) => exp.toLowerCase().includes(selectedExperience.toLowerCase().slice(0, 5)));

      return matchesSearch && matchesRegion && matchesExperience;
    });
  }, [searchQuery, selectedRegion, selectedExperience]);

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Curated Destinations — Bespoke Luxury Escapes"
        description="Explore handpicked luxury destinations across Europe, the Indian Ocean, Southeast Asia, the Middle East, and Australia. Designed exclusively by TalesByDora."
      />

      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2000&q=80"
            alt="Tropical destination"
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Curated World Atlas
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            Extraordinary Destinations
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            From secluded atolls in the Maldives to high alpine peaks in Switzerland, discover sanctuaries tailored around your soul's desire.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar Section */}
      <section className="py-10 bg-[#142D27] text-[#F7F4ED] border-b border-[#C6A875]/20 sticky top-16 z-30 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#C6A875] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by country, city, or style..."
                className="w-full bg-[#0D211D] border border-[#C6A875]/30 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F7F4ED] placeholder-[#E9E2D5]/50 focus:outline-none focus:border-[#C6A875] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#E9E2D5]/60 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Region Filters */}
            <div className="flex items-center overflow-x-auto w-full md:w-auto pb-2 md:pb-0 space-x-2 no-scrollbar">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all duration-200 ${
                    selectedRegion === reg
                      ? 'bg-[#C6A875] text-[#0D211D] font-semibold shadow-md'
                      : 'bg-[#0D211D] text-[#E9E2D5]/70 hover:text-white border border-[#E9E2D5]/10'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Experience Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pt-2 text-xs border-t border-[#0D211D]">
            <span className="text-[10px] uppercase tracking-widest text-[#C6A875] whitespace-nowrap mr-2">
              Filter by Style:
            </span>
            {experienceTypes.map((exp) => (
              <button
                key={exp}
                onClick={() => setSelectedExperience(exp)}
                className={`text-[11px] px-3 py-1 rounded-full whitespace-nowrap transition-all ${
                  selectedExperience === exp
                    ? 'bg-[#E9E2D5] text-[#0D211D] font-semibold'
                    : 'text-[#E9E2D5]/60 hover:text-white'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="py-20 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Summary */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E9E2D5]">
            <p className="text-xs uppercase tracking-widest text-[#142D27] font-semibold">
              Showing {filteredDestinations.length} Curated {filteredDestinations.length === 1 ? 'Haven' : 'Havens'}
            </p>

            {(searchQuery || selectedRegion !== 'All' || selectedExperience !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegion('All');
                  setSelectedExperience('All');
                }}
                className="text-xs text-[#C6A875] hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((dest, idx) => (
                <DestinationCard key={dest.id} destination={dest} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#E9E2D5] p-8 max-w-lg mx-auto space-y-4">
              <Compass className="w-12 h-12 text-[#C6A875] mx-auto" />
              <h3 className="font-serif text-2xl text-[#142D27]">No destinations match your filter</h3>
              <p className="text-xs text-[#242622]/70 leading-relaxed">
                Looking for a private destination not listed in our public portfolio? We design bespoke itineraries anywhere worldwide upon request.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegion('All');
                  setSelectedExperience('All');
                }}
                className="px-6 py-2.5 bg-[#142D27] text-[#C6A875] text-xs uppercase tracking-widest rounded-lg font-medium"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 bg-[#142D27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationMap />
        </div>
      </section>
    </div>
  );
}

