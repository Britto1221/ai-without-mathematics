import React from 'react';
import { useEffect, useState } from 'react';
import { Header } from '../components/layout/Header.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { Hero } from '../components/landing/Hero.jsx';
import { ProblemSolution } from '../components/landing/ProblemSolution.jsx';
import { LearningOutcomes } from '../components/landing/LearningOutcomes.jsx';
import { Audience } from '../components/landing/Audience.jsx';
import { BookContents } from '../components/landing/BookContents.jsx';
import { VisualLearning } from '../components/landing/VisualLearning.jsx';
import { PurchasePlatforms } from '../components/landing/PurchasePlatforms.jsx';
import { SampleChapter } from '../components/landing/SampleChapter.jsx';
import { AuthorSection } from '../components/landing/AuthorSection.jsx';
import { Credibility } from '../components/landing/Credibility.jsx';
import { FAQ } from '../components/landing/FAQ.jsx';
import { Newsletter } from '../components/landing/Newsletter.jsx';
import { FinalCTA } from '../components/landing/FinalCTA.jsx';
import { Testimonials } from '../components/landing/Testimonials.jsx';
import { BlogSection } from '../components/landing/BlogSection.jsx';
import { DEFAULT_SETTINGS } from '../lib/constants.js';
import { supabase } from '../lib/supabase.js';
import { trackEvent } from '../lib/analytics.js';
import { applyPageMetadata, HOME_METADATA } from '../lib/seo.js';

export function HomePage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    applyPageMetadata(HOME_METADATA);
    trackEvent('page_view');
    async function loadSettings() {
      if (!supabase) return;
      const { data } = await supabase.from('site_settings').select('key,value,is_public').eq('is_public', true);
      if (!data) return;
      const next = { ...DEFAULT_SETTINGS };
      data.forEach((row) => { next[row.key] = row.value; });
      setSettings(next);
    }
    loadSettings();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = [...document.querySelectorAll('.section:not(.hero)')];
    sections.forEach((section) => section.classList.add('reveal-ready'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Newsletter settings={settings} />
        <AuthorSection settings={settings} />
        <ProblemSolution />
        <LearningOutcomes />
        <BookContents />
        <VisualLearning />
        <BlogSection />
        <PurchasePlatforms />
        <SampleChapter settings={settings} />
        <Audience />
        <Credibility />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer settings={settings} />
    </>
  );
}
