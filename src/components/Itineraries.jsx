import React, { useState } from 'react';
import { tourPackages } from '../data/itineraries';
import { Clock, ChevronRight, MessageCircle, Mail, Info } from 'lucide-react';
import PackageDetailsModal from './PackageDetailsModal';

export default function Itineraries() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const customTourWhatsAppUrl =
    'https://wa.me/94779036129?text=' +
    encodeURIComponent(
      'Hello HALO LANKA TOURS, I would like to plan a customised Sri Lanka tour package.'
    );
  const customTourEmailUrl =
    'mailto:halootours@gmail.com?subject=' +
    encodeURIComponent('Customised Sri Lanka Tour Inquiry') +
    '&body=' +
    encodeURIComponent(
      'Hello HALO LANKA TOURS,\n\nI would like to plan a customised Sri Lanka tour package. Please help me create a journey based on my preferences, budget, and schedule.\n\nThank you!'
    );

  return (
    <section id="packages" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-100 px-3 py-1 rounded-full">
            Tour Packages
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Choose Your Sri Lanka Package
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            Explore two handcrafted journeys designed around Sri Lanka’s hill country, coast, wildlife, and culture.
          </p>
        </div>

        {/* Tour Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {tourPackages.map((itin) => {
            const itineraryWhatsAppUrl = `https://wa.me/94779036129?text=${encodeURIComponent(itin.whatsappQuery)}`;

            return (
              <div
                key={itin.title}
                className="bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-sand-200/80 shadow-soft hover:shadow-card hover:border-sand-300 transition-all duration-300 text-left relative"
              >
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
                      Tour Route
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

                  {/* Package Pricing */}
                  <div className="mb-6">
                    <div className="text-xs font-bold text-charcoal-400 uppercase tracking-wider mb-2.5">
                      Package Options
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {itin.pricing.map((option) => (
                        <div
                          key={option.tier}
                          className={`rounded-xl border px-3 py-2.5 text-center ${
                            option.isPopular
                              ? 'border-sand-400 bg-sand-100'
                              : 'border-sand-100 bg-sand-50'
                          }`}
                        >
                          <div className="text-[10px] font-bold text-charcoal-500 uppercase tracking-wide">
                            {option.tier}
                          </div>
                          <div className="text-sm font-bold text-charcoal-800 mt-0.5">
                            {option.price}
                          </div>
                          <div className="text-[10px] text-charcoal-500 mt-1">
                            {option.detail}
                          </div>
                          <div className="text-[10px] text-charcoal-400">
                            per person
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTAs */}
                <div className="grid gap-2 pt-4 border-t border-sand-100 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(itin)}
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-sand-300 bg-white hover:bg-sand-50 text-charcoal-800 font-semibold text-xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sand-400"
                  >
                    View Full Itinerary
                  </button>
                  <a
                    href={itineraryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-sand-100 hover:bg-sand-400 text-charcoal-800 hover:text-charcoal-900 font-semibold text-xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sand-400"
                  >
                    <MessageCircle className="w-4 h-4 text-charcoal-800" aria-hidden="true" />
                    <span>Inquire About Package</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Booking confirmation note */}
        <div className="max-w-2xl mx-auto mb-12 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-charcoal-500 bg-sand-50 px-5 py-3 rounded-full border border-sand-200/60">
          <Info className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
          <span>
            Prices are per person. Hotel and activity availability are subject to confirmation at the time of booking.
          </span>
        </div>

        {/* Customised Tour CTA */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-sand-300 bg-[#FAF7F0] p-7 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
              Personalised travel planning
            </p>
            <h3 className="mt-2 text-2xl font-bold text-charcoal-800 sm:text-3xl">
              Looking for a Customised Tour?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-500 sm:text-base">
              Have a different travel plan in mind? We can create a personalised Sri Lanka tour package
              based on your preferences, budget, and schedule.
            </p>
            <p className="mt-3 text-sm font-semibold text-charcoal-700">
              Contact us to plan your perfect Sri Lankan holiday!
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={customTourWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp · +94 77 903 6129</span>
            </a>
            <a
              href={customTourEmailUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-charcoal-900 focus:outline-none focus:ring-2 focus:ring-charcoal-600 focus:ring-offset-2"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email · halootours@gmail.com</span>
            </a>
          </div>
        </div>

      </div>

      <PackageDetailsModal
        tourPackage={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />
    </section>
  );
}
