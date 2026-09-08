import React from 'react';
import { MessageCircle, Compass, Sparkles, MapPin, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const whatsappUrl = "https://wa.me/94779036129?text=Hello%20HALO%20LANKA%20TOURS%2C%20I%20would%20like%20to%20plan%20my%20Sri%20Lankan%20journey.";

  const handleExploreClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#destinations');
    if (target) {
      const navHeight = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ivory-100">
      {/* Background subtle ambient warmth */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sand-200/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Subtle Brand Tagline Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 border border-sand-300/80 shadow-xs backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-sand-600" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-charcoal-700 uppercase">
                Your Journey. Our Guidance.
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-charcoal-800 tracking-tight leading-[1.15]">
                Discover the Beauty of{' '}
                <span className="relative inline-block text-charcoal-800">
                  Sri Lanka
                  <svg
                    className="absolute -bottom-2 left-0 w-full text-sand-400 opacity-60"
                    viewBox="0 0 260 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9.5C65 2 195 2 258 9.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-charcoal-500 font-normal leading-relaxed max-w-2xl">
                Explore breathtaking destinations, unforgettable experiences and authentic Sri Lankan journeys with <span className="font-semibold text-charcoal-700">HALO LANKA TOURS</span>.
              </p>
            </div>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-sand-400 hover:bg-sand-500 text-charcoal-900 font-semibold text-base shadow-card hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sand-500 focus:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5 text-charcoal-900" aria-hidden="true" />
                <span>Plan Your Trip</span>
              </a>

              <a
                href="#destinations"
                onClick={handleExploreClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-sand-50 border border-sand-300 text-charcoal-700 font-medium text-base transition-all duration-200 hover:border-sand-400 hover:text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-sand-400 focus:ring-offset-2 shadow-xs"
              >
                <Compass className="w-5 h-5 text-sand-600" aria-hidden="true" />
                <span>Explore Sri Lanka</span>
              </a>
            </div>

            {/* Quiet trust markers */}
            <div className="pt-6 border-t border-sand-200/60 grid grid-cols-3 gap-4 max-w-xl">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sage-500 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-charcoal-500">Local Expertise</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sage-500 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-charcoal-500">Tailored Routes</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-sage-500 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-charcoal-500">Direct WhatsApp</span>
              </div>
            </div>

          </div>

          {/* Hero Image Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Scenic Sri Lankan Photography */}
              <div className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white/80 bg-white">
                <img
                  src="/images/nine-bridge.webp"
                  alt="Scenic Nine Arch Bridge in misty tea highlands of Ella, Sri Lanka"
                  className="w-full h-[430px] sm:h-[480px] object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                />
                
                {/* Soft warm gradient edge at bottom for serene contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent pointer-events-none"></div>

                {/* Subtitle tag inside card */}
                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sand-400/90 text-charcoal-900 mb-2">
                    Central Highlands
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                    Nine Arch Bridge, Ella
                  </h3>
                  <p className="text-xs text-white/90 mt-1 font-light">
                    Misty morning over lush tea hills and colonial arches.
                  </p>
                </div>
              </div>

              {/* Floating aesthetic card */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-card border border-sand-200/80">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-charcoal-700">
                  <Compass className="w-5 h-5 text-charcoal-700" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-charcoal-400">Island Journeys</p>
                  <p className="text-sm font-bold text-charcoal-800">Coast to Mountain Peaks</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
