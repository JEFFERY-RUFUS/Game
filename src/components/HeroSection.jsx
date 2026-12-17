import React, { useEffect, useState } from 'react';
import { GAME_INFO } from '../data/gameData';
import { PixelSproutIcon, PixelStarIcon } from './PixelIcons';
import './HeroSection.css';

const PARTICLES = [
  { id: 1, left: '10%', bottom: '18%', delay: '0s', duration: '7s', kind: 'leaf' },
  { id: 2, left: '24%', bottom: '12%', delay: '1.6s', duration: '8.5s', kind: 'spark' },
  { id: 3, left: '46%', bottom: '14%', delay: '0.8s', duration: '7.8s', kind: 'leaf' },
  { id: 4, left: '68%', bottom: '16%', delay: '2.2s', duration: '9s', kind: 'spark' },
  { id: 5, left: '84%', bottom: '20%', delay: '1.1s', duration: '6.8s', kind: 'leaf' },
  { id: 6, left: '92%', bottom: '10%', delay: '3.1s', duration: '8.2s', kind: 'spark' },
];

export default function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollOffset(y * 0.14);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div
        className="hero-backdrop"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
        aria-hidden="true"
      >
        <img
          src="/assets/promo/frame-1.png"
          alt=""
          className="hero-artwork"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`hero-particle hero-particle-${p.kind}`}
            style={{
              left: p.left,
              bottom: p.bottom,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        <div className="hero-story-card wood-panel">
          <div className="parchment-box hero-card-inner">
            <div className="hero-top-row">
              <img
                src="/assets/logo/game-logo.png"
                alt="Sprouts and Lands Official Game Logo"
                className="hero-logo"
                width="170"
                height="153"
              />
              <div className="hero-badges">
                <span className="pixel-badge pixel-badge-free">
                  <PixelStarIcon size={13} />
                  <span>{GAME_INFO.price}</span>
                </span>
                <span className="pixel-badge">{GAME_INFO.genre}</span>
                <span className="pixel-badge">{GAME_INFO.mode}</span>
              </div>
            </div>

            <h1 className="hero-title">{GAME_INFO.title}</h1>
            <p className="hero-tagline font-pixel">{GAME_INFO.tagline}</p>

            <p className="hero-intro">
              Join five colorful companions — Pink, Light Blue, Black, Yellow, and Rainbow — on a
              peaceful single-player journey across sunlit meadows, glowing groves, and living
              seedlings crafted by <strong>{GAME_INFO.developer}</strong>.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="pixel-btn pixel-btn-primary hero-cta-primary"
                onClick={() => scrollToSection('prebook')}
              >
                <PixelSproutIcon size={18} />
                <span>Pre-book for Free</span>
              </button>
              <button
                type="button"
                className="pixel-btn pixel-btn-secondary hero-cta-secondary"
                onClick={() => scrollToSection('environments')}
              >
                <span>Explore the World</span>
              </button>
            </div>

            <div className="hero-release-strip" aria-label="Official release details">
              <div className="hero-release-item">
                <span className="hero-release-label font-pixel">Release</span>
                <span className="hero-release-val">
                  {GAME_INFO.releaseDateLabel} • {GAME_INFO.releaseTimeLabel}
                </span>
              </div>
              <div className="hero-release-item">
                <span className="hero-release-label font-pixel">Platforms</span>
                <span className="hero-platforms">
                  <span className="pixel-badge pixel-badge-platform">Steam</span>
                  <span className="pixel-badge pixel-badge-platform">Epic Games Store</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <aside className="hero-companion-parade" aria-label="Featured Sprouts and Lands companions">
          <div className="hero-parade-card">
            <img
              src="/assets/characters/pink-front.png"
              alt="Pink companion"
              className="hero-sprite pixel-art"
            />
            <img
              src="/assets/characters/light-blue-walk.png"
              alt="Light Blue companion"
              className="hero-sprite pixel-art hero-sprite-delay-1"
            />
            <img
              src="/assets/characters/rainbow-front.png"
              alt="Rainbow companion"
              className="hero-sprite pixel-art hero-sprite-delay-2"
            />
            <img
              src="/assets/characters/yellow-walk.png"
              alt="Yellow companion"
              className="hero-sprite pixel-art hero-sprite-delay-3"
            />
            <img
              src="/assets/characters/black-front.png"
              alt="Black companion"
              className="hero-sprite pixel-art hero-sprite-delay-4"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
