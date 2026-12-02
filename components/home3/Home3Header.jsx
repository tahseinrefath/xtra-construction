'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowSE, Home3Button, Home3Logo } from './Home3Icons';

export default function Home3Header() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    const trimmed = query.trim();
    router.push(trimmed ? `/services?q=${encodeURIComponent(trimmed)}` : '/services');
  };

  return (
    <>
      <header className="h3-header" id="h3Header">
        <div className="h3-header-inner">
          <div className="h3-header-brand">
            <Home3Logo />
          </div>

          <nav className="h3-nav" aria-label="Main navigation">
            <ul className="h3-nav-list">
              <li className="h3-has-sub">
                <Link href="/" className="is-active">
                  Home <span className="h3-caret" aria-hidden="true">&#9662;</span>
                </Link>
                <ul className="h3-dropdown">
                  <li><Link href="/">Industry Construction</Link></li>
                  <li><a href="#services">Construction Services</a></li>
                  <li><a href="#projects">Featured Projects</a></li>
                </ul>
              </li>
              <li><Link href="/about">About Us</Link></li>
              <li className="h3-has-sub">
                <Link href="/services">
                  Services <span className="h3-caret" aria-hidden="true">&#9662;</span>
                </Link>
                <ul className="h3-dropdown">
                  <li><Link href="/services">All Services</Link></li>
                  <li><a href="#services">Residential &amp; Commercial</a></li>
                  <li><a href="#process">Construction Process</a></li>
                </ul>
              </li>
              <li className="h3-has-sub">
                <a href="#projects">
                  Pages <span className="h3-caret" aria-hidden="true">&#9662;</span>
                </a>
                <ul className="h3-dropdown">
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#team">Our Team</a></li>
                  <li><a href="#pricing">Pricing Plans</a></li>
                  <li><a href="#testimonials">Testimonials</a></li>
                  <li><Link href="/shop">Shop</Link></li>
                  <li><Link href="/faq">FAQ</Link></li>
                </ul>
              </li>
              <li className="h3-has-sub">
                <Link href="/blog">
                  Blog <span className="h3-caret" aria-hidden="true">&#9662;</span>
                </Link>
                <ul className="h3-dropdown">
                  <li><Link href="/blog">Blog Grid</Link></li>
                  <li><a href="#blog">Latest Articles</a></li>
                </ul>
              </li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>

          <div className="h3-header-actions">
            <button
              type="button"
              className="h3-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m16.5 16.5 4.5 4.5" />
              </svg>
            </button>

            <Home3Button href="/contact" variant="dark" className="h3-header-cta">
              Get A Quote
            </Home3Button>

            <button
              type="button"
              className="h3-icon-btn h3-menu-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <div
        className={`h3-search-modal ${searchOpen ? 'open' : ''}`}
        aria-hidden={!searchOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSearchOpen(false);
        }}
      >
        <button
          type="button"
          className="h3-search-close"
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
        >
          &times;
        </button>
        <div className="h3-search-box">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, projects, or building solutions..."
              aria-label="Search"
              autoFocus={searchOpen}
            />
            <button type="submit" aria-label="Submit search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m16.5 16.5 4.5 4.5" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* Offcanvas Drawer */}
      <div
        className={`h3-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`h3-drawer ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
        aria-label="Navigation and Contact Drawer"
      >
        <div className="h3-drawer-head">
          <Home3Logo />
          <button
            type="button"
            className="h3-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close drawer"
          >
            &times;
          </button>
        </div>

        <nav className="h3-drawer-nav">
          <Link href="/" onClick={() => setDrawerOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setDrawerOpen(false)}>About Us</Link>
          <Link href="/services" onClick={() => setDrawerOpen(false)}>Services</Link>
          <a href="#projects" onClick={() => setDrawerOpen(false)}>Projects</a>
          <a href="#pricing" onClick={() => setDrawerOpen(false)}>Pricing Plans</a>
          <Link href="/shop" onClick={() => setDrawerOpen(false)}>Shop</Link>
          <Link href="/faq" onClick={() => setDrawerOpen(false)}>FAQ</Link>
          <Link href="/blog" onClick={() => setDrawerOpen(false)}>Blog</Link>
          <Link href="/contact" onClick={() => setDrawerOpen(false)}>Contact</Link>
        </nav>

        <div className="h3-drawer-contact">
          <h6>Contact Us</h6>
          <p><strong>Address:</strong> 2346 Johnson St, New York, NY 10007</p>
          <p><strong>Email:</strong> <a href="mailto:info@construction-demo.com">info@construction-demo.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+18182345678">+1 (818) 23 45 678</a></p>
          <Link
            href="/contact"
            onClick={() => setDrawerOpen(false)}
            className="h3-btn h3-btn--primary"
            style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}
          >
            <span className="h3-btn-text">
              <span>Get A Quote</span>
              <span>Get A Quote</span>
            </span>
            <ArrowSE />
          </Link>
        </div>
      </aside>
    </>
  );
}
