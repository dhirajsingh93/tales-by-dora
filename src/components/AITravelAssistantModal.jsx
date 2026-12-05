import React, { useState } from 'react';
import { Sparkles, X, Send, Compass, ArrowRight, Clock, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AITravelAssistantModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const quickPrompts = [
    "I want a 5-day honeymoon trip under ₹1.5 lakh",
    "Family vacation in Switzerland with scenic trains",
    "Solo luxury wellness retreat in Bali for 7 days",
    "Private desert safari and luxury yacht in Dubai"
  ];

  const handleAsk = async (queryText) => {
    const textToSearch = queryText || query;
    if (!textToSearch.trim()) return;

    setLoading(true);
    try {
      const res = await api.askAITravelAssistant({ query: textToSearch });
      setResponse(res);
    } catch (err) {
      console.error('AI assistant error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlanWithRecommendation = (rec) => {
    onClose();
    navigate(`/plan?destination=${encodeURIComponent(rec.matchedDestination)}&style=${encodeURIComponent(rec.itineraryTitle)}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0D211D] border border-[#C6A875]/40 rounded-2xl shadow-2xl text-[#F7F4ED] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#142D27] flex items-center justify-between bg-gradient-to-r from-[#0D211D] to-[#142D27]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#C6A875]/15 border border-[#C6A875]/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#C6A875]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-serif text-xl tracking-wide text-[#F7F4ED]">Dora AI Concierge</h3>
                <span className="text-[10px] tracking-widest uppercase bg-[#C6A875]/20 text-[#C6A875] px-2 py-0.5 rounded-full border border-[#C6A875]/30">
                  Intelligent Curator
                </span>
              </div>
              <p className="text-xs text-[#E9E2D5]/70 mt-0.5">
                Tell us your aspirations, budget, or dream destination
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#E9E2D5]/60 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
            aria-label="Close assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Quick suggestions */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[#C6A875] mb-2.5 font-medium">
              Inspiration Prompts
            </p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(prompt);
                    handleAsk(prompt);
                  }}
                  className="text-xs bg-[#142D27]/80 hover:bg-[#C6A875]/15 border border-[#E9E2D5]/10 hover:border-[#C6A875]/50 px-3 py-1.5 rounded-full text-[#E9E2D5] transition-all text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Assistant Response Card */}
          {loading && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#C6A875] border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-serif italic text-[#C6A875]">
                Curating extraordinary luxury itineraries...
              </p>
            </div>
          )}

          {response && !loading && (
            <div className="bg-[#142D27]/60 border border-[#C6A875]/30 rounded-xl p-5 space-y-4 animate-fade-in">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-xs text-[#C6A875] tracking-widest uppercase">
                    <Compass className="w-4 h-4" />
                    <span>Curated Match: {response.recommendation.matchedDestination}</span>
                  </div>
                  <h4 className="font-serif text-2xl text-[#F7F4ED] mt-1">
                    {response.recommendation.itineraryTitle}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-[11px] uppercase tracking-wider text-[#E9E2D5]/60 block">Indicative Budget</span>
                  <span className="text-sm font-semibold text-[#C6A875]">{response.recommendation.estimatedBudget}</span>
                </div>
              </div>

              <p className="text-sm text-[#E9E2D5] leading-relaxed border-l-2 border-[#C6A875] pl-3 italic">
                "{response.recommendation.whyThisMatches}"
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs bg-[#0D211D]/80 p-3 rounded-lg border border-[#E9E2D5]/10">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#C6A875]" />
                  <span>Duration: {response.recommendation.idealDuration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#C6A875]" />
                  <span>Best Season: {response.recommendation.bestSeason}</span>
                </div>
              </div>

              {/* Suggested Pacing */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C6A875] mb-2 font-medium">
                  Suggested Itinerary Pacing
                </p>
                <div className="space-y-1.5">
                  {response.recommendation.suggestedPacing.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-[#E9E2D5]/90">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C6A875] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2 text-xs text-[#E9E2D5]/70 bg-emerald-950/30 p-2.5 rounded border border-emerald-800/30">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{response.recommendation.sustainabilityNote}</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handlePlanWithRecommendation(response.recommendation)}
                  className="w-full py-3 px-4 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] font-semibold text-xs tracking-widest uppercase rounded flex items-center justify-center space-x-2 transition-all shadow-lg"
                >
                  <span>Customize This Journey In Travel Planner</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-[#142D27] bg-[#091815]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 7 days romantic holiday in Switzerland with scenic trains..."
              className="flex-1 bg-[#142D27] border border-[#E9E2D5]/20 rounded-lg px-4 py-3 text-xs text-[#F7F4ED] placeholder-[#E9E2D5]/40 focus:outline-none focus:border-[#C6A875] transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-[#C6A875] hover:bg-[#D9C197] disabled:opacity-50 text-[#0D211D] p-3 rounded-lg transition-colors flex items-center justify-center"
              aria-label="Send query"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

