import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Destinations from './components/Destinations';
import Experiences from './components/Experiences';
import TravelAdvice from './components/TravelAdvice';
import Itineraries from './components/Itineraries';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col selection:bg-sand-300 selection:text-charcoal-900">
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Why Travel With Us ("Travel Sri Lanka With Confidence") */}
        <WhyUs />

        {/* 3. Destinations Discovery ("Explore Sri Lanka") */}
        <Destinations />

        {/* 4. Experiences ("Experiences You'll Remember") */}
        <Experiences />

        {/* 5. Travel Advice ("Need Help Planning Your Sri Lankan Journey?") */}
        <TravelAdvice />

        {/* 6. Travel Inspiration / Itineraries ("Start With an Idea") */}
        <Itineraries />

        {/* 7. Client Reviews & Opinions */}
        <ReviewsSection />

        {/* 8. About Us ("About HALO LANKA TOURS") */}
        <AboutSection />

        {/* 9. Contact & Trip Planning ("Ready to Discover Sri Lanka?") */}
        <ContactSection />
      </main>

      {/* Professional Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp Action */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
