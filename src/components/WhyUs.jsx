import React from 'react';
import { Compass, UserCheck, Sparkles, MessageCircle } from 'lucide-react';

export default function WhyUs() {
  const features = [
    {
      icon: Compass,
      title: 'Local Knowledge',
      description: 'Get practical advice from people who understand Sri Lanka.',
    },
    {
      icon: UserCheck,
      title: 'Personal Guidance',
      description: 'Tell us what you want to experience and we can help you plan.',
    },
    {
      icon: Sparkles,
      title: 'Authentic Experiences',
      description: 'Discover destinations, culture, nature and experiences beyond the usual tourist route.',
    },
    {
      icon: MessageCircle,
      title: 'Easy Communication',
      description: 'Have a question? Contact us directly through WhatsApp or Email.',
    },
  ];

  return (
    <section className="py-20 bg-[#FAF7F0] border-y border-sand-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-200/50 px-3 py-1 rounded-full">
            Our Approach
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-800 tracking-tight">
            Travel Sri Lanka With Confidence
          </h2>
          <p className="mt-3 text-base text-charcoal-400">
            Thoughtfully planned island adventures backed by genuine local care and practical insight.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-soft border border-sand-100 hover:border-sand-300 hover:shadow-card transition-all duration-200 text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-sand-100/70 text-charcoal-700 flex items-center justify-center mb-5 group-hover:bg-sand-200 transition-colors">
                    <Icon className="w-6 h-6 text-charcoal-700" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-charcoal-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
