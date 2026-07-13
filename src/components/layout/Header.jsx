import React from 'react';
import { useEffect, useState } from 'react';
import { BOOK } from '../../lib/constants.js';
import { trackEvent } from '../../lib/analytics.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';
import { Icon } from '../common/Icon.jsx';

const links = [
  ['About', 'about'],
  ["What You'll Learn", 'topics'],
  ["Who It's For", 'audience'],
  ['Read a Sample', 'sample'],
  ['FAQ', 'faq']
];

const mobileLinks = [
  ['Home', 'overview', 'home'],
  ['Buy', 'buy', 'buy'],
  ['Reviews', 'reviews', 'star'],
  ['Learn', 'topics', 'book'],
  ['Subscribe', 'newsletter', 'mail']
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? Math.min(1, window.scrollY / available) : 0);
      const marker = window.innerHeight * .42;
      const current = mobileLinks
        .map(([, id]) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top }))
        .filter((item) => typeof item.top === 'number' && item.top <= marker)
        .sort((a, b) => b.top - a.top)[0]?.id || 'overview';
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const trackNavigation = (id, label) => {
    setActiveSection(id);
    trackEvent('navigation_click', { label, destination: `#${id}` });
  };

  return (
    <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container nav" aria-label="Primary navigation">
        <a className="logo-button" href="#overview" onClick={() => trackNavigation('overview', BOOK.title)}>
          <span>{BOOK.title}</span>
          <small>BRITTO</small>
        </a>
        <div className="nav-panel" id="primary-menu">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="nav-link" onClick={() => trackNavigation(id, label)}>{label}</a>
          ))}
          <a href="#buy" className="button button-primary button-small" onClick={() => {
            trackEvent('buy_section_click', { source: 'header' });
            trackNavigation('buy', 'Get the Book');
          }}>Get the Book</a>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
        </div>
      </nav>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
    <nav className="mobile-dock" aria-label="Mobile navigation">
      {mobileLinks.map(([label, id, icon]) => <a className={activeSection === id ? 'is-active' : ''} href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={() => trackNavigation(id, label)} key={id}><Icon name={icon} size={20} /><span>{label}</span></a>)}
    </nav>
    </>
  );
}
