import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, GAME_INFO } from '../data/gameData';
import { PixelSproutIcon, PixelLanternIcon } from './PixelIcons';
import './Navbar.css';

export default function Navbar({ activeSection, isTwilight, onToggleTwilight }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label={`${GAME_INFO.title} Home`}
        >
          <img
            src="/assets/logo/game-logo.png"
            alt="Sprouts and Lands Official Logo"
            className="navbar-logo"
            width="44"
            height="40"
          />
          <span className="navbar-title font-pixel">{GAME_INFO.title}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isPrebook = item.id === 'prebook';
            const isActive = activeSection === item.id;
            if (isPrebook) {
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-prebook-cta pixel-btn pixel-btn-primary ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  <PixelSproutIcon size={15} />
                  <span>{item.label}</span>
                </a>
              );
            }
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link font-pixel ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="ambient-toggle"
            onClick={onToggleTwilight}
            aria-pressed={isTwilight}
            title={isTwilight ? 'Switch to Sunlit Meadow mode' : 'Switch to Starlight Dusk mode'}
          >
            <PixelLanternIcon size={16} />
            <span className="ambient-toggle-text font-pixel">
              {isTwilight ? 'Dusk' : 'Day'}
            </span>
          </button>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className={`hamburger-lines ${menuOpen ? 'open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isPrebook = item.id === 'prebook';
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`mobile-nav-link font-pixel ${isActive ? 'is-active' : ''} ${
                  isPrebook ? 'mobile-nav-prebook' : ''
                } ${item.id === 'find-booking' ? 'mobile-nav-find' : ''}`}
              >
                {isPrebook && <PixelSproutIcon size={16} />}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
