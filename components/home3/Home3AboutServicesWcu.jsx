'use client';

import React from 'react';
import Link from 'next/link';
import { home3Data } from '@/data/home3Data';
import { ArrowSE, Home3Button, SectionEyebrow } from './Home3Icons';

function ServiceIcon({ type }) {
  if (type === 'residential') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 15L16 5l12 10M7 13v14h18V13M13 27v-8h6v8" />
      </svg>
    );
  }
  if (type === 'renovation') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 27h22M8 27V12l8-6 8 6v15M13 18h6M16 15v6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 17L16 6l13 11M6 15v12h20V15M11 27v-7h10v7M21 9V5h4v7" />
    </svg>
  );
}

export default function Home3AboutServicesWcu({ onPlayVideo }) {
  return (
    <>
      {/* 2. About Us */}
      <section className="h3-about" id="about">
        <svg className="h3-about-watermark" viewBox="0 0 360 360" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M60 330V60h220M60 110l120-50M240 60v95M210 155h60l-30 35zM30 330h280M90 330V160h90v170" />
        </svg>

        <div className="h3-container h3-about-grid">
          <div className="h3-about-left">
            <div className="h3-side-eyebrow">
              <span>ABOUT US</span>
              <div className="h3-v-line">
                <i />
              </div>
            </div>

            <div>
              <h2 className="h3-sec-title">Who We Are in the World of Construction</h2>
              <p className="h3-about-desc">
                From residential developments to complex commercial builds, we deliver transparent engineering,
                disciplined site supervision, and enduring architectural quality on every square foot.
              </p>

              <div className="h3-about-features">
                <div className="h3-about-feat">
                  <div className="h3-feat-ico">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M16 4a8 8 0 0 0-5 14.2V22h10v-3.8A8 8 0 0 0 16 4zM12 26h8M14 29h4" />
                      <circle cx="16" cy="12" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <h6>Design &amp; Build</h6>
                    <p>Integrated architectural planning and turnkey site execution.</p>
                  </div>
                </div>
                <div className="h3-about-feat">
                  <div className="h3-feat-ico">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="6" y="4" width="16" height="24" />
                      <path d="M10 10h8M10 15h8M10 20h5M24 12l4-4 2 2-8 10-3 1 1-3z" />
                    </svg>
                  </div>
                  <div>
                    <h6>General Contracting</h6>
                    <p>Fixed-milestone budgeting, safety compliance, and QA control.</p>
                  </div>
                </div>
              </div>

              <Home3Button href="/about" variant="primary">
                More About Us
              </Home3Button>
            </div>
          </div>

          <div className="h3-about-right">
            <div className="h3-collage-wrap">
              <div className="h3-collage-wedge" aria-hidden="true" />
              <div className="h3-collage-circle">
                <div className="h3-wedge h3-wedge-1">
                  <img src="/assets/home3/about-collage.jpg" alt="Steel structure construction" />
                </div>
                <div className="h3-wedge h3-wedge-2">
                  <img src="/assets/home3/hero-pill.jpg" alt="Site engineers planning" />
                </div>
                <div className="h3-wedge h3-wedge-3">
                  <img src="/assets/home3/hero-builders.jpg" alt="Builders with architectural blueprints" />
                </div>
              </div>

              <button
                type="button"
                className="h3-play-stamp"
                onClick={onPlayVideo}
                aria-label="Watch company video"
              >
                <svg viewBox="0 0 126 126" className="h3-spin-slow">
                  <defs>
                    <path
                      id="h3AboutPlayPath"
                      d="M 63, 63 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                    />
                  </defs>
                  <circle cx="63" cy="63" r="61" fill="#ffffff" />
                  <text fill="#0e121d" fontSize="10.2" fontWeight="700" letterSpacing="3.2">
                    <textPath href="#h3AboutPlayPath">PLAY VIDEO &#8226; PLAY VIDEO &#8226; </textPath>
                  </text>
                </svg>
                <span className="h3-play-tri" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="h3-services" id="services">
        <div className="h3-container">
          <div className="h3-sec-head h3-sec-head--center">
            <SectionEyebrow label="WHAT WE DO" centered />
            <h2 className="h3-sec-title">Our Construction Services</h2>
          </div>

          <div className="h3-services-grid">
            {home3Data.services.map((s) => (
              <article key={s.title} className="h3-svc-card">
                <div className="h3-svc-body">
                  <h5>{s.title}</h5>
                  <p>{s.text}</p>
                  <Link href="/services" className="h3-text-link">
                    <span>READ MORE</span>
                    <ArrowSE className="" />
                  </Link>
                </div>
                <div className="h3-svc-media">
                  <div className="h3-svc-img-clip">
                    <img src={s.image} alt={s.title} />
                  </div>
                  <span className="h3-svc-badge" aria-hidden="true">
                    <ServiceIcon type={s.icon} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="h3-wcu" id="why-us">
        <div
          className="h3-wcu-bg"
          style={{ backgroundImage: "url('/assets/home3/hero-bg.jpg')" }}
        />
        <div className="h3-wcu-decors" aria-hidden="true">
          <span className="h3-plus-grid" />
          <span className="h3-chev-pattern" />
        </div>

        <div className="h3-container h3-wcu-grid">
          <div className="h3-wcu-left">
            <div className="h3-side-eyebrow">
              <span>WHY CHOOSE US</span>
              <div className="h3-v-line">
                <i />
              </div>
            </div>

            <div>
              <h2 className="h3-sec-title h3-sec-title--light">
                Your Reliable Construction Partner
              </h2>
              <p className="h3-wcu-intro">
                We combine experienced field engineering, rigorous site quality audits, and clear client
                communication to deliver every project without compromise.
              </p>

              <ul className="h3-wcu-steps">
                {home3Data.wcuSteps.map((item) => (
                  <li key={item.no} className={item.active ? 'is-active' : ''}>
                    <span className="h3-wcu-num">{item.no}</span>
                    <div>
                      <h5>{item.title}</h5>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Home3Button href="/about" variant="primary">
                More About Us
              </Home3Button>
            </div>
          </div>

          <div className="h3-wcu-right">
            <div className="h3-wcu-history">
              <span className="h3-wcu-watermark" aria-hidden="true">&#8600;</span>
              <span className="h3-since-label">SINCE</span>
              <div className="h3-since-year">2003</div>
              <p>
                Over two decades of structural mastery across custom homes, commercial towers, and
                industrial civil developments.
              </p>
              <Link href="/about" className="h3-history-link">
                <span>Read Our History</span>
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 14L14 4M6 4h8v8" />
                </svg>
              </Link>
            </div>

            <div className="h3-wcu-quote">
              <svg className="h3-quote-mark" viewBox="0 0 40 30" fill="currentColor" aria-hidden="true">
                <path d="M0 18C0 8 6 2 16 0l2 5c-5 2-8 5-8 10h7v15H0V18zm22 0C22 8 28 2 38 0l2 5c-5 2-8 5-8 10h7v15H22V18z" />
              </svg>
              <blockquote>
                “Excellent service, on-time delivery, and top-quality work—our dream home became a reality!”
              </blockquote>
              <cite>[ Lucas Theodore, Founder ]</cite>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
