import React from 'react';
import { experiences } from '../data/experiences';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function Experiences() {
  const getExperienceWhatsApp = (title) => {
    return `https://wa.me/94779036129?text=${encodeURIComponent(
      `Hello HALO LANKA TOURS, I am interested in exploring ${title} experiences in Sri Lanka.`
    )}`;
  };

  return (
    <section id="experiences" className="py-24 bg-sky-50/60 border-y border-sand-200/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-200/50 px-3 py-1 rounded-full">
            Travel Styles
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Experiences You'll Remember
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            Every traveler feels the island differently. Choose what moves you, and we will weave it into your journey.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="group bg-white rounded-3xl overflow-hidden border border-sand-200/70 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col text-left"
            >
              {/* Image with subtle gradient */}
              <div className="relative h-56 overflow-hidden bg-sand-100">
                <img
                  src={exp.image}
                  alt={exp.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent"></div>
                
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-charcoal-800 backdrop-blur-sm shadow-2xs">
                    {exp.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-sm">
                    {exp.title}
                  </h3>
                </div>
              </div>

              {/* Description & Action */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-sm text-charcoal-500 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-6 pt-4 border-t border-sand-100 flex items-center justify-between">
                  <a
                    href={getExperienceWhatsApp(exp.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal-700 hover:text-sand-600 transition-colors py-1 focus:outline-none focus:text-sand-600"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-sand-500" aria-hidden="true" />
                    <span>Inquire about this style</span>
                  </a>
                  
                  <span className="text-xs text-charcoal-400">Customized</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
