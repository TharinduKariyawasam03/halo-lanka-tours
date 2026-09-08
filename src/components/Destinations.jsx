import React, { useState } from 'react';
import { destinations } from '../data/destinations';
import DestinationCard from './DestinationCard';
import DestinationModal from './DestinationModal';

export default function Destinations() {
  const [activeDestination, setActiveDestination] = useState(null);

  return (
    <section id="destinations" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-100 px-3 py-1 rounded-full">
            Destinations
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Explore Sri Lanka
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            From misty mountains to golden beaches, discover places that make Sri Lanka unforgettable.
          </p>
        </div>

        {/* 8 Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onExplore={(destination) => setActiveDestination(destination)}
            />
          ))}
        </div>

        {/* Modal when a destination is chosen */}
        {activeDestination && (
          <DestinationModal
            destination={activeDestination}
            onClose={() => setActiveDestination(null)}
          />
        )}

      </div>
    </section>
  );
}
