import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { brandInfo } from '../data/brandInfo';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Terms & Conditions — Booking Agreement & Policies"
        description="Terms and conditions governing bespoke luxury travel planning, payments, cancellations, and visa facilitation by TalesByDora."
      />

      {/* Header */}
      <section className="relative pt-36 pb-16 bg-[#0D211D] text-[#F7F4ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#E9E2D5]/70">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <span className="text-[#C6A875]">Terms & Conditions</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED]">
            Terms of Service & Booking Conditions
          </h1>
          <p className="text-xs text-[#E9E2D5]/70">
            TalesByDora (Assotech Business Cresterra, Sector 135, Noida, Uttar Pradesh 201301, India)
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-[#242622]/85 leading-relaxed">
        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">1. Introduction & Acceptance</h2>
          <p>
            These Terms & Conditions constitute the legally binding agreement between you (the "Client" or "Traveler") and <strong>TalesByDora</strong> (also referred to as "Tales by Dora", "we", "us", or "our"). By requesting an itinerary, submitting an enquiry via our Smart Travel Planner, or confirming a bespoke booking, you signify your unreserved acceptance of these terms.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">2. Bespoke Itinerary Design & Bookings</h2>
          <p>
            All itineraries presented by TalesByDora are customized to the client's specifications. Quotes are subject to property availability, seasonal airline tariff adjustments, and foreign exchange fluctuations until confirmed by an agreed deposit and formal confirmation voucher.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">3. Visa Assistance & Travel Documentation</h2>
          <p>
            TalesByDora provides expert guidance, document verification, and appointment coordination for tourist visas (e.g., Schengen, UK, UAE, Australia). However, <strong>the ultimate grant or refusal of any visa or entry permit remains at the sole and absolute discretion of the respective sovereign embassy, consulate, or immigration authority</strong>. TalesByDora cannot be held liable for delays, refusals, or decisions made by government bodies.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">4. Payments, Cancellations & Refunds</h2>
          <p>
            Due to the exclusive nature of luxury boutique accommodations, private aviation, and private yacht charters, cancellation terms depend on specific provider rules disclosed in your personalized booking dossier. Any applicable refunds are processed back through the original payment channel less non-refundable airline and supplier costs. Comprehensive travel insurance is strongly advised for all international journeys.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">5. Travel with Purpose: Tree Planting Covenant</h2>
          <p>
            TalesByDora commits to planting 10 indigenous trees at or near the destination region for every completed journey booking. GPS coordinates and a digital certificate of planting will be issued to the traveler. This environmental covenant is executed independently at no additional surcharge to the traveler.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">6. Jurisdiction & Dispute Resolution</h2>
          <p>
            These terms are governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in Noida / Gautam Buddha Nagar, Uttar Pradesh, India.
          </p>
        </div>
      </section>
    </div>
  );
}

