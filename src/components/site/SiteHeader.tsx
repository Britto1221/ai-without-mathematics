import Link from 'next/link';
import { ThemeToggle } from '@/components/common/ThemeToggle.jsx';

const navItems = [
  ['About', '/about-author'],
  ["What You'll Learn", '/#learn-title'],
  ["Who It's For", '/#audience-title'],
  ['Read a Sample', '/sample'],
  ['FAQ', '/faq']
];

const mobileItems = [
  ['Home', '/', '01'],
  ['Learn', '/#learn-title', '02'],
  ['Audience', '/#audience-title', '03'],
  ['Sample', '/sample', '04'],
  ['FAQ', '/faq', '05']
];

export function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <nav className="container nav" aria-label="Primary navigation">
          <Link className="logo-button" href="/">
            <span>AI Without Mathematics</span>
            <small>BRITTO</small>
          </Link>
          <div className="nav-panel" id="primary-menu">
            {navItems.map(([label, href]) => (
              <Link key={href} className="nav-link" href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <Link className="button button-primary button-small" href="/book#buy">
              Get the Book
            </Link>
            <ThemeToggle />
          </div>
        </nav>
        <span className="scroll-progress" aria-hidden="true" />
      </header>
      <nav className="mobile-dock" aria-label="Mobile navigation">
        {mobileItems.map(([label, href, index]) => (
          <Link className={href === '/' ? 'is-active' : ''} href={href} key={href}>
            <span aria-hidden="true">{index}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
