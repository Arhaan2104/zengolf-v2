/* lib.jsx — shared hooks + atoms */
import { useEffect } from 'react';

/* IntersectionObserver-based reveal. Adds .in when element enters viewport. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* Pause background/gallery videos while they're offscreen, resume when visible.
   Cuts simultaneous video decoding on mobile (battery + data) without changing
   the experience — a clip plays the moment it scrolls into view. The hero video
   and the fullscreen lightbox are intentionally excluded. */
export function useVideoAutoPause() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const vids = Array.from(document.querySelectorAll('.feature-media video, .gal video'));
    if (!vids.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) { const p = v.play?.(); if (p?.catch) p.catch(() => {}); }
        else v.pause?.();
      });
    }, { threshold: 0.15 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  });
}

/* Wrapper that re-scans on mount (used once in App). */
export function Reveal({ as = 'div', delay, className = '', children, ...rest }) {
  const Tag = as;
  return (
    <Tag className={`reveal ${className}`} data-delay={delay} {...rest}>{children}</Tag>
  );
}

/* Minimal arrow glyph */
export function Arrow() {
  return (
    <svg className="arr" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M3 7.5h8M7.5 4l3.5 3.5L7.5 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* Section eyebrow */
export function Eyebrow({ children, className = '' }) {
  return <span className={`eyebrow ${className}`}>{children}</span>;
}
