import React, { useState } from 'react';
import { brandInfo } from '../data/brandInfo';
import { Sparkles, Compass, Sliders, HeartHandshake } from 'lucide-react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [
    <Compass className="w-5 h-5" />,
    <Sliders className="w-5 h-5" />,
    <Sparkles className="w-5 h-5" />,
    <HeartHandshake className="w-5 h-5" />
  ];

  return (
    <section className="py-24 bg-[#F7F4ED] text-[#242622] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27] block mb-2">
            The Bespoke Method
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#142D27] leading-tight">
            How Your Journey Unfolds
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C6A875] mx-auto mt-4 mb-5" />
          <p className="text-sm text-[#242622]/75 leading-relaxed">
            From your very first conversation to your return flight home, we engineer every milestone with meticulous precision and human care.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Subtle Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-12 left-12 right-12 h-[1px] bg-gradient-to-r from-[#C6A875]/20 via-[#C6A875]/80 to-[#C6A875]/20 z-0" />

          {brandInfo.coreValues.map((val, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <div
                key={val.step}
                onMouseEnter={() => setActiveStep(idx)}
                className={`relative z-10 bg-white p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  isCurrent
                    ? 'border-[#C6A875] shadow-xl -translate-y-1.5'
                    : 'border-[#E9E2D5] shadow-sm hover:border-[#C6A875]/50'
                }`}
              >
                <div>
                  {/* Step Monogram and Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-bold text-[#142D27]/20 group-hover:text-[#C6A875]">
                      {val.step}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        isCurrent
                          ? 'bg-[#142D27] text-[#C6A875]'
                          : 'bg-[#F7F4ED] text-[#142D27]'
                      }`}
                    >
                      {stepIcons[idx]}
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-[#142D27] mb-1 font-medium">
                    {val.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#C6A875] tracking-wide mb-3">
                    {val.tagline}
                  </p>

                  <p className="text-xs text-[#242622]/70 leading-relaxed">
                    {val.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E9E2D5]/60 flex items-center justify-between">
                  <span className="text-[10px] tracking-widest uppercase text-[#142D27]/50">
                    Step {val.step} of 04
                  </span>
                  <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-[#C6A875]' : 'bg-[#E9E2D5]'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

