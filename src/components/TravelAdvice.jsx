import React from 'react';
import { travelAdviceCards } from '../data/advice';
import { MessageCircle, HelpCircle, MapPin, CalendarDays, SunMedium, Compass, ArrowRight } from 'lucide-react';

const iconMap = {
  MapPin: MapPin,
  CalendarDays: CalendarDays,
  SunMedium: SunMedium,
  Compass: Compass,
};

export default function TravelAdvice() {
  const mainAdviceWhatsAppUrl = `https://wa.me/94779036129?text=${encodeURIComponent(
    "Hello HALO LANKA TOURS, I would like some advice about travelling in Sri Lanka."
  )}`;

  return (
    <section id="travel-advice" className="py-24 bg-ivory-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sand-200/60 text-charcoal-700 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-sand-600" aria-hidden="true" />
            <span>Travel Guidance & Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Need Help Planning Your Sri Lankan Journey?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            Not sure where to go, when to visit, or how to plan your route? Talk to us. We can help you choose destinations and experiences based on your interests, time and travel style.
          </p>
        </div>

        {/* Advice Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-14">
          {travelAdviceCards.map((card) => {
            const Icon = iconMap[card.iconName] || HelpCircle;
            const directWhatsApp = `https://wa.me/94779036129?text=${encodeURIComponent(card.whatsappQuery)}`;

            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl p-7 sm:p-8 border border-sand-200/80 shadow-soft hover:shadow-card hover:border-sand-300 transition-all duration-200 text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-sky-100/70 text-charcoal-700 flex items-center justify-center mb-5 group-hover:bg-sand-200/70 transition-colors">
                    <Icon className="w-6 h-6 text-charcoal-700" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-charcoal-800 mb-2">
                    {card.question}
                  </h3>
                  
                  <p className="text-sm font-medium text-charcoal-600 leading-relaxed mb-3">
                    {card.answer}
                  </p>

                  <p className="text-xs text-charcoal-400 leading-relaxed">
                    {card.tip}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-sand-100">
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sand-600 hover:text-sand-700 transition-colors"
                  >
                    <span>Ask about this</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Primary Advice Call to Action Card */}
        <div className="travel-advice-cta max-w-3xl mx-auto bg-gradient-to-r from-sand-100 via-white to-sand-100 border border-sand-300 rounded-3xl p-8 sm:p-10 shadow-card text-center">
          <h3 className="text-2xl font-bold text-charcoal-800 mb-3">
            Have a Specific Question in Mind?
          </h3>
          <p className="text-sm sm:text-base text-charcoal-500 max-w-xl mx-auto mb-6">
            We are always happy to answer questions about regional weather, transfer times, cultural etiquette, or finding family-friendly stops.
          </p>

          <a
            href={mainAdviceWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="travel-advice-cta-button inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-sand-400 hover:bg-sand-500 text-charcoal-900 font-semibold text-base shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sand-500 focus:ring-offset-2"
          >
            <MessageCircle className="w-5 h-5 text-charcoal-900" aria-hidden="true" />
            <span>Ask Us on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
