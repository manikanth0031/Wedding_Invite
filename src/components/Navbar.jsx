import { useState } from 'react';

const links = [
  ['Our Story', '#story'],
  ['The Couple', '#couple'],
  ['Celebrations', '#events'],
  ['RSVP', '#rsvp'],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="nav-brand" href="#home" aria-label="Shivaji, home">
        <img src={`${import.meta.env.BASE_URL}images/wedding-photos/Shivaji.png`} alt="Shivaji" />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
