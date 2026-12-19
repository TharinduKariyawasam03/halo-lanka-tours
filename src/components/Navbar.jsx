import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  Home,
  MapPin,
  Compass,
  BookOpen,
  BriefcaseBusiness,
  Star,
  Info,
  Phone,
  Moon,
  Sun
} from 'lucide-react';

export default function Navbar({ isDarkMode, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#', icon: Home },
    { label: 'Destinations', href: '#destinations', icon: MapPin },
    { label: 'Experiences', href: '#experiences', icon: Compass },
    { label: 'Travel Guide', href: '#travel-advice', icon: BookOpen },
    { label: 'Tour Packages', href: '#packages', icon: BriefcaseBusiness },
    { label: 'Reviews', href: '#reviews', icon: Star },
    { label: 'About Us', href: '#about', icon: Info },
    { label: 'Contact', href: '#contact', icon: Phone },
  ];

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.querySelector(href);
        if (target) {
          const navHeight = 84;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    }
  };

  const whatsappUrl = "https://wa.me/94779036129?text=Hello%20HALO%20LANKA%20TOURS%2C%20I%20would%20like%20to%20plan%20a%20trip%20to%20Sri%20Lanka.";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-soft py-3 border-b border-sand-200/50'
          : 'bg-ivory-100/90 backdrop-blur-sm py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-sand-400 rounded-lg p-1"
            aria-label="HALO LANKA TOURS Home"
          >
            <img
              src="/logo.jpeg"
              alt="HALO LANKA TOURS logo"
              className="h-16 w-auto rounded-md object-contain shadow-sm ring-1 ring-sand-200/70 transition-transform duration-200 group-hover:scale-[1.02]"
              width="150"
              height="102"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-3 xl:gap-4" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  title={link.label}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-charcoal-700 hover:text-sand-600 transition-colors duration-200 focus:outline-none focus:text-sand-600 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-sand-400 hover:after:w-full after:transition-all after:duration-200"
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className={link.label === 'Tour Packages' ? 'inline' : 'hidden xl:inline'}>
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="theme-toggle"
              role="switch"
              aria-checked={isDarkMode}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              <span className="theme-toggle-thumb">
                {isDarkMode ? (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>

          {/* Desktop Primary CTA */}
          <div className="hidden xl:flex items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sand-400 hover:bg-sand-500 text-charcoal-800 font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sand-500 focus:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4 text-charcoal-800" aria-hidden="true" />
              <span>Plan Your Trip</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="theme-toggle"
              role="switch"
              aria-checked={isDarkMode}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              <span className="theme-toggle-thumb">
                {isDarkMode ? (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-charcoal-700 hover:text-charcoal-900 hover:bg-sand-200/50 focus:outline-none focus:ring-2 focus:ring-sand-400 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[65px] bg-charcoal-900 border-b border-white/10 shadow-elevated transition-all duration-300 ease-in-out origin-top ${
          mobileMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'
        }`}
      >
        <div className="px-5 py-6 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xl font-bold text-sand-300">HALO LANKA TOURS</p>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              Recommended
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex min-h-24 flex-col items-center justify-center rounded-2xl px-2 py-3 text-center text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sand-400"
                >
                  <Icon className="mb-2 h-6 w-6 text-sand-200" aria-hidden="true" />
                  <span className="text-xs font-semibold sm:text-sm">{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-5 py-4 rounded-full bg-sand-300 hover:bg-sand-400 text-charcoal-900 font-semibold text-base shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-sand-200 focus:ring-offset-2 focus:ring-offset-charcoal-900"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Plan Your Trip</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
