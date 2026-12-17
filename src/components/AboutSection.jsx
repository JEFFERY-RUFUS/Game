import React from 'react';
import { GAME_INFO } from '../data/gameData';
import { PixelSproutIcon, PixelWaterDropIcon, PixelStarIcon, PixelLanternIcon } from './PixelIcons';
import './AboutSection.css';

const ABOUT_PILLARS = [
  {
    title: 'Explore Magical Landscapes',
    text: 'Follow winding dirt trails from sun-dappled meadows and spinning valley windmills to quiet lakeshores beneath crescent moons.',
    icon: <PixelLanternIcon size={20} />,
  },
  {
    title: 'Discover Hidden Wonders',
    text: 'Uncover glowing forest mushrooms, rustic stone bridges, and tranquil wooden clearings tucked beside mossy woodland roots.',
    icon: <PixelStarIcon size={20} />,
  },
  {
    title: 'Nurture Seedlings',
    text: 'Water tender shoots, tend sunny soil patches, and watch tiny sprouts unfurl with gentle pixel-art magic.',
    icon: <PixelWaterDropIcon size={20} />,
  },
  {
    title: 'Befriend Colorful Companions',
    text: 'Share every step with Pink, Light Blue, Black, Yellow, and Rainbow—a cheerful crew always ready to brighten the path ahead.',
    icon: <PixelSproutIcon size={20} />,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section section-meadow">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelSproutIcon size={15} />
            <span>The Storybook World</span>
          </span>
          <h2 className="section-title">Bring Life Back to Quiet Meadows</h2>
          <p className="section-lead">{GAME_INFO.description}</p>
        </div>

        <div className="about-grid">
          <div className="about-artwork-col">
            <div className="wood-panel about-frame">
              <img
                src="/assets/promo/frame-2.png"
                alt="Pink, Light Blue, Black, Yellow, and Rainbow gathered around a giant sunlit sprout beside a stream"
                className="about-img"
                loading="lazy"
              />
              <div className="about-caption font-pixel">
                Sunrise over the Great Sprout Hill — {GAME_INFO.developer}
              </div>
            </div>

            <div className="about-fact-strip wood-panel">
              <div className="parchment-box about-fact-inner">
                <div className="about-fact">
                  <span className="about-fact-key font-pixel">Developer</span>
                  <span className="about-fact-val">{GAME_INFO.developer}</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-key font-pixel">Genre</span>
                  <span className="about-fact-val">{GAME_INFO.genre}</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-key font-pixel">Mode</span>
                  <span className="about-fact-val">{GAME_INFO.mode}</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-key font-pixel">Price</span>
                  <span className="about-fact-val about-fact-free font-pixel">
                    {GAME_INFO.price}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-story-col">
            <div className="wood-panel">
              <div className="parchment-box about-editorial">
                <h3 className="about-subhead">A Cozy Pixel-Art Adventure</h3>
                <p>
                  Long ago, every hillside in the Lands shimmered with lanterns and budding leaves.
                  Now, sleepy clearings wait for patient paws and warm sunlight to awaken them once
                  more—one tiny sprout at a time.
                </p>
                <p>
                  Designed as an unrushed single-player journey, <strong>Sprouts and Lands</strong>{' '}
                  invites you to restore life to peaceful meadows by tending seedlings, sharing
                  lantern light, and wandering alongside five unforgettable friends.
                </p>

                <div className="about-pillars">
                  {ABOUT_PILLARS.map((pillar) => (
                    <div key={pillar.title} className="about-pillar-item">
                      <div className="about-pillar-icon" aria-hidden="true">
                        {pillar.icon}
                      </div>
                      <div>
                        <h4 className="about-pillar-title">{pillar.title}</h4>
                        <p className="about-pillar-text">{pillar.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
