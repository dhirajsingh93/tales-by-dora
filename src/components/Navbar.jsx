import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sparkles, Compass, PhoneCall } from 'lucide-react';
import { destinations } from '../data/destinations';
import { brandInfo } from '../data/brandInfo';

export default function Navbar({ onOpenAI }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsDropdown, setDestinationsDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDestinationsDropdown(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Destinations', path: '/destinations', hasDropdown: true },
    { name: 'Experiences', path: '/experiences' },
    { name: 'Journal', path: '/stories' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled || !isHome
            ? 'bg-[#0D211D]/95 backdrop-blur-md py-3.5 shadow-xl border-b border-[#C6A875]/20'
            : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-full border border-[#C6A875] flex items-center justify-center bg-[#142D27]/80 group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif font-bold text-lg text-[#C6A875]">D</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.12em] text-[#F7F4ED] group-hover:text-[#C6A875] transition-colors uppercase font-medium">
                TalesByDora
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#C6A875] uppercase -mt-1 hidden sm:block">
                Travel Beyond Dreams
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setDestinationsDropdown(true)}
                    onMouseLeave={() => setDestinationsDropdown(false)}
                  >
                    <Link
                      to={link.path}
                      className={`text-xs uppercase tracking-[0.18em] font-medium transition-colors flex items-center space-x-1.5 py-2 ${
                        isActive
                          ? 'text-[#C6A875] border-b border-[#C6A875]'
                          : 'text-[#F7F4ED]/90 hover:text-[#C6A875]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 text-[#C6A875]" />
                    </Link>

                    {/* Mega Dropdown */}
                    {destinationsDropdown && (
                      <div className="absolute top-full -left-20 w-[520px] bg-[#0D211D] border border-[#C6A875]/30 rounded-xl shadow-2xl p-4 grid grid-cols-2 gap-3 animate-fade-in backdrop-blur-xl">
                        {destinations.slice(0, 6).map((dest) => (
                          <Link
                            key={dest.id}
                            to={`/destinations/${dest.slug}`}
                            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-[#142D27] transition-all group/item"
                          >
                            <img
                              src={dest.cardImage}
                              alt={dest.name}
                              className="w-12 h-12 rounded object-cover border border-[#C6A875]/20 group-hover/item:border-[#C6A875]"
                            />
                            <div>
                              <p className="text-xs font-serif text-[#F7F4ED] group-hover/item:text-[#C6A875] transition-colors">
                                {dest.name}
                              </p>
                              <p className="text-[10px] text-[#E9E2D5]/60 truncate max-w-[150px]">
                                {dest.tagline}
                              </p>
                            </div>
                          </Link>
                        ))}
                        <div className="col-span-2 pt-2 border-t border-[#142D27] flex items-center justify-between text-[11px] text-[#C6A875]">
                          <Link to="/destinations" className="hover:underline flex items-center space-x-1">
                            <Compass className="w-3.5 h-3.5 mr-1" />
                            <span>View All {destinations.length} Curated Destinations</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.18em] font-medium transition-colors py-2 ${
                    isActive
                      ? 'text-[#C6A875] border-b border-[#C6A875]'
                      : 'text-[#F7F4ED]/90 hover:text-[#C6A875]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* AI Concierge Trigger */}
            {/* <button
              onClick={onOpenAI}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#C6A875]/40 text-[#C6A875] hover:bg-[#C6A875]/10 text-xs tracking-wider transition-all"
              title="Dora AI Travel Assistant"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6A875]" />
              <span className="font-medium">Dora AI</span>
            </button> */}

            {/* Plan Journey Button */}
            <Link
              to="/plan"
              className="px-5 py-2.5 bg-[#C6A875] hover:bg-[#D9C197] text-[#0D211D] text-xs font-semibold uppercase tracking-[0.18em] rounded shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Plan Your Journey
            </Link>
          </div>

          {/* Mobile Menu & AI triggers */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* <button
              onClick={onOpenAI}
              className="p-2 text-[#C6A875] border border-[#C6A875]/30 rounded-full"
              aria-label="AI Concierge"
            >
              <Sparkles className="w-4 h-4" />
            </button> */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#F7F4ED] hover:text-[#C6A875] p-1.5 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button> 
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#0D211D] border-l border-[#C6A875]/30 p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Drawer Top */}
              <div className="flex items-center justify-between pb-6 border-b border-[#142D27]">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full border border-[#C6A875] flex items-center justify-center">
                    <span className="font-serif font-bold text-sm text-[#C6A875]">D</span>
                  </div>
                  <span className="font-serif text-lg tracking-wider text-[#F7F4ED] uppercase">
                    TalesByDora
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#E9E2D5] p-1"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="mt-6 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-sm uppercase tracking-widest text-[#F7F4ED] hover:text-[#C6A875] py-2 border-b border-white/5 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAI();
                  }}
                  className="text-left text-sm uppercase tracking-widest text-[#C6A875] py-2 border-b border-white/5 flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-[#C6A875]" />
                  <span>Dora AI Travel Assistant</span>
                </button>
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-6 border-t border-[#142D27] space-y-4">
              <Link
                to="/plan"
                className="w-full py-3 bg-[#C6A875] text-[#0D211D] font-semibold text-xs tracking-widest uppercase rounded flex items-center justify-center shadow-lg"
              >
                Plan Your Journey
              </Link>
              <div className="flex items-center justify-center space-x-2 text-xs text-[#E9E2D5]/70">
                <PhoneCall className="w-3.5 h-3.5 text-[#C6A875]" />
                <span>{brandInfo.contact.phoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

