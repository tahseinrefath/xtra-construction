'use client';

import React from 'react';
import { Home3Button } from './Home3Icons';

export default function Home3Hero() {
  return (
    <section className="h3-hero" id="hero">
      <div
        className="h3-hero-bg"
        style={{ backgroundImage: "url('/assets/home3/hero-bg.jpg')" }}
      />
      <div className="h3-hero-grid-lines" aria-hidden="true" />
      <div className="h3-hero-shape" aria-hidden="true" />

      <div className="h3-fluid-container h3-hero-inner">
        <div>
          <h1 className="h3-hero-title">
            <span className="h3-hero-row-1">
              <span className="h3-solid">QUALITY</span>
              <span className="h3-stroke">CONSTRUCTION</span>
            </span>
            <span className="h3-hero-row-2">
              <span className="h3-hero-arrow-lg" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="square">
                  <path d="M12 12l38 38M50 18v32H18" />
                </svg>
              </span>
              <span className="h3-hero-pill">
                <img
                  src="/assets/home3/hero-pill.jpg"
                  alt="Construction engineers reviewing site blueprints"
                />
              </span>
              <span className="h3-hero-stack">
                <span>FOR MODERN</span>
                <span>LIVING</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="h3-hero-bottom">
          <div className="h3-hero-photo">
            <img
              src="/assets/home3/hero-builders.jpg"
              alt="Smiling site builders holding construction plans"
            />
          </div>

          <div className="h3-hero-copy">
            <div className="h3-hero-lead-wrap">
              <p>
                We provide tailored construction and engineering solutions backed by precision planning,
                certified safety, and proven craftsmanship —
              </p>
              <div className="h3-orange-divider" aria-hidden="true">
                <span />
                <i />
              </div>
              <p>helping residential and commercial clients build structures that endure.</p>
            </div>

            <div className="h3-hero-cta-wrap">
              <Home3Button href="/contact" variant="primary">
                Get Started
              </Home3Button>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="h3-hero-stamp-tab" aria-label="Scroll to About Us">
        <div className="h3-stamp-circle">
          <svg viewBox="0 0 120 120" className="h3-spin-slow">
            <defs>
              <path
                id="h3HeroStampPath"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>
            <circle cx="60" cy="60" r="56" fill="#ffffff" />
            <text fill="#0e121d" fontSize="9.2" fontWeight="700" letterSpacing="2.3">
              <textPath href="#h3HeroStampPath">
                XTRA CONSTRUCTION &#8226; SINCE 2003 &#8226; BUILD SMART &#8226;
              </textPath>
            </text>
          </svg>
          <span className="h3-stamp-star" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
            </svg>
          </span>
        </div>
      </a>
    </section>
  );
}
