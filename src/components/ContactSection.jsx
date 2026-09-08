import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, Clock, Send, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [interest, setInterest] = useState('Culture & Heritage');
  const [duration, setDuration] = useState('5-7 Days');
  const [customNotes, setCustomNotes] = useState('');

  const rawWhatsAppUrl = "https://wa.me/94779036129";
  const emailAddress = "halootours@gmail.com";
  const formattedPhone = "+94 77 903 6129";

  const generateWhatsAppMessage = () => {
    let msg = `Hello HALO LANKA TOURS! I would like help planning my Sri Lanka trip.\n- Preferred Duration: ${duration}\n- Main Interests: ${interest}`;
    if (customNotes.trim()) {
      msg += `\n- Additional Notes: ${customNotes.trim()}`;
    }
    return `https://wa.me/94779036129?text=${encodeURIComponent(msg)}`;
  };

  const generateEmailSubjectAndBody = () => {
    const subject = encodeURIComponent(`Sri Lanka Trip Inquiry - ${duration} (${interest})`);
    const body = encodeURIComponent(
      `Hello HALO LANKA TOURS,\n\nI would love your guidance in planning a trip to Sri Lanka.\n\nEstimated Duration: ${duration}\nPrimary Interests: ${interest}\n${
        customNotes ? `Notes: ${customNotes}\n` : ''
      }\nPlease let me know recommendations and next steps.\n\nThank you!`
    );
    return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Box */}
        <div className="bg-[#FAF7F0] border border-sand-300/80 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-card max-w-5xl mx-auto text-left relative overflow-hidden">
          
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-sand-200/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Col: Direct CTA */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sand-200/80 text-charcoal-700">
                <Sparkles className="w-3.5 h-3.5 text-sand-600" aria-hidden="true" />
                <span>Start Your Sri Lankan Adventure</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight leading-tight">
                Ready to Discover Sri Lanka?
              </h2>

              <p className="text-base sm:text-lg text-charcoal-500 leading-relaxed max-w-xl">
                Have a question or need help planning your journey? Talk to <span className="font-semibold text-charcoal-700">HALO LANKA TOURS</span> directly.
              </p>

              {/* Prominent Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={rawWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-base shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  <MessageCircle className="w-5 h-5 text-white" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={`mailto:${emailAddress}`}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-charcoal-700 hover:bg-charcoal-800 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-charcoal-600 focus:ring-offset-2"
                >
                  <Mail className="w-5 h-5 text-white" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>
              </div>

              {/* Company Info Card Display */}
              <div className="pt-6 border-t border-sand-200/70 space-y-2.5">
                <p className="text-base font-bold text-charcoal-800">
                  HALO LANKA TOURS
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-charcoal-600">
                  <a
                    href={rawWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-sand-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {formattedPhone}</span>
                  </a>

                  <a
                    href={`mailto:${emailAddress}`}
                    className="inline-flex items-center gap-2 hover:text-sand-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sand-600 shrink-0" aria-hidden="true" />
                    <span>Email: {emailAddress}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Col: Quick 1-Tap Trip Inquiry Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-soft border border-sand-200 space-y-4 text-left">
                <div>
                  <h3 className="text-lg font-bold text-charcoal-800">
                    Quick Inquiry Helper
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    Select your preferences to format your message instantly.
                  </p>
                </div>

                {/* Duration */}
                <div>
                  <label htmlFor="trip-duration" className="block text-xs font-semibold text-charcoal-600 mb-1.5">
                    Estimated Duration
                  </label>
                  <select
                    id="trip-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full text-sm bg-sand-50/50 border border-sand-200 rounded-xl px-3.5 py-2.5 text-charcoal-700 focus:outline-none focus:ring-2 focus:ring-sand-400"
                  >
                    <option value="3 Days (Quick Escape)">3 Days (Quick Escape)</option>
                    <option value="5-7 Days (Balanced Journey)">5-7 Days (Balanced Journey)</option>
                    <option value="8-10 Days (Comprehensive)">8-10 Days (Comprehensive)</option>
                    <option value="12+ Days (Island Immersion)">12+ Days (Island Immersion)</option>
                    <option value="Flexible / Undecided">Flexible / Undecided</option>
                  </select>
                </div>

                {/* Interests */}
                <div>
                  <label htmlFor="trip-interests" className="block text-xs font-semibold text-charcoal-600 mb-1.5">
                    Primary Interests
                  </label>
                  <select
                    id="trip-interests"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full text-sm bg-sand-50/50 border border-sand-200 rounded-xl px-3.5 py-2.5 text-charcoal-700 focus:outline-none focus:ring-2 focus:ring-sand-400"
                  >
                    <option value="Culture & Heritage">Culture & Ancient Citadels</option>
                    <option value="Beaches & Relaxation">Beaches & Coastal Relaxation</option>
                    <option value="Wildlife & Safari">Wildlife Safaris & Elephants</option>
                    <option value="Highlands & Tea Country">Highlands & Misty Tea Hills</option>
                    <option value="Adventure & Hiking">Adventure & Scenic Hikes</option>
                    <option value="All-Round Island Highlights">All-Round Island Highlights</option>
                  </select>
                </div>

                {/* Optional Message */}
                <div>
                  <label htmlFor="trip-notes" className="block text-xs font-semibold text-charcoal-600 mb-1.5">
                    Any specific places or dates? (Optional)
                  </label>
                  <input
                    id="trip-notes"
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Traveling in November with family"
                    className="w-full text-sm bg-sand-50/50 border border-sand-200 rounded-xl px-3.5 py-2.5 text-charcoal-700 focus:outline-none focus:ring-2 focus:ring-sand-400 placeholder:text-charcoal-400"
                  />
                </div>

                {/* Send Buttons */}
                <div className="pt-2 space-y-2">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-sand-400 hover:bg-sand-500 text-charcoal-900 font-semibold text-sm shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-charcoal-900" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={generateEmailSubjectAndBody()}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-sand-300 hover:bg-sand-50 text-charcoal-700 font-medium text-xs transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-charcoal-600" aria-hidden="true" />
                    <span>Or Send via Email</span>
                  </a>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
