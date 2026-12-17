import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  MessageCircle,
  Sparkles,
} from 'lucide-react';

const slides = [
  {
    src: '/images/nine-bridge.webp',
    alt: 'Nine Arch Bridge in the misty tea highlands of Ella',
  },
  {
    src: '/images/Sigiriya.jpg',
    alt: 'The ancient rock fortress at Sigiriya',
  },
  {
    src: '/images/Yala.jpg',
    alt: 'Wildlife landscape at Yala National Park',
  },
  {
    src: '/images/Bentota.jpg',
    alt: 'Golden beach at Bentota',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const whatsappUrl =
    'https://wa.me/94779036129?text=Hello%20HALO%20LANKA%20TOURS%2C%20I%20would%20like%20to%20plan%20my%20Sri%20Lankan%20journey.';

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  const handleExploreClick = (event) => {
    event.preventDefault();
    const target = document.querySelector('#destinations');
    if (target) {
      const navHeight = 80;
      const elementPosition = target.getBoundingClientRect().top;
      window.scrollTo({
        top: elementPosition + window.pageYOffset - navHeight,
        behavior: 'smooth',
      });
    }
  };

  const visibleCards = [0, 1, 2].map(
    (offset) => slides[(activeSlide + offset) % slides.length]
  );

  return (
    <section className="relative bg-ivory-100 px-3 pb-10 pt-24 sm:px-5 sm:pb-14 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative min-h-[calc(100svh-7.5rem)] overflow-hidden rounded-[1.75rem] bg-charcoal-900 shadow-elevated sm:min-h-[calc(100svh-8.5rem)] sm:rounded-[2rem]">
          {slides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={index === activeSlide ? slide.alt : ''}
              aria-hidden={index !== activeSlide}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
                index === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/35 via-charcoal-900/20 to-charcoal-900/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(255,255,255,0.12),transparent_32%)]" />

          <div className="relative z-10 flex min-h-[calc(100svh-7.5rem)] flex-col p-5 text-white sm:min-h-[calc(100svh-8.5rem)] sm:p-8 lg:p-10 xl:p-12">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-charcoal-900/20 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] backdrop-blur-md sm:px-4 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Your Journey. Our Guidance.</span>
              </div>
              <span className="hidden text-xs font-medium uppercase tracking-[0.24em] text-white/70 sm:block">
                Discover Sri Lanka
              </span>
            </div>

            <div className="mt-8 flex items-start justify-between gap-6 lg:mt-10">
              <h1 className="text-[clamp(3.25rem,9vw,8.75rem)] font-light leading-[0.82] tracking-[-0.065em] text-white drop-shadow-sm">
                Sri Lanka
              </h1>
              <span
                aria-hidden="true"
                className="hidden text-[clamp(5rem,12vw,11rem)] font-light leading-none tracking-[-0.08em] text-white/20 xl:block"
              >
                2027
              </span>
            </div>

            <div className="mt-auto grid items-end gap-8 pt-14 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(32rem,1.8fr)] lg:gap-12">
              <div className="max-w-md">
                <p className="text-lg font-medium leading-snug text-white sm:text-xl">
                  Discover the Beauty of Sri Lanka
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Explore breathtaking destinations, unforgettable experiences and
                  authentic Sri Lankan journeys with HALO LANKA TOURS.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-charcoal-900 transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-charcoal-900"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Plan Your Trip
                  </a>
                  <a
                    href="#destinations"
                    onClick={handleExploreClick}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-charcoal-900/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Explore Sri Lanka
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {visibleCards.map((card, index) => (
                  <div
                    key={`${card.src}-${index}`}
                    className={`relative overflow-hidden rounded-[1.25rem] border border-white/25 bg-white/10 shadow-2xl backdrop-blur-sm sm:rounded-[1.75rem] ${
                      index === 0
                        ? 'h-36 sm:h-48 lg:h-56'
                        : 'h-28 sm:h-40 lg:h-48'
                    } ${index === 2 ? 'hidden sm:block' : ''}`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/55 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/80 sm:bottom-4 sm:left-4 sm:text-xs">
                      {index === 0 ? 'Featured' : `Explore ${index + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-white/25 pt-5">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-light sm:text-4xl">
                  {String(activeSlide + 1).padStart(2, '0')}
                </span>
                <span className="text-xs text-white/55">
                  /{String(slides.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((current) => (current + 1) % slides.length)
                }
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Show next Sri Lankan destination"
              >
                Next view
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
