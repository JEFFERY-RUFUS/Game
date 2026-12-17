import React, { useState } from 'react';
import { PixelSproutIcon, PixelWaterDropIcon, PixelStarIcon } from './PixelIcons';
import './SeedGarden.css';

const SEEDS = [
  { id: 'sun', label: 'Sun Sprout', color: '#eae178', leaf: '#a4c263', bloom: '#f2cf8c' },
  { id: 'moon', label: 'Moon Bloom', color: '#99c5de', leaf: '#78a158', bloom: '#bcafde' },
  { id: 'prism', label: 'Rainbow Shoot', color: '#d99a9a', leaf: '#c0d470', bloom: '#eae178' },
];

const STAGE_LABELS = [
  'Empty Soil — Click to Plant Seed',
  'Seed Planted — Tap to Water',
  'Tiny Sprout — Tap to Nurture',
  'Full Magic Bloom!',
];

export default function SeedGarden() {
  const [selectedSeedId, setSelectedSeedId] = useState('sun');
  const [stage, setStage] = useState(0);
  const [harvested, setHarvested] = useState(0);

  const seed = SEEDS.find((s) => s.id === selectedSeedId) || SEEDS[0];

  const handlePlotClick = () => {
    if (stage < 3) {
      setStage((prev) => prev + 1);
    } else {
      setHarvested((prev) => prev + 1);
      setStage(0);
    }
  };

  return (
    <section className="section section-meadow seed-garden-section" aria-label="Interactive Seed Planting Preview">
      <div className="container">
        <div className="wood-panel seed-garden-card">
          <div className="parchment-box seed-garden-inner">
            <div className="seed-garden-info">
              <span className="pixel-badge pixel-badge-free font-pixel">
                <PixelSproutIcon size={14} />
                <span>Interactive Meadow Plot</span>
              </span>
              <h2 className="seed-garden-title">Plant &amp; Nurture a Tiny Sprout</h2>
              <p className="seed-garden-desc">
                Pick a seed packet, plant it in the soil box, and tap to water it through every
                pixel growth stage while Pink cheers you on.
              </p>

              <div className="seed-picker" role="group" aria-label="Choose seed variety">
                {SEEDS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`pixel-btn seed-choice-btn ${
                      selectedSeedId === s.id ? 'pixel-btn-gold' : 'pixel-btn-secondary'
                    }`}
                    aria-pressed={selectedSeedId === s.id}
                    onClick={() => setSelectedSeedId(s.id)}
                  >
                    <span
                      className="seed-dot"
                      style={{ backgroundColor: s.color }}
                      aria-hidden="true"
                    />
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="seed-stats font-pixel">
                <span>Blooms Grown: {harvested}</span>
                <span>Stage: {stage} / 3</span>
              </div>
            </div>

            <div className="seed-plot-stage">
              <button
                type="button"
                className="seed-plot-btn"
                onClick={handlePlotClick}
                aria-label={`${seed.label}: ${STAGE_LABELS[stage]}`}
              >
                <div className="seed-sky-badge font-pixel">{seed.label}</div>

                <div className="seed-visual-box">
                  <svg
                    width="136"
                    height="120"
                    viewBox="0 0 34 30"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                    className="seed-svg"
                  >
                    {/* Soil mound */}
                    <rect x="4" y="23" width="26" height="5" fill="#8c7369" />
                    <rect x="6" y="21" width="22" height="3" fill="#645552" />
                    <rect x="8" y="24" width="3" height="1" fill="#aa7959" />
                    <rect x="20" y="25" width="4" height="1" fill="#aa7959" />

                    {stage === 1 && (
                      <>
                        <rect x="15" y="19" width="4" height="3" fill={seed.color} />
                        <rect x="16" y="18" width="2" height="1" fill="#fffbe8" />
                      </>
                    )}

                    {stage === 2 && (
                      <>
                        <rect x="16" y="13" width="2" height="9" fill="#67835c" />
                        <rect x="12" y="12" width="4" height="3" fill={seed.leaf} />
                        <rect x="18" y="13" width="4" height="3" fill="#78a158" />
                      </>
                    )}

                    {stage === 3 && (
                      <>
                        <rect x="16" y="8" width="2" height="14" fill="#67835c" />
                        <rect x="10" y="12" width="6" height="3" fill={seed.leaf} />
                        <rect x="18" y="11" width="6" height="3" fill="#78a158" />
                        <rect x="13" y="4" width="8" height="6" fill={seed.color} />
                        <rect x="15" y="2" width="4" height="2" fill={seed.bloom} />
                        <rect x="15" y="6" width="4" height="2" fill="#fffbe8" />
                        <rect x="7" y="4" width="2" height="2" fill="#eae178" />
                        <rect x="25" y="5" width="2" height="2" fill="#eae178" />
                      </>
                    )}
                  </svg>

                  <img
                    src={stage === 3 ? '/assets/characters/pink-walk.png' : '/assets/characters/pink-side.png'}
                    alt="Pink tending the sprout"
                    className="seed-helper pixel-art"
                  />
                </div>

                <span className="pixel-btn pixel-btn-primary seed-action-pill">
                  {stage === 0 && <PixelSproutIcon size={16} />}
                  {(stage === 1 || stage === 2) && <PixelWaterDropIcon size={16} />}
                  {stage === 3 && <PixelStarIcon size={16} />}
                  <span>
                    {stage === 0 && 'Plant Seed'}
                    {stage === 1 && 'Water Soil'}
                    {stage === 2 && 'Nurture Sprout'}
                    {stage === 3 && 'Collect & Replant'}
                  </span>
                </span>
              </button>
              <p className="seed-stage-caption font-pixel" aria-live="polite">
                {STAGE_LABELS[stage]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
