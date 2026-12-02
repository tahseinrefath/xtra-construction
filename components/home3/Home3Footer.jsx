'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Home3Logo } from './Home3Icons';

export default function Home3Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ msg: '', err: false });

  const handleSubscribe = (e) => {
    e.preventDefault();
    const val = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) {
      setStatus({ msg: 'Please enter a valid email address.', err: true });
      return;
    }
    setStatus({ msg: 'Subscribed! Thank you for joining our updates.', err: false });
    setEmail('');
  };

  return (
    <footer className="h3-footer">
      <div
        className="h3-footer-bg"
        style={{ backgroundImage: "url('/assets/home3/hero-bg.jpg')" }}
      />
      <div className="h3-footer-accents" aria-hidden="true" />

      <div className="h3-container">
        <div
          className="h3-footer-knockout"
          style={{ backgroundImage: "url('/assets/home3/hero-bg.jpg')" }}
        >
          INDUSTRY CONSTRUCTION
        </div>

        <div className="h3-footer-main">
          <div className="h3-footer-col h3-footer-links-wrap">
            <div className="h3-footer-links">
              <h6>QUICK LINKS</h6>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/blog">Articles &amp; Blog</Link></li>
              </ul>
            </div>
            <div className="h3-footer-links">
              <h6>SERVICES</h6>
              <ul>
                <li><Link href="/services">Residential Construction</Link></li>
                <li><Link href="/services">Industrial Construction</Link></li>
                <li><Link href="/services">Renovation &amp; Remodeling</Link></li>
                <li><Link href="/services">Civil Infrastructure</Link></li>
              </ul>
            </div>
          </div>

          <div className="h3-footer-col h3-footer-brand">
            <Home3Logo />
            <p>
              Delivering dependable residential, commercial, and industrial engineering with precision
              planning and enduring workmanship since 2003.
            </p>
            <ul className="h3-footer-socials">
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 8.5h3.8V20H4.5zM6.4 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm4.1 5.5h3.6v1.6c.5-1 1.8-1.9 3.7-1.9 3.9 0 4.6 2.5 4.6 5.8V20h-3.8v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20h-3.8z" /></svg>
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.2L5.6 21h-3l7.1-8.1L2.3 3h6.2l4.3 5.7z" /></svg>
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
          </div>

          <div className="h3-footer-col h3-footer-newsletter">
            <h5>OUR NEWSLETTER</h5>
            <form className="h3-newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Email address"
                required
              />
              <button type="submit">SUBSCRIBE NOW</button>
            </form>
            <p className={`h3-newsletter-status ${status.err ? 'is-err' : ''}`} role="status">
              {status.msg}
            </p>
            <ul className="h3-footer-legal">
              <li><Link href="/faq">Terms &amp; Conditions</Link></li>
              <li><Link href="/faq">Privacy Policy</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="h3-footer-bottom">
          <p>Copyright &copy; 2026 All Rights Reserved <span>XTRA Construction</span></p>
        </div>
      </div>
    </footer>
  );
}
