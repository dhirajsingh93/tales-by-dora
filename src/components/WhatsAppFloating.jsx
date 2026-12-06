import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { brandInfo } from '../data/brandInfo';

export default function WhatsAppFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${brandInfo.contact.whatsapp}?text=${encodeURIComponent(
    'Hello TalesByDora Concierge, I would like to enquire about designing a bespoke luxury travel journey.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-72 bg-[#0D211D] text-[#F7F4ED] p-4 rounded-xl shadow-2xl border border-[#C6A875]/40 animate-fade-in backdrop-blur-md">
          <div className="flex items-center justify-between pb-2 border-b border-[#142D27]">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">TalesByDora Concierge</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-[#E9E2D5]/70 hover:text-white transition-colors"
              aria-label="Close WhatsApp chat card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-[#E9E2D5] mt-2.5 leading-relaxed">
            Connect directly with a dedicated travel designer. We assist with instant itinerary queries, visa guidelines & customized bookings.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 inline-flex items-center justify-center w-full py-2 px-3 text-xs font-semibold tracking-wider uppercase bg-[#C6A875] text-[#0D211D] rounded hover:bg-[#D9C197] transition-colors"
          >
            Start WhatsApp Chat
          </a>
        </div>
      )}

      <div className="flex items-center space-x-2">
        {/* {!isOpen && (
        //   <span className="hidden md:inline-block bg-[#0D211D]/90 text-[#F7F4ED] text-xs px-3 py-1.5 rounded-full border border-[#C6A875]/30 shadow-lg backdrop-blur-sm tracking-wide">
        //     Chat with Concierge
        //   </span>
        )} */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open WhatsApp Concierge"
          className="relative w-14 h-14 rounded-full bg-[#142D27] hover:bg-[#0D211D] border-2 border-[#C6A875] text-[#C6A875] shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#0D211D] animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#0D211D]" />
          <MessageCircle className="w-7 h-7 text-[#C6A875] group-hover:rotate-12 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}

