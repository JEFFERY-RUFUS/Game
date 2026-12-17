import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from './data/gameData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CharacterShowcase from './components/CharacterShowcase';
import FeaturesSection from './components/FeaturesSection';
import EnvironmentsSection from './components/EnvironmentsSection';
import GallerySection from './components/GallerySection';
import SeedGarden from './components/SeedGarden';
import PrebookSection from './components/PrebookSection';
import FindBookingSection from './components/FindBookingSection';
import ReleaseSection from './components/ReleaseSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isTwilight, setIsTwilight] = useState(false);
  const [prefillBookingId, setPrefillBookingId] = useState('');

  useEffect(() => {
    if (isTwilight) {
      document.body.classList.add('ambient-twilight');
    } else {
      document.body.classList.remove('ambient-twilight');
    }
  }, [isTwilight]);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJumpToFind = (bookingId) => {
    setPrefillBookingId(bookingId);
    const el = document.getElementById('find-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isTwilight={isTwilight}
        onToggleTwilight={() => setIsTwilight((prev) => !prev)}
      />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CharacterShowcase />
        <FeaturesSection />
        <EnvironmentsSection />
        <GallerySection />
        <SeedGarden />
        <PrebookSection onJumpToFind={handleJumpToFind} />
        <FindBookingSection prefillBookingId={prefillBookingId} />
        <ReleaseSection />
      </main>

      <Footer />
    </div>
  );
}
