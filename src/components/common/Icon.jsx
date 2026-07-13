import React from 'react';

const paths = {
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5Z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5Z" /></>,
  buy: <><path d="M6 8h12l-1 13H7Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  file: <><path d="M6 2h8l4 4v16H6Z" /><path d="M14 2v5h5M9 12h6M9 16h6" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M16 7a3 3 0 0 1 0 6M17 15c2.5.3 4 2 4 5" /></>,
  logout: <><path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10" /></>,
  linkedin: <><rect x="4" y="9" width="3" height="11" /><circle cx="5.5" cy="5.5" r="1.5" /><path d="M11 20V9h3v2c1-2 6-3 6 3v6h-3v-5c0-3-3-3-3 0v5Z" /></>,
  github: <><path d="M15 22v-4c.1-1-.4-2-1-2.5 3.2-.4 6.5-1.6 6.5-7A5.5 5.5 0 0 0 19 4.7 5 5 0 0 0 18.8 1S17.6.6 15 2.5a13 13 0 0 0-6 0C6.4.6 5.2 1 5.2 1A5 5 0 0 0 5 4.7a5.5 5.5 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.5 7-.5.5-.9 1.2-1 2v4" /><path d="M9 19c-3 .9-3-1.5-4-2" /></>,
  youtube: <><path d="M21 8s-.2-2-2-2.5C17.5 5 12 5 12 5s-5.5 0-7 .5C3.2 6 3 8 3 8a28 28 0 0 0 0 8s.2 2 2 2.5c1.5.5 7 .5 7 .5s5.5 0 7-.5c1.8-.5 2-2.5 2-2.5a28 28 0 0 0 0-8Z" /><path d="m10 9 5 3-5 3Z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  medium: <><path d="M3 6h5l4 9 4-9h5M5 18V7M19 18V7M9 18H3M21 18h-6" /></>,
  reddit: <><circle cx="12" cy="13" r="7" /><circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" /><path d="M9 16c2 1.3 4 1.3 6 0M12 6l1-4 4 1" /></>
};

export function Icon({ name, size = 20 }) {
  return <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.home}</svg>;
}
