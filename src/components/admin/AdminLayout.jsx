import React from 'react';
import { useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';

const sections = ['Overview', 'Purchase Platforms', 'Blog Posts', 'Testimonials', 'Site Settings', 'Analytics', 'Subscribers', 'Email Campaigns'];

export function AdminLayout({ active, onChange, children }) {
  const [open, setOpen] = useState(false);
  async function signOut() {
    await supabase?.auth.signOut({ scope: 'local' });
  }
  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${open ? 'is-open' : ''}`} id="admin-sidebar">
        <div className="admin-brand"><span>Publisher Console</span><strong>AI Without Mathematics</strong></div>
        <nav aria-label="Admin sections">
          {sections.map((section) => <button key={section} type="button" className={active === section ? 'is-active' : ''} onClick={() => { onChange(section); setOpen(false); }}>{section}</button>)}
          <button className="admin-signout" type="button" onClick={signOut}>Sign Out</button>
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-title"><p className="section-kicker">Admin</p><h1>{active}</h1></div>
          <div className="admin-topbar-actions">
            <ThemeToggle />
            <button type="button" className="button button-secondary admin-menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="admin-sidebar">Menu</button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
