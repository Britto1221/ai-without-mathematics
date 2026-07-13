import React from 'react';
import { useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';
import { Icon } from '../common/Icon.jsx';

const sections = [
  ['Overview', 'home'],
  ['Purchase Platforms', 'buy'],
  ['Blog Posts', 'file'],
  ['Testimonials', 'star'],
  ['Site Settings', 'settings'],
  ['Analytics', 'chart'],
  ['Subscribers', 'users'],
  ['Email Campaigns', 'mail']
];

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
          {sections.map(([section, icon]) => <button key={section} type="button" className={active === section ? 'is-active' : ''} onClick={() => { onChange(section); setOpen(false); }}><Icon name={icon} size={18} /><span>{section}</span></button>)}
          <button className="admin-signout" type="button" onClick={signOut}><Icon name="logout" size={18} /><span>Sign Out</span></button>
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
