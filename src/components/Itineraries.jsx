import React from 'react';
import { exampleItineraries } from '../data/itineraries';
import { Clock, MapPin, ChevronRight, MessageCircle, Info } from 'lucide-react';

export default function Itineraries() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-100 px-3 py-1 rounded-full">
            Inspirational Routes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Start With an Idea
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            Wondering how to connect the wonders of Sri Lanka? Here are three flexible example frameworks to inspire your route.
          </p>
        </div>

        {/* 3 Itinerary Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {exampleItineraries.map((itin, idx) => {
            const itineraryWhatsAppUrl = `https://wa.me/94779036129?text=${encodeURIComponent(itin.whatsappQuery)}`;

            return (
              <div
                key={idx}
                className={`bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition-all duration-300 text-left relative ${
                  itin.isPopular
                    ? 'border-sand-400 shadow-card ring-1 ring-sand-300/60'
                    : 'border-sand-200/80 shadow-soft hover:shadow-card hover:border-sand-300'
                }`}
              >
                {itin.isPopular && (
                  <div className="absolute -top-3.5 right-6">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-sand-400 text-charcoal-900 shadow-xs">
                      Popular Route
                    </span>
                  </div>
                )}

                <div>
                  {/* Duration Tag */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-sand-600 mb-3">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{itin.duration}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-charcoal-800 mb-1">
                    {itin.title}
                  </h3>

                  <p className="text-xs font-medium text-sage-600 uppercase tracking-wide mb-4">
                    {itin.focus}
                  </p>

                  <p className="text-sm text-charcoal-500 leading-relaxed mb-6">
                    {itin.subtitle}
                  </p>

                  {/* Route Flow */}
                  <div className="mb-6 bg-sand-50/70 rounded-2xl p-4 border border-sand-100">
                    <div className="text-xs font-bold text-charcoal-400 uppercase tracking-wider mb-2.5">
                      Suggested Waypoints
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-charcoal-700">
                      {itin.route.map((stop, sIdx) => (
                        <React.Fragment key={sIdx}>
                          <span className="px-2.5 py-1 rounded-lg bg-white border border-sand-200 shadow-2xs">
                            {stop}
                          </span>
                          {sIdx < itin.route.length - 1 && (
                            <ChevronRight className="w-3.5 h-3.5 text-sand-500 shrink-0" aria-hidden="true" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-bold text-charcoal-400 uppercase tracking-wider mb-1">
                      Journey Highlights
                    </div>
                    {itin.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-charcoal-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-sand-400 shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-4 border-t border-sand-100">
                  <a
                    href={itineraryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-sand-100 hover:bg-sand-400 text-charcoal-800 hover:text-charcoal-900 font-semibold text-xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sand-400"
                  >
                    <MessageCircle className="w-4 h-4 text-charcoal-800" aria-hidden="true" />
                    <span>Inquire About This Route</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small mandatory note */}
        <div className="max-w-2xl mx-auto flex items-center justify-center gap-2.5 text-xs sm:text-sm text-charcoal-500 bg-sand-50 px-5 py-3 rounded-full border border-sand-200/60">
          <Info className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
          <span>
            These are example journeys. Contact us and we can help you create an itinerary based on your interests.
          </span>
        </div>

      </div>
    </section>
  );
}
