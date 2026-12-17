import React from 'react';
import { FEATURES } from '../data/gameData';
import { PixelSproutIcon } from './PixelIcons';
import './FeaturesSection.css';

export default function FeaturesSection() {
  return (
    <section id="features" className="section section-forest">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelSproutIcon size={15} />
            <span>Core Experience</span>
          </span>
          <h2 className="section-title">Designed for Cozy Wonder</h2>
          <p className="section-lead">
            Every hill, seedling, and companion in Sprouts and Lands is crafted to make your
            single-player adventure warm, peaceful, and memorable.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feat, idx) => (
            <article key={feat.id} className="feature-card wood-panel">
              <div className="feature-media-wrap">
                <img
                  src={feat.image}
                  alt={feat.alt}
                  className="feature-img"
                  loading="lazy"
                />
                <span className="feature-badge font-pixel">
                  0{idx + 1} • {feat.badge}
                </span>
              </div>
              <div className="parchment-box feature-body">
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-subtitle font-pixel">{feat.subtitle}</p>
                <p className="feature-desc">{feat.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
