import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappUrl = "https://wa.me/94779036129";

  return (
    <div className="fixed bottom-20 right-4 z-50 flex items-center gap-3 md:bottom-6 md:right-6">
      {/* Accessible Tooltip */}
      <div
        id="whatsapp-tooltip"
        role="tooltip"
        className={`bg-charcoal-800 text-white text-xs font-medium py-1.5 px-3 rounded-lg shadow-md transition-all duration-200 pointer-events-none whitespace-nowrap ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        Chat with us
      </div>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        aria-describedby="whatsapp-tooltip"
        aria-label="Chat with HALO LANKA TOURS on WhatsApp"
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-card hover:shadow-elevated transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-3 focus:ring-emerald-400 focus:ring-offset-2"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white/10" aria-hidden="true" />
      </a>
    </div>
  );
}
