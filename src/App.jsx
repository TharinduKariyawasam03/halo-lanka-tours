import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import MobileBottomNav from './components/MobileBottomNav';

function App() {
  const mainRef = useRef(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = window.localStorage.getItem('themePreference');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode ? 'dark' : 'light';
    window.localStorage.setItem('themePreference', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    if (
      !mainRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const sections = gsap
        .utils
        .toArray('section', mainRef.current)
        .filter((section) => section.parentElement === mainRef.current)
        .slice(1);

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => context.revert();
  }, []);

  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col pb-20 md:pb-0 selection:bg-sand-300 selection:text-charcoal-900">
      {/* Sticky Navigation Header */}
      <Navbar
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
      />

      {/* Main Content Sections */}
      <main ref={mainRef} className="flex-grow">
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

        {/* 6. Tour Packages ("Choose Your Sri Lanka Package") */}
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

      {/* Persistent Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
}

export default App;
