import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { brandInfo } from '../data/brandInfo';
import { destinations } from '../data/destinations';
import { api } from '../services/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ state: 'loading', message: '' });
    try {
      const res = await api.subscribeNewsletter(email);
      setStatus({ state: 'success', message: res.message || 'Subscribed successfully.' });
      setEmail('');
    } catch {
      setStatus({ state: 'error', message: 'Subscription failed. Please try again.' });
    }
  };

  return (
    <footer className="bg-[#0D211D] text-[#F7F4ED] border-t border-[#C6A875]/20 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle background ambient gold glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C6A875]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#142D27]">
          {/* Brand Intro Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-[#C6A875] flex items-center justify-center bg-[#142D27]">
                <span className="font-serif font-bold text-xl text-[#C6A875]">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.14em] text-[#F7F4ED] uppercase font-medium">
                  TalesByDora
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#C6A875] uppercase -mt-0.5">
                  Travel Beyond Dreams
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#E9E2D5]/80 leading-relaxed max-w-md">
              A private luxury travel company curating extraordinary, personalized international journeys. 
              We blend unhurried luxury with conscious purpose—planting 10 trees for every journey and championing a women-led workforce.
            </p>

            {/* Impact Badges */}
            <div className="pt-2 flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 text-[11px] text-[#C6A875] bg-[#142D27] px-3 py-1.5 rounded-full border border-[#C6A875]/20">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>10 Trees Planted Per Trip</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-[#C6A875] bg-[#142D27] px-3 py-1.5 rounded-full border border-[#C6A875]/20">
                <HeartHandshake className="w-3.5 h-3.5 text-[#C6A875]" />
                <span>Women-Led Team</span>
              </div>
            </div>
          </div>

          {/* Curated Destinations */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A875] mb-4">
              Destinations
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E9E2D5]/70">
              {destinations.slice(0, 6).map((dest) => (
                <li key={dest.id}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="hover:text-[#C6A875] transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/destinations" className="text-[#C6A875] hover:underline">
                  All Destinations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A875] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E9E2D5]/70">
              <li>
                <Link to="/about" className="hover:text-[#C6A875] transition-colors">
                  Our Story & Mission
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#C6A875] transition-colors">
                  Curated Experiences
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-[#C6A875] transition-colors">
                  Tales Journal
                </Link>
              </li>
              <li>
                <Link to="/plan" className="hover:text-[#C6A875] transition-colors font-medium text-[#C6A875]">
                  Plan Your Journey
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C6A875] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#C6A875] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-[#C6A875] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A875] mb-4">
              The Private Dispatch
            </h4>
            <p className="text-xs text-[#E9E2D5]/70 leading-relaxed mb-4">
              Receive secret hideaways, seasonal travel dispatches, and private previews.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#142D27] border border-[#E9E2D5]/20 rounded px-3 py-2 text-xs text-[#F7F4ED] placeholder-[#E9E2D5]/40 focus:outline-none focus:border-[#C6A875] transition-colors"
                />
                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="absolute right-1 top-1 bottom-1 px-3 bg-[#C6A875] text-[#0D211D] rounded text-xs hover:bg-[#D9C197] transition-colors flex items-center justify-center disabled:opacity-50"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>

              {status.state === 'success' && (
                <div className="flex items-center space-x-1.5 text-[11px] text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.state === 'error' && (
                <p className="text-[11px] text-rose-400">{status.message}</p>
              )}
            </form>

            <div className="mt-6 pt-4 border-t border-[#142D27]">
              <div className="space-y-2 text-xs text-[#E9E2D5]/80">
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-[#C6A875] shrink-0" />
                  <span>{brandInfo.contact.phoneDisplay}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-[#C6A875] shrink-0" />
                  <span>{brandInfo.contact.email}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A875] shrink-0 mt-0.5" />
                  <span className="text-[11px] text-[#E9E2D5]/70 leading-tight">
                    {brandInfo.contact.address}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E9E2D5]/50 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} {brandInfo.name} (Tales by Dora). All rights reserved. Travel Beyond Dreams.
          </div>

          <div className="flex items-center space-x-6">
            <a
              href={brandInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E9E2D5]/60 hover:text-[#C6A875] transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href={brandInfo.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E9E2D5]/60 hover:text-[#C6A875] transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.595 0 9 1.582 9 4.615V8z"/>
              </svg>
            </a>
            <a
              href={brandInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E9E2D5]/60 hover:text-[#C6A875] transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
