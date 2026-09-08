import React from 'react';
import { Compass, HeartHandshake, Lightbulb, MapPin, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: Compass,
      title: 'Local Knowledge',
      desc: 'Practical, authentic understanding of Sri Lanka’s routes, culture, and seasons.',
    },
    {
      icon: HeartHandshake,
      title: 'Friendly Guidance',
      desc: 'Welcoming, approachable assistance from the very first greeting to your journey’s completion.',
    },
    {
      icon: Lightbulb,
      title: 'Personalized Travel Advice',
      desc: 'Custom advice tailored specifically around your preferred pace, budget, and travel desires.',
    },
    {
      icon: MapPin,
      title: 'Sri Lankan Destinations',
      desc: 'Deep familiarity with both celebrated landmarks and serene off-the-beaten-track locations.',
    },
    {
      icon: Sparkles,
      title: 'Memorable Experiences',
      desc: 'Meaningful encounters with heritage, nature, and people that remain with you for a lifetime.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF7F0] border-t border-sand-200/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-200/60 px-3 py-1 rounded-full">
              Who We Are
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight leading-tight">
              About HALO LANKA TOURS
            </h2>

            <p className="text-lg text-charcoal-600 leading-relaxed font-normal">
              HALO LANKA TOURS is here to help travelers discover the beauty, culture, nature and unforgettable experiences of Sri Lanka.
            </p>

            <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
              We believe travel in Sri Lanka should feel authentic, peaceful, and tailored to you. Whether you are curious about the best time to watch elephants in Yala, hoping to wander misty tea trails in Nuwara Eliya, or seeking quiet coastal bays in Mirissa, our mission is to guide you with honest insights and warm island hospitality.
            </p>

            <div className="pt-2">
              <div className="p-6 rounded-2xl bg-white border border-sand-200 shadow-soft">
                <p className="text-xs font-semibold text-sand-600 uppercase tracking-wider mb-1">
                  Our Promise
                </p>
                <p className="text-sm text-charcoal-600 font-medium">
                  Direct, transparent communication with personalized advice designed around your dreams.
                </p>
              </div>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-6 space-y-3.5 text-left">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-sand-200/70 shadow-soft flex items-start gap-4 hover:border-sand-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-sand-100 flex items-center justify-center shrink-0 mt-0.5 text-charcoal-700">
                    <Icon className="w-5 h-5 text-charcoal-700" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-charcoal-800">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-500 mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
