import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function DestinationCard({ destination, onExplore }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-sand-200/60 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Card Image Container */}
      <div className="relative h-56 sm:h-60 overflow-hidden bg-sand-100">
        <img
          src={destination.image}
          alt={destination.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Subtle gradient overlay at bottom of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent"></div>
        
        {/* Region tag */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-charcoal-700 backdrop-blur-sm shadow-2xs">
            <MapPin className="w-3 h-3 text-sand-600" aria-hidden="true" />
            {destination.region}
          </span>
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-3.5 left-4 right-4">
          <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-sm">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between text-left">
        <p className="text-sm text-charcoal-500 leading-relaxed">
          {destination.description}
        </p>

        {/* Card Action */}
        <div className="mt-5 pt-4 border-t border-sand-100 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onExplore(destination)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-700 group-hover:text-sand-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sand-400 rounded-md py-1"
            aria-label={`Explore ${destination.name}`}
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>

          <span className="text-xs text-charcoal-400 font-normal">
            {destination.bestTime}
          </span>
        </div>
      </div>
    </div>
  );
}
