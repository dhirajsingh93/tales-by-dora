import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { brandInfo } from '../data/brandInfo';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Privacy Policy — Confidentiality & Traveler Data Protection"
        description="TalesByDora respects your privacy. Learn how your passport documents, travel preferences, and personal details are safeguarded."
      />

      {/* Header */}
      <section className="relative pt-36 pb-16 bg-[#0D211D] text-[#F7F4ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#E9E2D5]/70">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3 h-3 text-[#C6A875]" />
            <span className="text-[#C6A875]">Privacy Policy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED]">
            Privacy & Data Governance
          </h1>
          <p className="text-xs text-[#E9E2D5]/70">
            Last Updated: November 2026 • TalesByDora (Demo Luxury Studio, New Delhi, India)
          </p>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-[#242622]/85 leading-relaxed">
        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">1. Our Commitment to Client Confidentiality</h2>
          <p>
            At TalesByDora, client discretion and security are paramount. This Privacy Policy details how we collect, handle, process, and safeguard personal information obtained through <strong>talesbydora.com</strong>, travel planning consultations, and concierge communication channels.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">2. Information Collected For Travel Planning</h2>
          <p>
            To architect tailor-made travel itineraries, provide visa assistance, and coordinate international bookings, we collect:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#242622]/75">
            <li>Contact details: Name, email address, telephone/WhatsApp number, residential address.</li>
            <li>Travel preferences: Desired destinations, dates, party composition, budget brackets, airline cabin tier, accommodation style.</li>
            <li>Logistical documentation: Passports, national identity documents, flight schedules, visa submission forms (handled via encrypted channels).</li>
            <li>Specialized preferences: Dietary requirements, anniversary milestones, mobility requests.</li>
          </ul>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">3. Purpose and Use of Your Data</h2>
          <p>
            Your information is utilized strictly to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#242622]/75">
            <li>Design and finalize bespoke travel itineraries.</li>
            <li>Facilitate airline bookings, boutique property reservations, and private transfers.</li>
            <li>Process visa applications and forex advisory services as authorized by you.</li>
            <li>Send GPS coordinates and verification certificates for your 10 planted trees under our sustainability initiative.</li>
            <li>Provide round-the-clock 24/7 concierge support during active journeys.</li>
          </ul>
          <p className="pt-2">
            <strong>TalesByDora never sells, rents, or monetizes client data to third-party marketing brokers.</strong>
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">4. Security of Visa & Identity Documents</h2>
          <p>
            All sensitive documents collected for tourist visa processing are transmitted over secure, encrypted protocols and stored with strict role-based access restricted solely to designated visa specialists. Documents are purged in accordance with international travel compliance guidelines following the completion of your journey.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#E9E2D5] space-y-2">
          <h2 className="font-serif text-xl text-[#142D27] font-semibold">5. Contact Our Privacy Officer</h2>
          <p>
            For any questions, data access requests, or deletion inquiries regarding your personal information, please write to us at:
          </p>
          <p className="font-mono text-xs text-[#142D27] pt-1">
            Email: <a href="mailto:demo@talesbydora.com" className="text-[#C6A875] underline">demo@talesbydora.com</a> <br />
            Attention: Privacy & Compliance Officer <br />
            TalesByDora, Demo Luxury Studio, Suite 402, Connaught Place, New Delhi - 110001, India.
          </p>
        </div>
      </section>
    </div>
  );
}

