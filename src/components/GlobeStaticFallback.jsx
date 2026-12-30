import React from 'react';

export default function GlobeStaticFallback({
  loading = false,
  unavailable = false,
}) {
  return (
    <div className="globe-static-fallback">
      <div className="globe-fallback-orbit">
        <img
          className="globe-fallback-sphere"
          src="/images/globe-static-fallback.svg"
          alt="Illustrated Earth with a marker over Sri Lanka"
        />
      </div>
      <div
        className="globe-fallback-caption"
        role={loading || unavailable ? 'status' : undefined}
        aria-live={loading || unavailable ? 'polite' : undefined}
      >
        <span className="globe-fallback-eyebrow">Indian Ocean</span>
        <strong>
          {loading
            ? 'Preparing your globe…'
            : unavailable
              ? 'Explore Sri Lanka'
              : 'Welcome to Sri Lanka'}
        </strong>
        <span>
          {unavailable
            ? 'The interactive globe is unavailable in this browser.'
            : 'Explore the Pearl of the Indian Ocean'}
        </span>
        {!loading && <a href="#destinations">Explore Destinations →</a>}
      </div>
    </div>
  );
}
