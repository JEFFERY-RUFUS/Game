import React, { useState, useEffect } from 'react';
import { GAME_INFO } from '../data/gameData';
import { PixelStarIcon, PixelSproutIcon } from './PixelIcons';
import './ReleaseSection.css';

const TARGET_TIMESTAMP = new Date(GAME_INFO.releaseIso).getTime();

function computeRemaining() {
  const diff = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isLaunched: diff === 0 };
}

function padTwo(val) {
  return String(Math.max(0, val)).padStart(2, '0');
}

export default function ReleaseSection() {
  const [remaining, setRemaining] = useState(computeRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToPrebook = () => {
    const el = document.getElementById('prebook');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="release" className="section section-twilight">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelStarIcon size={15} />
            <span>Launch Countdown</span>
          </span>
          <h2 className="section-title">Coming 24 February 2027</h2>
          <p className="section-lead">
            Mark your meadow calendar for <strong>{GAME_INFO.releaseDateLabel}</strong> at{' '}
            <strong>{GAME_INFO.releaseTimeLabel}</strong> — launching FREE for all players.
          </p>
        </div>

        <div className="release-banner wood-panel">
          <div className="parchment-box release-banner-inner">
            <div className="countdown-grid" role="timer" aria-label="Countdown to game release">
              <div className="countdown-unit">
                <span className="countdown-value font-pixel">{remaining.days}</span>
                <span className="countdown-label font-pixel">Days</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-value font-pixel">{padTwo(remaining.hours)}</span>
                <span className="countdown-label font-pixel">Hours</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-value font-pixel">{padTwo(remaining.minutes)}</span>
                <span className="countdown-label font-pixel">Minutes</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-value font-pixel">{padTwo(remaining.seconds)}</span>
                <span className="countdown-label font-pixel">Seconds</span>
              </div>
            </div>

            {remaining.isLaunched && (
              <p className="countdown-launched font-pixel">
                Sprouts and Lands is out now!
              </p>
            )}

            <div className="release-facts-grid">
              <div className="release-fact-card">
                <span className="release-fact-k font-pixel">Release Date</span>
                <span className="release-fact-v">{GAME_INFO.releaseDateLabel}</span>
              </div>
              <div className="release-fact-card">
                <span className="release-fact-k font-pixel">Release Time</span>
                <span className="release-fact-v">{GAME_INFO.releaseTimeLabel}</span>
              </div>
              <div className="release-fact-card">
                <span className="release-fact-k font-pixel">Platforms</span>
                <span className="release-fact-v">Steam &amp; Epic Games Store</span>
              </div>
              <div className="release-fact-card">
                <span className="release-fact-k font-pixel">Price &amp; Mode</span>
                <span className="release-fact-v">
                  {GAME_INFO.price} • {GAME_INFO.mode}
                </span>
              </div>
            </div>

            <div className="release-cta-wrap">
              <button
                type="button"
                className="pixel-btn pixel-btn-primary release-cta-btn"
                onClick={scrollToPrebook}
              >
                <PixelSproutIcon size={18} />
                <span>Pre-book for Free</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
