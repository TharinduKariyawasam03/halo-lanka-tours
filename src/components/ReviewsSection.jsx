import React from 'react';
import { customerReviews } from '../data/reviews';
import { Star, MessageCircle, Mail, MapPin, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function ReviewsSection() {
  const whatsappReviewUrl = `https://wa.me/94779036129?text=${encodeURIComponent(
    "Hello HALO LANKA TOURS, I would like to submit a customer review of my journey:\n\n- Name: \n- Country / City: \n- Places Visited: \n- Rating (out of 5 stars): \n- My Review & Feedback: "
  )}`;

  const emailReviewUrl = `mailto:halootours@gmail.com?subject=${encodeURIComponent(
    "Customer Review - HALO LANKA TOURS"
  )}&body=${encodeURIComponent(
    "Hello HALO LANKA TOURS,\n\nI would like to share my customer review and feedback for my Sri Lankan journey:\n\n- Name: \n- Country / City: \n- Places Visited: \n- Rating (out of 5 stars): \n- My Review:\n\nThank you!"
  )}`;

  return (
    <section id="reviews" className="py-24 bg-sky-50/40 border-t border-sand-200/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-sand-600 uppercase bg-sand-200/50 px-3 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sand-600" aria-hidden="true" />
            <span>Verified Customer Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-800 tracking-tight">
            Customer Reviews
          </h2>
          <p className="mt-3 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            All reviews and opinions are submitted directly by our travelers through WhatsApp and Email.
          </p>
        </div>

        {/* If Customer Reviews are present */}
        {customerReviews && customerReviews.length > 0 ? (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {customerReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-3xl p-7 sm:p-8 border border-sand-200/70 shadow-soft hover:shadow-card transition-all duration-200 text-left flex flex-col justify-between relative group"
                >
                  <div>
                    {/* Rating & Source Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1" aria-label={`Rating: ${rev.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= rev.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-sand-200'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="text-xs font-semibold text-charcoal-500 ml-2">
                          {rev.rating}.0
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-2xs font-medium px-2.5 py-1 rounded-full bg-sand-50 text-charcoal-600 border border-sand-200">
                        {rev.source === 'WhatsApp' ? (
                          <MessageCircle className="w-3 h-3 text-[#25D366]" />
                        ) : (
                          <Mail className="w-3 h-3 text-sand-600" />
                        )}
                        <span>Verified via {rev.source}</span>
                      </span>
                    </div>

                    {/* Review Quote */}
                    <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed font-normal mb-6 italic">
                      "{rev.comment}"
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="pt-4 border-t border-sand-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-charcoal-800">
                        {rev.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs text-charcoal-400 mt-0.5">
                        <MapPin className="w-3 h-3 text-sand-500" aria-hidden="true" />
                        <span>{rev.country}</span>
                        <span className="text-sand-300">•</span>
                        <span className="text-charcoal-500 font-medium">{rev.destination}</span>
                      </div>
                    </div>

                    <span className="text-xs text-charcoal-400">
                      {rev.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Invitation */}
            <div className="bg-white border border-sand-200 rounded-3xl p-8 max-w-3xl mx-auto text-center shadow-soft">
              <h3 className="text-xl font-bold text-charcoal-800 mb-2">
                Have you traveled with HALO LANKA TOURS?
              </h3>
              <p className="text-sm text-charcoal-500 mb-6 max-w-md mx-auto">
                We'd love to hear your feedback! Send us your review directly on WhatsApp or Email.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sand-400 hover:bg-sand-500 text-charcoal-900 font-semibold text-sm transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-charcoal-900" aria-hidden="true" />
                  <span>Send Review via WhatsApp</span>
                </a>
                <a
                  href={emailReviewUrl}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-sand-300 hover:bg-sand-50 text-charcoal-700 font-medium text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-sand-600" aria-hidden="true" />
                  <span>Send Review via Email</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Client Submission Hub (Reviews strictly collected via WhatsApp and Email) */
          <div className="bg-white border border-sand-200 rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-card space-y-6">
            <div className="w-14 h-14 rounded-full bg-sand-100 text-sand-600 flex items-center justify-center mx-auto">
              <HeartHandshake className="w-7 h-7 text-sand-600" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold text-charcoal-800 tracking-tight">
                Send Us Your Journey Review
              </h3>
              <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed max-w-lg mx-auto">
                To guarantee 100% genuine feedback from real travelers, we invite all clients who explored Sri Lanka with us to send their reviews directly to our team via WhatsApp or Email.
              </p>
            </div>

            {/* Quick guide of what to send */}
            <div className="bg-sand-50/70 border border-sand-200/80 rounded-2xl p-5 text-left max-w-lg mx-auto">
              <p className="text-xs font-bold text-charcoal-600 uppercase tracking-wider mb-2">
                What to include in your message:
              </p>
              <ul className="text-xs text-charcoal-500 space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand-500"></span>
                  <span>Your name and home country/city</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand-500"></span>
                  <span>Places or tour you experienced (e.g. Ella, Sigiriya, 7-Day Tour)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand-500"></span>
                  <span>Your rating (1 to 5 stars)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand-500"></span>
                  <span>Your feedback and comments about our guidance and service</span>
                </li>
              </ul>
            </div>

            {/* Direct 1-Tap Submission Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Send Review via WhatsApp</span>
              </a>

              <a
                href={emailReviewUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-charcoal-700 hover:bg-charcoal-800 text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-charcoal-600 focus:ring-offset-2"
              >
                <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Send Review via Email</span>
              </a>
            </div>

            <p className="text-xs text-charcoal-400">
              WhatsApp: +94 77 903 6129 • Email: halootours@gmail.com
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
