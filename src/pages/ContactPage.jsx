import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { brandInfo } from '../data/brandInfo';
import { api } from '../services/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [status, setStatus] = useState({ state: 'idle', message: '', refId: null, sentData: null });
  const [faqOpen, setFaqOpen] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setStatus({ state: 'error', message: 'Please complete all required fields.', refId: null, sentData: null });
      return;
    }

    setStatus({ state: 'loading', message: '', refId: null, sentData: null });
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        travelType: formData.subject,
        notes: formData.message,
        source: 'Contact Page Inquiry'
      };

      const res = await api.submitEnquiry(payload);

      setStatus({
        state: 'success',
        message: `Your message has been received (Ref: ${res.referenceId}). Our concierge team will reach out promptly.`,
        refId: res.referenceId,
        sentData: payload
      });
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch {
      setStatus({ state: 'error', message: 'Submission failed. Please contact us directly via WhatsApp.', refId: null, sentData: null });
    }
  };

  const faqs = [
    {
      q: "How does TalesByDora personalize international travel itineraries?",
      a: "Every journey begins with a private consultation. We explore your travel rhythm, preferences, aesthetic, and expectations. We don't book pre-packaged tours; we handcraft each day, selecting boutique accommodations, private guides, and exclusive experiences tailored specifically for you."
    },
    {
      q: "Do you handle behind-the-scenes visas, flights, and foreign exchange?",
      a: "Yes. TalesByDora provides comprehensive end-to-end travel logistics. We assist with tourist visa documentation and appointments (Schengen, UAE, Australia, etc.), book domestic and international boutique aviation, arrange verified forex currency cards, and provide private airport fast-track transfers."
    },
    {
      q: "How does the 'Plant A Tree' sustainability initiative work?",
      a: "For every single trip booked with TalesByDora, we plant 10 indigenous trees at the traveler's destination to offset carbon footprints. Upon booking confirmation, each traveler receives verified GPS geolocation coordinates and a personalized certificate of planting."
    },
    {
      q: "What is your 24/7 dedicated concierge service?",
      a: "While you are traveling, a dedicated private travel designer is available 24/7 via private WhatsApp and phone. Whether you need a sudden restaurant reservation change, a flight reschedule, or spontaneous local recommendations, your concierge is always standing by."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Contact Our Private Travel Concierge"
        description="Connect with TalesByDora private travel designers. Located at Assotech Business Cresterra, Noida. Call +91 93549 10181 or email info@talesbydora.com."
      />

      {/* Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
            alt="Luxury architecture"
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D211D] via-[#0D211D]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Private Concierge
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F7F4ED] leading-tight">
            Connect With Us
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D5]/80 max-w-2xl mx-auto font-light leading-relaxed">
            Begin the conversation. Our senior travel curators are ready to help shape your next extraordinary international escape.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-[#F7F4ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#142D27]">
                  Direct Channels
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#142D27] leading-tight mt-1">
                  We are here for you.
                </h2>
                <div className="w-16 h-[1.5px] bg-[#C6A875] mt-4 mb-4" />
                <p className="text-xs sm:text-sm text-[#242622]/70 leading-relaxed font-light">
                  Whether you have an immediate destination inquiry or wish to discuss a bespoke celebration months in advance, our team welcomes your correspondence.
                </p>
              </div>

              {/* Verified Contact Details Cards */}
              <div className="space-y-4">
                <div className="p-5 bg-white rounded-2xl border border-[#E9E2D5] flex items-start space-x-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#142D27] text-[#C6A875] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#142D27]/50 font-semibold">
                      Telephone & WhatsApp
                    </p>
                    <a
                      href={`tel:${brandInfo.contact.phone}`}
                      className="font-serif text-lg text-[#142D27] hover:text-[#C6A875] transition-colors font-medium block"
                    >
                      {brandInfo.contact.phoneDisplay}
                    </a>
                    <span className="text-[11px] text-[#242622]/60 mt-0.5 block">
                      Dedicated Concierge Desk: +91 93549 10181
                    </span>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-[#E9E2D5] flex items-start space-x-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#142D27] text-[#C6A875] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#142D27]/50 font-semibold">
                      Official Inquiries
                    </p>
                    <a
                      href={`mailto:${brandInfo.contact.email}`}
                      className="font-serif text-lg text-[#142D27] hover:text-[#C6A875] transition-colors font-medium block"
                    >
                      {brandInfo.contact.email}
                    </a>
                    <span className="text-[11px] text-[#242622]/60 mt-0.5 block">
                      Responses typically within 4 business hours
                    </span>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-[#E9E2D5] flex items-start space-x-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#142D27] text-[#C6A875] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#142D27]/50 font-semibold">
                      Headquarters
                    </p>
                    <p className="font-serif text-base text-[#142D27] font-medium leading-snug">
                      Assotech Business Cresterra
                    </p>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Sector 135, Noida - 201301, Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Quick Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${brandInfo.contact.whatsapp}?text=${encodeURIComponent(
                    'Hello TalesByDora Concierge, I would like to enquire about bespoke luxury travel.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#142D27] hover:bg-[#0D211D] text-[#C6A875] rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 border border-[#C6A875]/40 shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A875]" />
                  <span>Connect Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-[#E9E2D5] shadow-xl">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C6A875]">
                Send An Inquiry
              </span>
              <h3 className="font-serif text-3xl text-[#142D27] mt-1 mb-6">
                Tell Us About Your Travel Plans
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Shalini Singhal"
                    className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. shalini@domain.com"
                      className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98123 45678"
                      className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                    Nature of Inquiry
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                  >
                    <option>General Journey Inquiry</option>
                    <option>Honeymoon Curation</option>
                    <option>Family Vacation Planning</option>
                    <option>Private Island / Villa Buyout</option>
                    <option>Corporate Retreat</option>
                    <option>Visa & Forex Assistance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                    Message & Destinations of Interest
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about desired destinations, dates, party size, or personal requests..."
                    className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl p-4 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                  />
                </div>

                {status.state === 'success' && (
                  <div className="space-y-3">
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>{status.message}</span>
                    </div>

                    {status.sentData && (
                      <a
                        href={`https://wa.me/${brandInfo.contact.whatsapp}?text=${encodeURIComponent(
                          `*New Contact Inquiry (Ref: ${status.refId})*\n\n` +
                          `• Name: ${status.sentData.name}\n` +
                          `• Phone: ${status.sentData.phone}\n` +
                          `• Email: ${status.sentData.email}\n` +
                          `• Subject: ${status.sentData.travelType}\n` +
                          (status.sentData.notes ? `• Message: ${status.sentData.notes}\n` : '') +
                          `\nHello TalesByDora team, please review my inquiry.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Details to Concierge via WhatsApp</span>
                      </a>
                    )}
                  </div>
                )}
                {status.state === 'error' && (
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs">
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="w-full py-4 bg-[#C6A875] hover:bg-[#D9C197] disabled:opacity-50 text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded-xl shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{status.state === 'loading' ? 'Transmitting Message...' : 'Send Message To Concierge'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#0D211D] text-[#F7F4ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C6A875]">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F4ED]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = faqOpen === i;
              return (
                <div
                  key={i}
                  className="bg-[#142D27] rounded-2xl border border-[#C6A875]/20 overflow-hidden"
                >
                  <button
                    onClick={() => setFaqOpen(isOpen ? -1 : i)}
                    className="w-full p-5 text-left flex items-center justify-between"
                  >
                    <span className="font-serif text-lg text-[#F7F4ED] font-medium pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C6A875] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-[#E9E2D5]/80 leading-relaxed border-t border-[#0D211D]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

