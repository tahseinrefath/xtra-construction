'use client';

import React, { useEffect, useState } from 'react';
import '@/styles/home3.css';
import Home3Header from '@/components/home3/Home3Header';
import Home3Hero from '@/components/home3/Home3Hero';
import Home3AboutServicesWcu from '@/components/home3/Home3AboutServicesWcu';
import Home3ProcessTeamProjects from '@/components/home3/Home3ProcessTeamProjects';
import Home3PricingTestimonialsBlog from '@/components/home3/Home3PricingTestimonialsBlog';
import Home3Footer from '@/components/home3/Home3Footer';
import CookieConsent from '@/components/ui/CookieConsent';

export default function HomeView() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="h3-page flex-1 flex flex-col min-h-screen">
      <Home3Header />

      <main className="flex-1">
        <Home3Hero />
        <Home3AboutServicesWcu onPlayVideo={() => setVideoOpen(true)} />
        <Home3ProcessTeamProjects />
        <Home3PricingTestimonialsBlog />
      </main>

      <Home3Footer />

      {showTop && (
        <button
          type="button"
          className="h3-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}

      {videoOpen && (
        <div
          className="h3-video-modal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setVideoOpen(false);
          }}
        >
          <div className="h3-video-box">
            <button
              type="button"
              className="h3-video-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
            >
              &times;
            </button>
            <div className="h3-video-placeholder">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <p>XTRA Construction — Company Overview &amp; Site Engineering Showcase</p>
            </div>
          </div>
        </div>
      )}

      <CookieConsent />
    </div>
  );
}
