import React, { useState } from 'react';
import { CHARACTERS } from '../data/gameData';
import { PixelStarIcon, PixelSproutIcon } from './PixelIcons';
import './CharacterShowcase.css';

const POSES = [
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'walk', label: 'Walk' },
];

export default function CharacterShowcase() {
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const [pose, setPose] = useState('front');
  const [patCount, setPatCount] = useState(0);
  const [isPatting, setIsPatting] = useState(false);

  const selected = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  const handleSelectCharacter = (id) => {
    setSelectedId(id);
    setIsPatting(false);
  };

  const handlePatCompanion = () => {
    setPatCount((prev) => prev + 1);
    setIsPatting(true);
    window.setTimeout(() => setIsPatting(false), 450);
  };

  return (
    <section id="companions" className="section section-parchment">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelStarIcon size={15} />
            <span>Companion Select</span>
          </span>
          <h2 className="section-title">Meet the Five Companions</h2>
          <p className="section-lead">
            Choose a companion below and switch between Front, Side, and Walk poses to inspect
            their handcrafted pixel sprites. Tap the stage to cheer them on!
          </p>
        </div>

        <div className="char-screen wood-panel">
          <div className="char-roster" role="tablist" aria-label="Select a companion">
            {CHARACTERS.map((char) => {
              const isSelected = char.id === selected.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`char-slot ${isSelected ? 'is-selected' : ''}`}
                  style={{
                    '--char-accent': char.accent,
                    '--char-accent-dark': char.accentDark,
                    '--char-accent-soft': char.accentSoft,
                  }}
                  onClick={() => handleSelectCharacter(char.id)}
                >
                  <span className="char-slot-thumb">
                    <img
                      src={char.poses.front}
                      alt={`${char.name} portrait`}
                      className="pixel-art char-slot-img"
                    />
                  </span>
                  <span className="char-slot-name font-pixel">{char.name}</span>
                </button>
              );
            })}
          </div>

          <div
            className="char-stage-layout"
            style={{
              '--char-accent': selected.accent,
              '--char-accent-dark': selected.accentDark,
              '--char-accent-soft': selected.accentSoft,
            }}
          >
            <div className="char-preview-stage">
              <div className="char-stage-header">
                <span className="pixel-badge font-pixel">
                  Pose: {POSES.find((p) => p.id === pose)?.label}
                </span>
                <span className="char-pat-counter font-pixel" aria-live="polite">
                  Cheers: {patCount}
                </span>
              </div>

              <button
                type="button"
                className="char-sprite-pedestal"
                onClick={handlePatCompanion}
                aria-label={`Interact with ${selected.name} in ${pose} pose`}
              >
                <span className="char-meadow-ring" aria-hidden="true" />
                {isPatting && (
                  <span className="char-cheer-spark font-pixel" aria-hidden="true">
                    +1 Cheer!
                  </span>
                )}
                <img
                  key={`${selected.id}-${pose}`}
                  src={selected.poses[pose]}
                  alt={`${selected.name} companion in ${pose} pose`}
                  className={`char-main-sprite pixel-art pose-${pose} ${
                    isPatting ? 'is-patting' : ''
                  }`}
                />
                <span className="char-tap-hint font-pixel">Tap companion to cheer</span>
              </button>

              <div className="char-pose-controls" role="group" aria-label="Character pose selector">
                {POSES.map((p) => {
                  const active = pose === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`pixel-btn pose-btn ${
                        active ? 'pixel-btn-gold is-active' : 'pixel-btn-secondary'
                      }`}
                      aria-pressed={active}
                      onClick={() => setPose(p.id)}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="parchment-box char-bio-card">
              <div className="char-bio-top">
                <span className="char-color-chip" aria-hidden="true" />
                <div>
                  <h3 className="char-bio-name">{selected.name}</h3>
                  <p className="char-bio-title font-pixel">{selected.title}</p>
                </div>
              </div>

              <p className="char-bio-desc">{selected.personality}</p>

              <div className="char-meta-grid">
                <div className="char-meta-box">
                  <span className="char-meta-label font-pixel">Favorite Spot</span>
                  <span className="char-meta-value">{selected.favoriteSpot}</span>
                </div>
                <div className="char-meta-box">
                  <span className="char-meta-label font-pixel">Signature Charm</span>
                  <span className="char-meta-value">{selected.charm}</span>
                </div>
              </div>

              <div className="char-mini-strip" aria-label={`${selected.name} all poses preview`}>
                {POSES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`char-mini-pose ${pose === p.id ? 'is-active' : ''}`}
                    onClick={() => setPose(p.id)}
                    aria-label={`View ${selected.name} ${p.label} pose`}
                  >
                    <img
                      src={selected.poses[p.id]}
                      alt={`${selected.name} ${p.label} pose`}
                      className="pixel-art"
                    />
                    <span className="font-pixel">{p.label}</span>
                  </button>
                ))}
              </div>

              <p className="char-flavor-note">
                <PixelSproutIcon size={14} />{' '}
                <span>Promotional companion profile • All five friends join your adventure</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
