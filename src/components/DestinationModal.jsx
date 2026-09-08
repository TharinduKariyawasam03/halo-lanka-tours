import React, { useEffect } from 'react';
import { X, MapPin, Calendar, CheckCircle2, MessageCircle } from 'lucide-react';

export default function DestinationModal({ destination, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!destination) return null;

  const whatsappInquiryUrl = `https://wa.me/94779036129?text=${encodeURIComponent(
    `Hello HALO LANKA TOURS, I am interested in visiting ${destination.name}. Can you provide more travel details and help me plan?`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-elevated border border-sand-200 text-left max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 w-full shrink-0 bg-sand-100">
          <img
            src={destination.image}
            alt={destination.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent"></div>

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal-800 backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-sand-400"
            aria-label="Close details modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Destination Header Title */}
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sand-400/90 text-charcoal-900 mb-2">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{destination.region}</span>
            </div>
            <h2 id="modal-title" className="text-3xl font-bold tracking-tight">
              {destination.name}
            </h2>
            <p className="text-sm text-white/90 font-light mt-0.5">
              {destination.tagline}
            </p>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-600 mb-1">
              Overview
            </h4>
            <p className="text-base text-charcoal-600 leading-relaxed">
              {destination.longDescription}
            </p>
          </div>

          {/* Key Highlights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sand-600 mb-3">
              Top Highlights & Activities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {destination.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-charcoal-600">
                  <CheckCircle2 className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Best Time info */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-sand-50 border border-sand-200/70">
            <Calendar className="w-5 h-5 text-sand-600 shrink-0" aria-hidden="true" />
            <div className="text-sm">
              <span className="font-semibold text-charcoal-800">Best time to visit: </span>
              <span className="text-charcoal-600">{destination.bestTime}</span>
            </div>
          </div>

          {/* Action Bar */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-sand-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-sand-300 text-sm font-medium text-charcoal-600 hover:bg-sand-50 transition-colors order-2 sm:order-1"
            >
              Back to Destinations
            </button>

            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sand-400 hover:bg-sand-500 text-charcoal-900 font-semibold text-sm shadow-sm hover:shadow-md transition-all order-1 sm:order-2"
            >
              <MessageCircle className="w-4 h-4 text-charcoal-900" aria-hidden="true" />
              <span>Ask About {destination.name} on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
