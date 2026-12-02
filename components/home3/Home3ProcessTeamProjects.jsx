'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { home3Data } from '@/data/home3Data';
import { ArrowSE, Home3Button, SectionEyebrow } from './Home3Icons';

function ProcessIcon({ type }) {
  if (type === 'bulb') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 4a8 8 0 0 0-5 14.2V22h10v-3.8A8 8 0 0 0 16 4zM12 26h8M14 29h4" />
      </svg>
    );
  }
  if (type === 'checklist') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="6" y="4" width="20" height="24" />
        <path d="M10 11l2 2 4-4M18 12h4M10 19l2 2 4-4M18 20h4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M16 4c4 4 6 9 6 14l-6 4-6-4c0-5 2-10 6-14z" />
      <circle cx="16" cy="14" r="2" />
      <path d="M10 18l-4 4v4l4-2M22 18l4 4v4l-4-2M14 24v4M18 24v4" />
    </svg>
  );
}

export default function Home3ProcessTeamProjects() {
  const [openTeamIdx, setOpenTeamIdx] = useState(null);
  const [projIdx, setProjIdx] = useState(1);

  const projects = home3Data.projects;
  const total = projects.length;
  const prevIdx = (projIdx - 1 + total) % total;
  const nextIdx = (projIdx + 1) % total;

  return (
    <>
      {/* 5. How It Works */}
      <section className="h3-process" id="process">
        <div className="h3-container">
          <div className="h3-sec-head h3-sec-head--center">
            <SectionEyebrow label="HOW IT WORKS" centered />
            <h2 className="h3-sec-title">Our Construction Process</h2>
          </div>

          <div className="h3-process-grid">
            {home3Data.process.map((step) => (
              <article key={step.step} className="h3-proc-card">
                <div className="h3-proc-halo">
                  <span className="h3-proc-ico" aria-hidden="true">
                    <ProcessIcon type={step.icon} />
                  </span>
                  <span className="h3-proc-step">{step.step}</span>
                  <h5>{step.title}</h5>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Meet Our Team */}
      <section className="h3-team" id="team">
        <div className="h3-container">
          <div className="h3-team-head">
            <div>
              <SectionEyebrow label="MEET OUR TEAM" centered={false} />
              <h2 className="h3-sec-title">Our Construction Experts</h2>
            </div>
            <Home3Button href="/about" variant="primary">
              View All Team
            </Home3Button>
          </div>

          <div className="h3-team-grid">
            {home3Data.team.map((member, idx) => (
              <article
                key={member.name}
                className={`h3-team-card ${openTeamIdx === idx ? 'is-open' : ''}`}
              >
                <div
                  className="h3-team-bg"
                  style={{ backgroundImage: `url('${member.image}')` }}
                />
                <div className="h3-team-portrait">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="h3-team-info">
                  <h5>{member.name}</h5>
                  <span>{member.role}</span>
                </div>
                <div className="h3-team-notch" aria-hidden="true" />
                <div className="h3-team-share-wrap">
                  <ul className="h3-team-socials">
                    <li>
                      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.2L5.6 21h-3l7.1-8.1L2.3 3h6.2l4.3 5.7z" /></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" /></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.7.2-1 1.2-1H17V2.2C16.6 2.1 15.5 2 14.3 2 11.7 2 10 3.6 10 6.3V8H7v3.6h3V22h4V11.6h2.8l.5-3.6z" /></svg>
                      </a>
                    </li>
                  </ul>
                  <button
                    type="button"
                    className="h3-team-share-btn"
                    onClick={() => setOpenTeamIdx(openTeamIdx === idx ? null : idx)}
                    aria-label={`Toggle social links for ${member.name}`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Projects Showcase Carousel */}
      <section className="h3-projects" id="projects">
        <div className="h3-fluid-container">
          <div className="h3-projects-track">
            {projects.map((p, i) => {
              const isCenter = i === projIdx;
              const isVisible = isCenter || i === prevIdx || i === nextIdx;
              const order = i === prevIdx ? 1 : isCenter ? 2 : 3;
              return (
                <article
                  key={p.title}
                  className={`h3-proj-slide ${isCenter ? 'is-center' : ''} ${!isVisible ? 'is-hidden' : ''}`}
                  style={{ order }}
                  onClick={() => {
                    if (!isCenter) setProjIdx(i);
                  }}
                >
                  <div className="h3-proj-img">
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="h3-proj-caption">
                    <div>
                      <span>&#8212; {p.category}</span>
                      <h6>{p.title}</h6>
                    </div>
                    <Link
                      href="/services"
                      className="h3-proj-arrow"
                      aria-label={`View ${p.title}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ArrowSE className="" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="h3-proj-controls">
            <button
              type="button"
              className="h3-proj-nav"
              onClick={() => setProjIdx((projIdx - 1 + total) % total)}
              aria-label="Previous project"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 9H4M9 4L4 9l5 5" />
              </svg>
            </button>
            <div className="h3-proj-dots">
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  className={i === projIdx ? 'is-active' : ''}
                  onClick={() => setProjIdx(i)}
                  aria-label={`Show ${p.title}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="h3-proj-nav"
              onClick={() => setProjIdx((projIdx + 1) % total)}
              aria-label="Next project"
            >
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 9h10M9 4l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
