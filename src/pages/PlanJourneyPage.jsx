import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { 
  Compass, 
  Heart, 
  Calendar, 
  Users, 
  Banknote, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  MessageCircle,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import SEOHead from '../components/SEOHead';
import { destinations } from '../data/destinations';
import { experiences } from '../data/experiences';
import { brandInfo } from '../data/brandInfo';
import { api } from '../services/api';

export default function PlanJourneyPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 7-step wizard state
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  // Form Fields
  const [formData, setFormData] = useState({
    destination: searchParams.get('destination') || 'Maldives',
    travelType: searchParams.get('style') || 'Honeymoon Escapes',
    departureDate: '',
    returnDate: '',
    isFlexible: true,
    durationNights: '7 Nights',
    adults: 2,
    children: 0,
    rooms: 1,
    budget: '₹2,00,000 – ₹4,00,000 / person',
    name: '',
    email: '',
    phone: '',
    preferredContact: 'WhatsApp',
    flightPreference: 'Business Class',
    stayPreference: 'Private Overwater Villa / Boutique Suite',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(null);

  // Sync with searchParams on mount
  useEffect(() => {
    const dest = searchParams.get('destination');
    const style = searchParams.get('style');
    if (dest) setFormData((prev) => ({ ...prev, destination: dest }));
    if (style) setFormData((prev) => ({ ...prev, travelType: style }));
  }, [searchParams]);

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1 && !formData.destination) {
      newErrors.destination = 'Please select your preferred destination.';
    }
    if (step === 2 && !formData.travelType) {
      newErrors.travelType = 'Please select your travel style.';
    }
    if (step === 3 && !formData.isFlexible && (!formData.departureDate || !formData.returnDate)) {
      newErrors.dates = 'Please select departure and return dates, or select flexible dates.';
    }
    if (step === 6) {
      if (!formData.name.trim()) newErrors.name = 'Please provide your full name.';
      if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Please provide a valid email address.';
      if (!formData.phone.trim() || formData.phone.length < 8) newErrors.phone = 'Please provide a valid phone or WhatsApp number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep((prev) => prev + 1);
        window.scrollTo({ top: 180, behavior: 'smooth' });
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(6)) {
      setCurrentStep(6);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        destination: formData.destination,
        travelType: formData.travelType,
        departureDate: formData.isFlexible ? `Flexible (${formData.durationNights})` : formData.departureDate,
        returnDate: formData.isFlexible ? 'Flexible' : formData.returnDate,
        travelers: `${formData.adults} Adults, ${formData.children} Children (${formData.rooms} Room${formData.rooms > 1 ? 's' : ''})`,
        budget: formData.budget,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        notes: `Preferred Contact: ${formData.preferredContact}. Flight Tier: ${formData.flightPreference}. Accommodation: ${formData.stayPreference}. Notes: ${formData.specialRequests}`,
        source: 'Smart Travel Planner Wizard'
      };

      const result = await api.submitEnquiry(payload);
      setSubmissionSuccess(result);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.warn('Confetti trigger:', e);
      }
    } catch (err) {
      console.error('Error submitting enquiry:', err);
      setErrors({ submit: 'Unable to submit enquiry right now. Please message us on WhatsApp.' });
    } finally {
      setSubmitting(false);
    }
  };

  const stepsMeta = [
    { num: 1, label: 'Destination', icon: <Compass className="w-4 h-4" /> },
    { num: 2, label: 'Travel Style', icon: <Heart className="w-4 h-4" /> },
    { num: 3, label: 'Timing', icon: <Calendar className="w-4 h-4" /> },
    { num: 4, label: 'Travelers', icon: <Users className="w-4 h-4" /> },
    { num: 5, label: 'Budget Tier', icon: <Banknote className="w-4 h-4" /> },
    { num: 6, label: 'Contact', icon: <UserCheck className="w-4 h-4" /> },
    { num: 7, label: 'Preferences', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#242622]">
      <SEOHead
        title="Plan Your Bespoke Journey — Smart Travel Planner"
        description="Design your custom luxury itinerary in 7 steps. Select destination, dates, travel style, and preferences. Curated by TalesByDora private travel designers."
      />

      {/* Header Banner */}
      <section className="relative pt-36 pb-16 bg-[#0D211D] text-[#F7F4ED] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C6A875]">
            Interactive Travel Architecture
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#F7F4ED] leading-tight">
            Design Your Journey
          </h1>
          <p className="text-xs sm:text-sm text-[#E9E2D5]/80 max-w-xl mx-auto font-light leading-relaxed">
            Step through our 7-step travel designer wizard. Your dedicated senior travel concierge will craft an unrepeatable bespoke itinerary.
          </p>
        </div>
      </section>

      {/* Main Wizard Area */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Tracker */}
          <div className="mb-12 bg-white rounded-2xl p-4 sm:p-6 border border-[#E9E2D5] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-widest text-[#142D27] font-semibold">
                Step 0{currentStep} of 0{totalSteps} — {stepsMeta[currentStep - 1].label}
              </span>
              <span className="text-xs font-mono text-[#C6A875] font-semibold">
                {Math.round((currentStep / totalSteps) * 100)}% Completed
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#E9E2D5] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#C6A875] h-full transition-all duration-500 rounded-full"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>

            {/* Step Pills */}
            <div className="hidden md:flex items-center justify-between mt-4 pt-4 border-t border-[#E9E2D5]/60 text-xs">
              {stepsMeta.map((s) => (
                <button
                  key={s.num}
                  onClick={() => s.num < currentStep && setCurrentStep(s.num)}
                  disabled={s.num > currentStep}
                  className={`flex items-center space-x-1.5 py-1 px-2.5 rounded-lg transition-all ${
                    currentStep === s.num
                      ? 'text-[#142D27] font-semibold bg-[#E9E2D5]'
                      : s.num < currentStep
                      ? 'text-[#C6A875] hover:underline cursor-pointer'
                      : 'text-[#242622]/40 cursor-not-allowed'
                  }`}
                >
                  <span>{s.icon}</span>
                  <span className="tracking-wider">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Steps Box */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-[#E9E2D5] shadow-xl">
              {/* ================= STEP 1: DESTINATION ================= */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 1 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      Where would you like to travel?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Select your desired haven or choose a multi-destination bespoke itinerary.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {destinations.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, destination: d.name })}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          formData.destination === d.name
                            ? 'border-[#C6A875] bg-[#142D27] text-[#F7F4ED] shadow-md ring-2 ring-[#C6A875]/30'
                            : 'border-[#E9E2D5] hover:border-[#C6A875]/60 bg-[#F7F4ED]/50 text-[#142D27]'
                        }`}
                      >
                        <p className="font-serif text-lg font-medium">{d.name}</p>
                        <p className={`text-[10px] mt-0.5 ${formData.destination === d.name ? 'text-[#C6A875]' : 'text-[#242622]/60'}`}>
                          {d.country}
                        </p>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, destination: 'Custom / Multi-Country Journey' })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        formData.destination === 'Custom / Multi-Country Journey'
                          ? 'border-[#C6A875] bg-[#142D27] text-[#F7F4ED] shadow-md ring-2 ring-[#C6A875]/30'
                          : 'border-[#E9E2D5] hover:border-[#C6A875]/60 bg-[#F7F4ED]/50 text-[#142D27]'
                      }`}
                    >
                      <p className="font-serif text-lg font-medium">Bespoke / Multi</p>
                      <p className={`text-[10px] mt-0.5 ${formData.destination === 'Custom / Multi-Country Journey' ? 'text-[#C6A875]' : 'text-[#242622]/60'}`}>
                        Custom Itinerary
                      </p>
                    </button>
                  </div>

                  {errors.destination && (
                    <p className="text-xs text-rose-600">{errors.destination}</p>
                  )}
                </div>
              )}

              {/* ================= STEP 2: TRAVEL TYPE ================= */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 2 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      What is the essence of this journey?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Every travel style informs our choice of properties, private hosts, and daily pacing.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {experiences.map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, travelType: exp.title })}
                        className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 ${
                          formData.travelType === exp.title
                            ? 'border-[#C6A875] bg-[#142D27] text-[#F7F4ED] shadow-md ring-2 ring-[#C6A875]/30'
                            : 'border-[#E9E2D5] hover:border-[#C6A875]/60 bg-[#F7F4ED]/40 text-[#142D27]'
                        }`}
                      >
                        <Heart className={`w-5 h-5 shrink-0 mt-0.5 ${formData.travelType === exp.title ? 'text-[#C6A875]' : 'text-[#142D27]'}`} />
                        <div>
                          <p className="font-serif text-lg font-medium">{exp.title}</p>
                          <p className={`text-xs mt-0.5 line-clamp-1 ${formData.travelType === exp.title ? 'text-[#E9E2D5]/70' : 'text-[#242622]/60'}`}>
                            {exp.tagline}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= STEP 3: DATES & DURATION ================= */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 3 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      When are you planning to embark?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Provide tentative dates or choose flexible timing.
                    </p>
                  </div>

                  {/* Flexible Toggle */}
                  <div className="flex items-center space-x-4 p-4 bg-[#F7F4ED] rounded-xl border border-[#E9E2D5]">
                    <label className="flex items-center space-x-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isFlexible}
                        onChange={(e) => setFormData({ ...formData, isFlexible: e.target.checked })}
                        className="rounded border-[#C6A875] text-[#142D27] focus:ring-[#C6A875]"
                      />
                      <span>My travel dates are flexible</span>
                    </label>
                  </div>

                  {formData.isFlexible ? (
                    <div className="space-y-3">
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold">
                        Desired Duration
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {['5 - 7 Nights', '7 - 10 Nights', '10 - 14 Nights', '14+ Nights'].map((dur) => (
                          <button
                            key={dur}
                            type="button"
                            onClick={() => setFormData({ ...formData, durationNights: dur })}
                            className={`py-3 px-4 rounded-xl border text-xs font-medium transition-all ${
                              formData.durationNights === dur
                                ? 'bg-[#142D27] text-[#C6A875] border-[#C6A875] shadow-sm'
                                : 'bg-white border-[#E9E2D5] text-[#242622]'
                            }`}
                          >
                            {dur}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                          Departure Date
                        </label>
                        <input
                          type="date"
                          value={formData.departureDate}
                          onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                          className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-2.5 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                          Return Date
                        </label>
                        <input
                          type="date"
                          value={formData.returnDate}
                          onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                          className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-2.5 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {errors.dates && <p className="text-xs text-rose-600">{errors.dates}</p>}
                </div>
              )}

              {/* ================= STEP 4: TRAVELERS ================= */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 4 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      How many travelers are in your party?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      We reserve multi-room suites, interconnecting villas, or private estate buyouts accordingly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Adults */}
                    <div className="bg-[#F7F4ED] p-5 rounded-2xl border border-[#E9E2D5] space-y-3">
                      <span className="text-xs uppercase tracking-widest text-[#142D27] font-semibold block">
                        Adults (12+ yrs)
                      </span>
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, adults: Math.max(1, formData.adults - 1) })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="font-serif text-2xl font-semibold text-[#142D27] w-8 text-center">
                          {formData.adults}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, adults: formData.adults + 1 })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="bg-[#F7F4ED] p-5 rounded-2xl border border-[#E9E2D5] space-y-3">
                      <span className="text-xs uppercase tracking-widest text-[#142D27] font-semibold block">
                        Children (Under 12)
                      </span>
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, children: Math.max(0, formData.children - 1) })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="font-serif text-2xl font-semibold text-[#142D27] w-8 text-center">
                          {formData.children}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, children: formData.children + 1 })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Rooms */}
                    <div className="bg-[#F7F4ED] p-5 rounded-2xl border border-[#E9E2D5] space-y-3">
                      <span className="text-xs uppercase tracking-widest text-[#142D27] font-semibold block">
                        Suites / Rooms
                      </span>
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, rooms: Math.max(1, formData.rooms - 1) })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="font-serif text-2xl font-semibold text-[#142D27] w-8 text-center">
                          {formData.rooms}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, rooms: formData.rooms + 1 })}
                          className="w-8 h-8 rounded-lg bg-white border border-[#E9E2D5] text-lg font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 5: BUDGET TIER ================= */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 5 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      What is your anticipated investment?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Allows us to calibrate boutique hotel tiers, private aviation, and exclusive masterclasses.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { tier: '₹95,000 – ₹1,50,000 / person', label: 'Curated Boutique Escape', desc: '4-star superior & private pool villas, chauffeured transfers' },
                      { tier: '₹1,50,000 – ₹3,00,000 / person', label: 'Signature Luxury Escape', desc: '5-star historic chalets & overwater villas, fine dining' },
                      { tier: '₹3,00,000 – ₹6,00,000 / person', label: 'Prestige Connoisseur Tier', desc: 'First class rail, private yacht charters, Michelin reservations' },
                      { tier: '₹6,00,000+ / person', label: 'Ultra-Exclusive Buyout', desc: 'Private aviation, private island buyouts, 24/7 dedicated staff' },
                    ].map((b) => (
                      <button
                        key={b.tier}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: b.tier })}
                        className={`p-5 rounded-2xl border text-left transition-all ${
                          formData.budget === b.tier
                            ? 'border-[#C6A875] bg-[#142D27] text-[#F7F4ED] shadow-md ring-2 ring-[#C6A875]/30'
                            : 'border-[#E9E2D5] hover:border-[#C6A875]/60 bg-[#F7F4ED]/40 text-[#142D27]'
                        }`}
                      >
                        <p className="font-serif text-lg font-medium">{b.tier}</p>
                        <p className={`text-xs font-semibold mt-1 ${formData.budget === b.tier ? 'text-[#C6A875]' : 'text-[#142D27]'}`}>
                          {b.label}
                        </p>
                        <p className={`text-[11px] mt-1 ${formData.budget === b.tier ? 'text-[#E9E2D5]/70' : 'text-[#242622]/60'}`}>
                          {b.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= STEP 6: CONTACT INFORMATION ================= */}
              {currentStep === 6 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 6 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      Who is this journey for?
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Your confidential details are used solely by your designated travel designer.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Raghavendra Sharma"
                        className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                      />
                      {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. raghav@example.com"
                          className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                        />
                        {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98100 12345"
                          className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-3 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                        />
                        {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                        Preferred Communication Channel
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {['WhatsApp', 'Phone Call', 'Email'].map((channel) => (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setFormData({ ...formData, preferredContact: channel })}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all ${
                              formData.preferredContact === channel
                                ? 'bg-[#142D27] text-[#C6A875] border-[#C6A875]'
                                : 'bg-[#F7F4ED] border-[#E9E2D5] text-[#242622]'
                            }`}
                          >
                            {channel}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 7: ADDITIONAL PREFERENCES ================= */}
              {currentStep === 7 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A875] font-semibold">
                      Step 7 of 7
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#142D27] mt-1">
                      Finishing Nuances & Preferences
                    </h2>
                    <p className="text-xs text-[#242622]/70 mt-1">
                      Tell us about anniversaries, culinary needs, flight cabins, or special dreams.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                        Flight Preferences
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['Economy', 'Premium Economy', 'Business Class', 'Private Aviation'].map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setFormData({ ...formData, flightPreference: f })}
                            className={`py-2 px-3 rounded-lg border text-xs transition-all ${
                              formData.flightPreference === f
                                ? 'bg-[#142D27] text-[#C6A875] border-[#C6A875]'
                                : 'bg-[#F7F4ED] border-[#E9E2D5] text-[#242622]'
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                        Accommodation Preference
                      </label>
                      <input
                        type="text"
                        value={formData.stayPreference}
                        onChange={(e) => setFormData({ ...formData, stayPreference: e.target.value })}
                        placeholder="e.g. Overwater Villa, Historic Alpine Chalet, Boutique Riad"
                        className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl px-4 py-2.5 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#142D27] font-semibold mb-1">
                        Special Requests & Aspirations
                      </label>
                      <textarea
                        rows={3}
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        placeholder="Celebrating a milestone? Dietary requirements? Specific sights you have always yearned to see?"
                        className="w-full bg-[#F7F4ED] border border-[#E9E2D5] rounded-xl p-4 text-xs text-[#142D27] focus:border-[#C6A875] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-8 mt-8 border-t border-[#E9E2D5] flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#142D27] font-semibold hover:text-[#C6A875] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={submitting}
                  className="px-8 py-4 bg-[#C6A875] hover:bg-[#D9C197] disabled:opacity-50 text-[#0D211D] text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-xl transition-all flex items-center space-x-2"
                >
                  <span>{currentStep === totalSteps ? (submitting ? 'Transmitting Enquiry...' : 'Submit Journey Enquiry') : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {errors.submit && <p className="text-xs text-rose-600 mt-3">{errors.submit}</p>}
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-4 bg-[#0D211D] text-[#F7F4ED] rounded-3xl p-6 sm:p-8 border border-[#C6A875]/40 shadow-2xl sticky top-28 space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C6A875] font-semibold block mb-1">
                  Journey Architecture Summary
                </span>
                <h3 className="font-serif text-2xl text-[#F7F4ED]">
                  {formData.destination || 'Unselected'}
                </h3>
                <p className="text-xs text-[#C6A875] font-medium mt-0.5">
                  {formData.travelType}
                </p>
              </div>

              <div className="space-y-3 text-xs text-[#E9E2D5]/80 pt-2 border-t border-[#142D27]">
                <div className="flex justify-between">
                  <span className="text-[#E9E2D5]/50">Timing:</span>
                  <span className="font-medium text-[#F7F4ED]">
                    {formData.isFlexible ? `Flexible (${formData.durationNights})` : `${formData.departureDate || 'Pending'}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#E9E2D5]/50">Travelers:</span>
                  <span className="font-medium text-[#F7F4ED]">
                    {formData.adults} Adults, {formData.children} Children
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#E9E2D5]/50">Budget Level:</span>
                  <span className="font-medium text-[#C6A875]">
                    {formData.budget}
                  </span>
                </div>
                {formData.name && (
                  <div className="flex justify-between">
                    <span className="text-[#E9E2D5]/50">Traveler:</span>
                    <span className="font-medium text-[#F7F4ED] truncate max-w-[140px]">
                      {formData.name}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3 bg-[#142D27] rounded-xl border border-emerald-600/30 text-xs text-[#E9E2D5] space-y-1">
                <div className="flex items-center space-x-2 text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>The Dora Guarantee</span>
                </div>
                <p className="text-[11px] text-[#E9E2D5]/70 leading-relaxed">
                  10 trees planted with GPS tracking certificate upon booking. 24/7 dedicated private concierge.
                </p>
              </div>

              <div className="text-[11px] text-[#E9E2D5]/60 text-center">
                Need urgent assistance? Call <a href={`tel:${brandInfo.contact.phone}`} className="text-[#C6A875] underline">{brandInfo.contact.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {submissionSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#0D211D] border border-[#C6A875]/50 rounded-3xl p-8 text-center text-[#F7F4ED] shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C6A875] font-semibold block mb-1">
                Enquiry Successfully Transmitted
              </span>
              <h3 className="font-serif text-3xl text-[#F7F4ED]">
                Your Journey Awaits.
              </h3>
              <p className="text-xs text-[#E9E2D5]/80 mt-2 leading-relaxed">
                Thank you, {formData.name}. Reference Number: <strong className="text-[#C6A875] font-mono">{submissionSuccess.referenceId}</strong>.
                Our Senior Private Travel Designer has received your specifications and will connect with you within 4 business hours.
              </p>
            </div>

            <div className="p-4 bg-[#142D27] rounded-2xl border border-[#C6A875]/30 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#E9E2D5]/60">Destination:</span>
                <span className="font-semibold text-[#F7F4ED]">{formData.destination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E9E2D5]/60">Travel Style:</span>
                <span className="font-semibold text-[#C6A875]">{formData.travelType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E9E2D5]/60">Assigned Concierge:</span>
                <span className="font-semibold text-emerald-400">Senior Travel Designer</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/${brandInfo.contact.whatsapp}?text=${encodeURIComponent(
                  `*New Luxury Journey Enquiry (Ref: ${submissionSuccess.referenceId})*\n\n` +
                  `*Traveler Contact:*\n` +
                  `• Name: ${formData.name}\n` +
                  `• Phone: ${formData.phone}\n` +
                  `• Email: ${formData.email}\n\n` +
                  `*Trip Requirements:*\n` +
                  `• Destination: ${formData.destination}\n` +
                  `• Travel Style: ${formData.travelType}\n` +
                  `• Timing: ${formData.isFlexible ? `Flexible (${formData.durationNights})` : `${formData.departureDate} to ${formData.returnDate}`}\n` +
                  `• Travelers: ${formData.adults} Adults, ${formData.children} Children (${formData.rooms} Room${formData.rooms > 1 ? 's' : ''})\n` +
                  `• Budget: ${formData.budget}\n` +
                  `• Flight Tier: ${formData.flightPreference}\n` +
                  `• Accommodation: ${formData.stayPreference}\n` +
                  (formData.specialRequests ? `• Notes: ${formData.specialRequests}\n` : '') +
                  `\nHello TalesByDora Concierge, please connect me with my designated travel designer.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-widest uppercase rounded flex items-center justify-center space-x-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Details via WhatsApp to Concierge</span>
              </a>

              <button
                onClick={() => {
                  setSubmissionSuccess(null);
                  navigate('/');
                }}
                className="w-full py-3 text-xs uppercase tracking-widest text-[#E9E2D5]/70 hover:text-white"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

