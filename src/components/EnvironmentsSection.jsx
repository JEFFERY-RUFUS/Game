import React, { useState } from 'react';
import { ENVIRONMENTS } from '../data/gameData';
import { PixelLanternIcon } from './PixelIcons';
import './EnvironmentsSection.css';

export default function EnvironmentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ENVIRONMENTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + ENVIRONMENTS.length) % ENVIRONMENTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ENVIRONMENTS.length);
  };

  return (
    <section id="environments" className="section section-meadow">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelLanternIcon size={15} />
            <span>Explore the Lands</span>
          </span>
          <h2 className="section-title">Explore the Lands</h2>
          <p className="section-lead">
            Step through four atmospheric pixel-art landscapes—from sunlit lantern oaks to moonlit
            mushroom terraces and peaceful lakeside piers.
          </p>
        </div>

        <div className="env-showcase wood-panel">
          <div className="env-stage">
            <img
              key={current.id}
              src={current.image}
              alt={current.alt}
              className="env-stage-img"
              loading="lazy"
            />
            <div className="env-stage-overlay">
              <span className="pixel-badge font-pixel env-tag">{current.tag}</span>
              <div className="env-arrows">
                <button
                  type="button"
                  className="pixel-btn pixel-btn-secondary env-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous environment"
                >
                  &lt;
                </button>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-secondary env-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next environment"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>

          <div className="parchment-box env-details">
            <div className="env-details-text">
              <span className="env-counter font-pixel">
                Region {activeIndex + 1} of {ENVIRONMENTS.length} • {current.subtitle}
              </span>
              <h3 className="env-name">{current.name}</h3>
              <p className="env-desc">{current.description}</p>
            </div>
          </div>

          <div className="env-thumbs" role="tablist" aria-label="Environment regions">
            {ENVIRONMENTS.map((env, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={env.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`env-thumb-btn ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img
                    src={env.image}
                    alt={`${env.name} thumbnail`}
                    className="env-thumb-img"
                    loading="lazy"
                  />
                  <span className="env-thumb-label font-pixel">{env.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
