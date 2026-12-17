import { useEffect } from 'react';
import {
  CalendarDays,
  Check,
  Clock,
  Hotel,
  MapPin,
  Minus,
  X
} from 'lucide-react';

export default function PackageDetailsModal({ tourPackage, onClose }) {
  useEffect(() => {
    if (!tourPackage) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose, tourPackage]);

  if (!tourPackage) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/70 p-4 sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="package-details-title"
      >
        <div className="flex items-start justify-between gap-4 border-b border-sand-200 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
              {tourPackage.focus}
            </p>
            <h2
              id="package-details-title"
              className="mt-1 text-2xl font-bold text-charcoal-800 sm:text-3xl"
            >
              {tourPackage.title}
            </h2>
            <p className="mt-2 text-sm text-charcoal-500">{tourPackage.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-sand-200 p-2 text-charcoal-500 transition hover:bg-sand-100 hover:text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-sand-400"
            aria-label="Close package details"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl bg-sand-50 p-4">
              <CalendarDays className="h-5 w-5 text-sand-600" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-charcoal-400">Duration</p>
                <p className="text-sm font-semibold text-charcoal-800">{tourPackage.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-sand-50 p-4">
              <MapPin className="h-5 w-5 text-sand-600" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-charcoal-400">Destinations</p>
                <p className="text-sm font-semibold text-charcoal-800">{tourPackage.route.join(' · ')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-sand-50 p-4">
              <Clock className="h-5 w-5 text-sand-600" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-charcoal-400">Tour style</p>
                <p className="text-sm font-semibold text-charcoal-800">Private · English guide</p>
              </div>
            </div>
          </div>

          <section className="mt-8">
            <h3 className="text-xl font-bold text-charcoal-800">Day-by-day itinerary</h3>
            <div className="mt-4 space-y-4">
              {tourPackage.itinerary.map((day) => (
                <article key={day.day} className="rounded-2xl border border-sand-200 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-sand-600">{day.day}</p>
                      <h4 className="mt-1 text-lg font-bold text-charcoal-800">{day.route}</h4>
                    </div>
                    {day.overnight && (
                      <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-charcoal-600">
                        Overnight: {day.overnight}
                      </span>
                    )}
                  </div>
                  {day.travel && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-charcoal-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {day.travel}
                    </p>
                  )}
                  <ul className="mt-4 space-y-2">
                    {day.activities.map((activity) => (
                      <li key={activity} className="flex items-start gap-2 text-sm leading-relaxed text-charcoal-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                  {day.optional && (
                    <div className="mt-4 rounded-xl bg-sand-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-charcoal-400">
                        Optional activities · additional cost
                      </p>
                      <p className="mt-2 text-sm text-charcoal-600">{day.optional.join(' · ')}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-charcoal-800">
              <Hotel className="h-5 w-5 text-sand-600" aria-hidden="true" />
              Hotel options
            </h3>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-sand-200">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-sand-50 text-xs uppercase tracking-wider text-charcoal-500">
                  <tr>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Standard</th>
                    <th className="px-4 py-3">Deluxe</th>
                    <th className="px-4 py-3">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {tourPackage.hotels.map((hotel) => (
                    <tr key={hotel.location} className="border-t border-sand-100">
                      <td className="px-4 py-3 font-semibold text-charcoal-700">{hotel.location}</td>
                      <td className="px-4 py-3 text-charcoal-600">{hotel.standard}</td>
                      <td className="px-4 py-3 text-charcoal-600">{hotel.deluxe}</td>
                      <td className="px-4 py-3 text-charcoal-600">{hotel.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-sage-200 bg-sage-50/60 p-5">
              <h3 className="text-lg font-bold text-charcoal-800">Tour includes</h3>
              <ul className="mt-3 space-y-2">
                {tourPackage.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-charcoal-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-sand-200 bg-sand-50/60 p-5">
              <h3 className="text-lg font-bold text-charcoal-800">Tour excludes</h3>
              <ul className="mt-3 space-y-2">
                {tourPackage.excludes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-charcoal-600">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8 rounded-2xl bg-charcoal-800 p-5 text-white">
            <h3 className="text-lg font-bold">Package pricing</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {tourPackage.pricing.map((option) => (
                <div key={option.tier} className="rounded-xl bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-sand-300">{option.tier}</p>
                  <p className="mt-1 text-2xl font-bold">{option.price}</p>
                  <p className="mt-1 text-xs text-white/70">{option.detail} · per person</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/65">{tourPackage.pricingNote}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
