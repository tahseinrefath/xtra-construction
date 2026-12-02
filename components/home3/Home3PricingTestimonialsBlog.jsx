'use client';

import React, { useState } from 'react';
import { home3Data } from '@/data/home3Data';
import { Home3Button, SectionEyebrow } from './Home3Icons';

export default function Home3PricingTestimonialsBlog() {
  const [testiIdx, setTestiIdx] = useState(0);
  const testimonials = home3Data.testimonials;
  const activeReview = testimonials[testiIdx];

  return (
    <>
      {/* 8. Pricing Plans */}
      <section className="h3-pricing" id="pricing">
        <div
          className="h3-pricing-bg"
          style={{ backgroundImage: "url('/assets/home3/hero-bg.jpg')" }}
        />
        <div className="h3-pricing-tri" aria-hidden="true" />

        <div className="h3-container">
          <div className="h3-sec-head h3-sec-head--center">
            <SectionEyebrow label="OUR PRICING PLANS" centered />
            <h2 className="h3-sec-title h3-sec-title--light">
              Construction Packages &amp; Pricing
            </h2>
          </div>

          <div className="h3-pricing-grid">
            {home3Data.pricing.map((tier) => (
              <article
                key={tier.name}
                className={`h3-price-card ${tier.featured ? 'is-featured' : ''}`}
              >
                <div className="h3-price-head">
                  <h5>{tier.name}</h5>
                  <div className="h3-price-val">
                    {tier.price}
                    <small>{tier.unit}</small>
                  </div>
                  <p>{tier.subtitle}</p>
                </div>

                <ul className="h3-price-features">
                  {tier.features.map((feat) => (
                    <li key={feat}>
                      <span className="h3-feat-dot" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 4l4 4-4 4" />
                        </svg>
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="h3-price-cta">
                  <Home3Button
                    href="/contact"
                    variant={tier.featured ? 'primary' : 'dark'}
                  >
                    Get Started
                  </Home3Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews & Client Logos */}
      <section className="h3-testimonials" id="testimonials">
        <div className="h3-container">
          <div className="h3-testi-grid">
            <div>
              <SectionEyebrow label="CUSTOMER REVIEWS" centered={false} />
              <h2 className="h3-sec-title">What Our Clients Say</h2>

              <div className="h3-testi-slider">
                <blockquote key={activeReview.author} className="h3-testi-slide">
                  <div className="h3-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <svg key={star} viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 1.5l2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 14.7l-5.1 2.8 1-5.8L1.7 7.6l5.8-.8z" />
                      </svg>
                    ))}
                  </div>
                  <p>“{activeReview.quote}”</p>
                  <footer>
                    <h4>{activeReview.author}</h4>
                    <span>{activeReview.role}</span>
                  </footer>
                </blockquote>

                <div className="h3-testi-arrows">
                  <button
                    type="button"
                    className="h3-testi-btn h3-testi-btn--prev"
                    onClick={() =>
                      setTestiIdx((testiIdx - 1 + testimonials.length) % testimonials.length)
                    }
                    aria-label="Previous review"
                  >
                    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 14L4 4M4 13V4h9" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="h3-testi-btn h3-testi-btn--next"
                    onClick={() => setTestiIdx((testiIdx + 1) % testimonials.length)}
                    aria-label="Next review"
                  >
                    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4l10 10M14 5v9H5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="h3-testi-map">
              <svg className="h3-world-svg" viewBox="0 0 700 380" fill="currentColor" aria-hidden="true">
                <g opacity="0.22">
                  <circle cx="110" cy="80" r="4" /><circle cx="128" cy="76" r="4" /><circle cx="146" cy="74" r="4" /><circle cx="164" cy="78" r="4" /><circle cx="182" cy="84" r="4" />
                  <circle cx="102" cy="98" r="4" /><circle cx="120" cy="96" r="4" /><circle cx="138" cy="96" r="4" /><circle cx="156" cy="96" r="4" /><circle cx="174" cy="100" r="4" /><circle cx="192" cy="104" r="4" />
                  <circle cx="116" cy="116" r="4" /><circle cx="134" cy="116" r="4" /><circle cx="152" cy="116" r="4" /><circle cx="170" cy="118" r="4" /><circle cx="188" cy="122" r="4" />
                  <circle cx="130" cy="136" r="4" /><circle cx="148" cy="136" r="4" /><circle cx="166" cy="138" r="4" /><circle cx="180" cy="144" r="4" />
                  <circle cx="144" cy="156" r="4" /><circle cx="160" cy="160" r="4" /><circle cx="154" cy="178" r="4" />
                  <circle cx="194" cy="204" r="4" /><circle cx="212" cy="206" r="4" /><circle cx="228" cy="212" r="4" />
                  <circle cx="192" cy="224" r="4" /><circle cx="210" cy="224" r="4" /><circle cx="228" cy="228" r="4" /><circle cx="244" cy="234" r="4" />
                  <circle cx="204" cy="244" r="4" /><circle cx="222" cy="246" r="4" /><circle cx="238" cy="252" r="4" />
                  <circle cx="210" cy="264" r="4" /><circle cx="226" cy="268" r="4" /><circle cx="214" cy="286" r="4" /><circle cx="208" cy="306" r="4" /><circle cx="204" cy="326" r="4" />
                  <circle cx="320" cy="76" r="4" /><circle cx="338" cy="72" r="4" /><circle cx="356" cy="74" r="4" /><circle cx="374" cy="78" r="4" />
                  <circle cx="314" cy="94" r="4" /><circle cx="332" cy="92" r="4" /><circle cx="350" cy="92" r="4" /><circle cx="368" cy="94" r="4" /><circle cx="386" cy="96" r="4" />
                  <circle cx="322" cy="112" r="4" /><circle cx="340" cy="112" r="4" /><circle cx="358" cy="112" r="4" /><circle cx="376" cy="114" r="4" />
                  <circle cx="334" cy="130" r="4" /><circle cx="352" cy="130" r="4" /><circle cx="370" cy="132" r="4" />
                  <circle cx="326" cy="162" r="4" /><circle cx="344" cy="160" r="4" /><circle cx="362" cy="162" r="4" /><circle cx="380" cy="166" r="4" /><circle cx="398" cy="170" r="4" />
                  <circle cx="320" cy="182" r="4" /><circle cx="338" cy="182" r="4" /><circle cx="356" cy="182" r="4" /><circle cx="374" cy="184" r="4" /><circle cx="392" cy="188" r="4" />
                  <circle cx="346" cy="202" r="4" /><circle cx="364" cy="204" r="4" /><circle cx="382" cy="206" r="4" /><circle cx="400" cy="208" r="4" />
                  <circle cx="358" cy="224" r="4" /><circle cx="376" cy="224" r="4" /><circle cx="394" cy="226" r="4" />
                  <circle cx="364" cy="244" r="4" /><circle cx="382" cy="246" r="4" /><circle cx="370" cy="264" r="4" /><circle cx="386" cy="268" r="4" /><circle cx="374" cy="286" r="4" />
                  <circle cx="418" cy="76" r="4" /><circle cx="436" cy="74" r="4" /><circle cx="454" cy="72" r="4" /><circle cx="472" cy="74" r="4" /><circle cx="490" cy="76" r="4" /><circle cx="508" cy="80" r="4" /><circle cx="526" cy="84" r="4" /><circle cx="544" cy="88" r="4" />
                  <circle cx="416" cy="96" r="4" /><circle cx="434" cy="96" r="4" /><circle cx="452" cy="94" r="4" /><circle cx="470" cy="94" r="4" /><circle cx="488" cy="96" r="4" /><circle cx="506" cy="98" r="4" /><circle cx="524" cy="102" r="4" /><circle cx="542" cy="106" r="4" /><circle cx="560" cy="110" r="4" />
                  <circle cx="424" cy="116" r="4" /><circle cx="442" cy="116" r="4" /><circle cx="460" cy="116" r="4" /><circle cx="478" cy="116" r="4" /><circle cx="496" cy="118" r="4" /><circle cx="514" cy="120" r="4" /><circle cx="532" cy="124" r="4" /><circle cx="550" cy="128" r="4" />
                  <circle cx="432" cy="136" r="4" /><circle cx="450" cy="136" r="4" /><circle cx="468" cy="138" r="4" /><circle cx="486" cy="140" r="4" /><circle cx="504" cy="142" r="4" /><circle cx="522" cy="146" r="4" /><circle cx="540" cy="148" r="4" />
                  <circle cx="458" cy="158" r="4" /><circle cx="476" cy="160" r="4" /><circle cx="494" cy="164" r="4" /><circle cx="512" cy="168" r="4" /><circle cx="530" cy="172" r="4" />
                  <circle cx="474" cy="180" r="4" /><circle cx="492" cy="184" r="4" /><circle cx="510" cy="190" r="4" /><circle cx="528" cy="194" r="4" />
                  <circle cx="504" cy="212" r="4" /><circle cx="522" cy="216" r="4" /><circle cx="540" cy="222" r="4" />
                  <circle cx="548" cy="256" r="4" /><circle cx="566" cy="256" r="4" /><circle cx="584" cy="260" r="4" />
                  <circle cx="544" cy="276" r="4" /><circle cx="562" cy="276" r="4" /><circle cx="580" cy="278" r="4" /><circle cx="598" cy="282" r="4" />
                  <circle cx="566" cy="296" r="4" /><circle cx="584" cy="298" r="4" />
                </g>
              </svg>

              {testimonials.map((t, i) => (
                <button
                  key={t.author}
                  type="button"
                  className={`h3-map-avatar ${i === testiIdx ? 'is-active' : ''}`}
                  style={{ left: t.mapX, top: t.mapY }}
                  onClick={() => setTestiIdx(i)}
                  aria-label={`Read review by ${t.author}`}
                >
                  <img src={t.avatar} alt={t.author} />
                </button>
              ))}
            </div>
          </div>

          <ul className="h3-clients-strip" aria-label="Trusted construction partners">
            <li><svg viewBox="0 0 170 44" fill="currentColor"><path d="M8 32V12l12-6 12 6v20H24V20h-8v12z" /><text x="42" y="28" fontFamily="Exo, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">BUILDTECH</text></svg></li>
            <li><svg viewBox="0 0 170 44" fill="currentColor"><rect x="8" y="10" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M14 26l10-10" /><text x="42" y="28" fontFamily="Exo, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">IRONWORKS</text></svg></li>
            <li><svg viewBox="0 0 170 44" fill="currentColor"><path d="M8 32h6V16H8zm9 0h6V8h-6zm9 0h6V20h-6z" /><text x="42" y="28" fontFamily="Exo, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">SKYLINE CO</text></svg></li>
            <li><svg viewBox="0 0 170 44" fill="currentColor"><polygon points="20,8 34,32 6,32" /><text x="44" y="28" fontFamily="Exo, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">APEX STEEL</text></svg></li>
            <li><svg viewBox="0 0 170 44" fill="currentColor"><circle cx="20" cy="21" r="11" fill="none" stroke="currentColor" strokeWidth="3" /><rect x="16" y="17" width="8" height="8" /><text x="42" y="28" fontFamily="Exo, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">STRUCTURA</text></svg></li>
          </ul>
        </div>
      </section>

      {/* 10. Latest Blog */}
      <section className="h3-blog" id="blog">
        <div className="h3-container">
          <div className="h3-sec-head h3-sec-head--center">
            <SectionEyebrow label="LATEST BLOG" centered />
            <h2 className="h3-sec-title">Our News &amp; Articles</h2>
          </div>

          <div className="h3-blog-list">
            {home3Data.blog.map((post) => (
              <article
                key={post.title}
                className={`h3-blog-row ${post.reverse ? 'is-reverse' : ''}`}
              >
                <div className="h3-blog-media">
                  <img src={post.image} alt={post.title} />
                  <div className="h3-blog-date">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="4" width="14" height="13" />
                      <path d="M3 8h14M7 2v3M13 2v3" />
                    </svg>
                    <span>{post.date}</span>
                  </div>
                  <span className="h3-blog-connector" aria-hidden="true">
                    <i />
                  </span>
                </div>

                <div className="h3-blog-body">
                  <div className="h3-blog-meta">
                    <span>&#8212; {post.author} By</span>
                    <span>&#8212; {post.comments}</span>
                  </div>
                  <h5>{post.title}</h5>
                  <p>{post.excerpt}</p>
                  <Home3Button href="/blog" variant="outline">
                    View More
                  </Home3Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
