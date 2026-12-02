'use client';

import React from 'react';
import Link from 'next/link';

export function Home3Logo() {
  return (
    <Link href="/" className="h3-logo" aria-label="XTRA Construction Home">
      <svg className="h3-logo-mark" viewBox="0 0 46 46" aria-hidden="true">
        <rect x="4" y="20" width="9" height="22" fill="#ff5e14" />
        <polygon points="18,10 28,4 28,42 18,42" fill="#ff5e14" />
        <polygon points="32,14 42,20 42,42 32,42" fill="#ffffff" />
        <rect x="2" y="42" width="42" height="2" fill="#ff5e14" />
      </svg>
      <span className="h3-logo-words">
        <strong>XTRA</strong>
        <small>CONSTRUCTION</small>
      </span>
    </Link>
  );
}

export function ArrowSE({ className = 'h3-btn-arrow' }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 4l10 10M14 5v9H5" />
    </svg>
  );
}

export function Home3Button({ href, variant = 'primary', className = '', children, onClick }) {
  const cls = `h3-btn h3-btn--${variant} ${className}`.trim();
  if (href) {
    return (
      <Link href={href} className={cls}>
        <span className="h3-btn-text">
          <span>{children}</span>
          <span>{children}</span>
        </span>
        <ArrowSE />
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      <span className="h3-btn-text">
        <span>{children}</span>
        <span>{children}</span>
      </span>
      <ArrowSE />
    </button>
  );
}

export function SectionEyebrow({ label, centered = true }) {
  return (
    <p className={`h3-eyebrow ${centered ? '' : 'h3-eyebrow--left'}`}>
      <span className="h3-dot-line">
        <i />
      </span>
      <span>{label}</span>
      {centered && (
        <span className="h3-dot-line h3-dot-line--r">
          <i />
        </span>
      )}
    </p>
  );
}
