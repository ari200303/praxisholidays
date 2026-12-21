"use client";

import { useState } from "react";

const navigation = [
  ["About Us", "#about"],
  ["Destinations", "#destinations"],
  ["Tours", "#tours"],
  ["Experiences", "#experiences"],
];

export default function SiteHeader({ isHome = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a
          className="brand brand-inverse"
          href={isHome ? "#top" : "/"}
          aria-label="Praxis Holidays home"
        >
          <span className="brand-mark">P</span>
          <span className="brand-name">
            <strong>PRAXIS</strong>
            <small>HOLIDAYS</small>
          </span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={menuOpen ? "main-nav nav-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {navigation.map(([label, anchor]) => (
            <a
              key={label}
              href={isHome ? anchor : `/${anchor}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
