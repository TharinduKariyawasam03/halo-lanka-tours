import React from 'react';
import { Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      if (href === '#') {
        scrollToTop();
      } else {
        const target = document.querySelector(href);
        if (target) {
          const navHeight = 80;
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

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Travel Advice', href: '#travel-advice' },
    { label: 'Tour Packages', href: '#packages' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-ivory-100 border-t border-sand-200/80 pt-16 pb-12 text-charcoal-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-sand-200/60 items-start">
          
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4 text-left">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '#')}
              className="inline-block group focus:outline-none focus:ring-2 focus:ring-sand-400 rounded-lg p-0.5"
              aria-label="HALO LANKA TOURS"
            >
              <img
                src="/logo.jpeg"
                alt="HALO LANKA TOURS logo"
                className="h-auto w-64 max-w-full rounded-lg object-contain shadow-sm ring-1 ring-sand-200/70"
                width="256"
                height="173"
              />
            </a>
            <p className="text-sm sm:text-base text-charcoal-500 font-medium">
              Discover Sri Lanka. Your journey starts here.
            </p>
            <p className="text-xs text-charcoal-400 max-w-sm leading-relaxed">
              Personalized guidance, authentic insights, and unforgettable journeys across the wonder of Sri Lanka.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-600 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-charcoal-600 hover:text-sand-600 transition-colors py-0.5 inline-block focus:outline-none focus:text-sand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Information */}
          <div className="md:col-span-4 text-left space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-600 mb-4">
              Direct Contact
            </h4>
            <p className="text-sm font-semibold text-charcoal-800">
              HALO LANKA TOURS
            </p>
            <div className="space-y-2 text-sm text-charcoal-600">
              <div>
                <a
                  href="https://wa.me/94779036129"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-sand-600 transition-colors focus:outline-none focus:text-sand-600"
                >
                  <Phone className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
                  <span>+94 77 903 6129</span>
                </a>
              </div>
              <div>
                <a
                  href="mailto:halootours@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-sand-600 transition-colors focus:outline-none focus:text-sand-600"
                >
                  <Mail className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
                  <span>halootours@gmail.com</span>
                </a>
              </div>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/94779036129"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-sand-200/80 hover:bg-sand-300 text-charcoal-800 transition-colors"
              >
                WhatsApp Us
              </a>
              <a
                href="mailto:halootours@gmail.com"
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-sand-300 hover:bg-sand-100 text-charcoal-700 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-400">
          <p>
            © 2026 HALO LANKA TOURS. All rights reserved.
          </p>

          <div className="mt-2 flex items-center justify-center gap-2">
 

  <p className="text-sm">
    <span className="text-gray-400">Powered by </span>
    <span className="font-semibold tracking-wide text-[#B89570]">
      Matrix Verse
    </span>
  </p>
</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-charcoal-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sand-400 rounded-md px-2 py-1"
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
}
