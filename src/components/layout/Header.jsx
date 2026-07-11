import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { BOOK } from '../../lib/constants.js';
import { trackEvent } from '../../lib/analytics.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';

const links = [
  ['Overview', 'overview'],
  ["What You'll Learn", 'learn'],
  ['Inside the Book', 'inside'],
  ['Visuals', 'visual-learning'],
  ['Reviews', 'reviews'],
  ['Blog', 'blog'],
  ['Buy the Book', 'buy']
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? Math.min(1, window.scrollY / available) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('nav-open');
    const close = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => {
      document.body.classList.remove('nav-open');
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const goTo = (id, label) => {
    setOpen(false);
    trackEvent('navigation_click', { label, destination: `#${id}` });
    const target = document.getElementById(id);
    if (!target) return;
    const distance = Math.abs(target.getBoundingClientRect().top);
    target.scrollIntoView({ behavior: distance < window.innerHeight * 1.5 ? 'smooth' : 'auto', block: 'start' });
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container nav" aria-label="Primary navigation">
        <button className="logo-button" type="button" onClick={() => goTo('overview', BOOK.title)}>
          <span>{BOOK.title}</span>
          <small>BRITTO</small>
        </button>
        <div className={`nav-panel ${open ? 'is-open' : ''}`} id="primary-menu">
          {links.map(([label, id]) => (
            <button key={id} type="button" className="nav-link" onClick={() => goTo(id, label)}>{label}</button>
          ))}
          <button type="button" className="button button-primary button-small" onClick={() => {
            trackEvent('buy_section_click', { source: 'header' });
            goTo('buy', 'Buy Now');
          }}>Buy Now</button>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            className="nav-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="primary-menu"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            ref={toggleRef}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
