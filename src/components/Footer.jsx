import React from 'react';
import { GAME_INFO, NAV_ITEMS } from '../data/gameData';
import './Footer.css';

const SOCIAL_PLACEHOLDERS = [
  { label: 'Discord Community (Placeholder)', tag: 'Coming Soon' },
  { label: 'Mosslight Devlog (Placeholder)', tag: 'Coming Soon' },
  { label: 'Press & Media Kit (Placeholder)', tag: 'Coming Soon' },
];

export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-row">
            <img
              src="/assets/logo/game-logo.png"
              alt="Sprouts and Lands Official Logo"
              className="footer-logo"
              width="72"
              height="65"
              loading="lazy"
            />
            <div>
              <h2 className="footer-game-title font-pixel">{GAME_INFO.title}</h2>
              <p className="footer-studio">Developed by {GAME_INFO.developer}</p>
            </div>
          </div>
          <p className="footer-tagline font-pixel">{GAME_INFO.tagline}</p>
          <p className="footer-meta">
            {GAME_INFO.releaseDateLabel} • {GAME_INFO.releaseTimeLabel} • {GAME_INFO.price} •{' '}
            {GAME_INFO.mode}
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading font-pixel">Explore</h3>
          <ul className="footer-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="footer-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading font-pixel">Platforms &amp; Channels</h3>
          <div className="footer-platforms">
            <span className="pixel-badge pixel-badge-platform">Steam</span>
            <span className="pixel-badge pixel-badge-platform">Epic Games Store</span>
            <span className="pixel-badge pixel-badge-free">{GAME_INFO.price}</span>
          </div>
          <p className="footer-store-note">
            Official store pages will be linked upon launch.
          </p>
          <div className="footer-socials" aria-label="Social media placeholders">
            {SOCIAL_PLACEHOLDERS.map((s) => (
              <span key={s.label} className="footer-social-pill">
                <span>{s.label}</span>
                <span className="footer-social-tag font-pixel">{s.tag}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copy">Copyright © 2027 Mosslight Studio</p>
          <p className="footer-arch-note">
            Static frontend promotional showcase • Pre-bookings saved locally in browser storage
          </p>
        </div>
      </div>
    </footer>
  );
}
