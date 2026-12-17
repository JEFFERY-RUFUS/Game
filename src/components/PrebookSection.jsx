import React, { useState } from 'react';
import { GAME_INFO } from '../data/gameData';
import { validateBookingForm, createAndSaveBooking } from '../utils/bookingStorage';
import { PixelSproutIcon, PixelCheckIcon, PixelStarIcon } from './PixelIcons';
import './PrebookSection.css';

export default function PrebookSection({ onBookingCreated, onJumpToFind }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('');
  const [errors, setErrors] = useState({});
  const [storageError, setStorageError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStorageError('');

    const validation = validateBookingForm({ fullName, email, platform });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const result = createAndSaveBooking(validation.cleaned);
    if (!result.ok) {
      setStorageError(result.error || 'Could not save booking.');
      return;
    }

    setConfirmedBooking(result.booking);
    setCopied(false);
    setFullName('');
    setEmail('');
    setPlatform('');
    if (typeof onBookingCreated === 'function') {
      onBookingCreated(result.booking);
    }
  };

  const handleCopyId = async () => {
    if (!confirmedBooking) return;
    const text = confirmedBooking.bookingId;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setErrors({});
    setStorageError('');
    setCopied(false);
  };

  return (
    <section id="prebook" className="section section-forest">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelSproutIcon size={15} />
            <span>Free Pre-booking</span>
          </span>
          <h2 className="section-title">Reserve Your Meadow Spot</h2>
          <p className="section-lead">
            <strong>{GAME_INFO.title}</strong> is completely <strong>{GAME_INFO.price}</strong> on
            Steam and Epic Games Store. This is a simulated pre-booking experience saved directly in
            your browser—no account, email delivery, or payment required.
          </p>
        </div>

        <div className="prebook-layout">
          <aside className="prebook-aside wood-panel">
            <div className="parchment-box prebook-aside-inner">
              <div className="prebook-aside-art">
                <img
                  src="/assets/characters/yellow-front.png"
                  alt="Yellow companion cheering for your pre-booking"
                  className="pixel-art prebook-mascot"
                />
                <img
                  src="/assets/characters/light-blue-front.png"
                  alt="Light Blue companion ready to explore"
                  className="pixel-art prebook-mascot"
                />
              </div>
              <h3 className="prebook-aside-title">Launch Details</h3>
              <ul className="prebook-aside-list">
                <li>
                  <strong>Price:</strong> FREE ({GAME_INFO.mode})
                </li>
                <li>
                  <strong>Release Date:</strong> {GAME_INFO.releaseDateLabel}
                </li>
                <li>
                  <strong>Release Time:</strong> {GAME_INFO.releaseTimeLabel}
                </li>
                <li>
                  <strong>Platforms:</strong> Steam &amp; Epic Games Store
                </li>
              </ul>
              <p className="prebook-sim-note">
                Simulated reservation: your booking reference ID (<code>SL-XXXXXXXX-XXXX</code>) is
                stored locally in <code>localStorage</code> so you can look it up anytime on this
                browser.
              </p>
            </div>
          </aside>

          <div className="prebook-main wood-panel">
            {confirmedBooking ? (
              <div className="parchment-box prebook-confirmation" role="status" aria-live="polite">
                <div className="confirm-badge-row">
                  <span className="pixel-badge pixel-badge-free font-pixel">
                    <PixelCheckIcon size={14} />
                    <span>Pre-booking Confirmed</span>
                  </span>
                  <span className="pixel-badge font-pixel">FREE</span>
                </div>

                <h3 className="confirm-heading">You&apos;re officially on the list!</h3>
                <p className="confirm-subtext">
                  Keep your unique booking reference ID safe. You can look it up anytime in the Find
                  My Booking section below.
                </p>

                <div className="confirm-id-banner">
                  <span className="confirm-id-label font-pixel">Booking Reference ID</span>
                  <code className="confirm-id-value font-pixel" data-testid="confirmed-booking-id">
                    {confirmedBooking.bookingId}
                  </code>
                </div>

                <dl className="confirm-details-grid">
                  <div className="confirm-detail-item">
                    <dt className="font-pixel">Full Name</dt>
                    <dd>{confirmedBooking.fullName}</dd>
                  </div>
                  <div className="confirm-detail-item">
                    <dt className="font-pixel">Email</dt>
                    <dd>{confirmedBooking.email}</dd>
                  </div>
                  <div className="confirm-detail-item">
                    <dt className="font-pixel">Selected Platform</dt>
                    <dd>{confirmedBooking.platform}</dd>
                  </div>
                  <div className="confirm-detail-item">
                    <dt className="font-pixel">Release Date</dt>
                    <dd>
                      {GAME_INFO.releaseDateLabel} • {GAME_INFO.releaseTimeLabel}
                    </dd>
                  </div>
                </dl>

                <div className="confirm-actions">
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-gold"
                    onClick={handleCopyId}
                  >
                    <PixelStarIcon size={15} />
                    <span>{copied ? 'Copied Booking ID!' : 'Copy Booking ID'}</span>
                  </button>
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-primary"
                    onClick={() => onJumpToFind(confirmedBooking.bookingId)}
                  >
                    <span>Find Booking</span>
                  </button>
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-secondary"
                    onClick={handleReset}
                  >
                    <span>Book Another</span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="parchment-box prebook-form" onSubmit={handleSubmit} noValidate>
                <div className="form-header-row">
                  <h3 className="form-title">Free Simulated Pre-booking</h3>
                  <span className="pixel-badge pixel-badge-free font-pixel">$0 • FREE</span>
                </div>

                {storageError && (
                  <div className="form-alert form-alert-error" role="alert">
                    {storageError}
                  </div>
                )}

                <div className="form-field">
                  <label htmlFor="prebook-fullname" className="form-label font-pixel">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="prebook-fullname"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Lily Meadow"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                    className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                  />
                  {errors.fullName && (
                    <p id="error-fullname" className="field-error" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="prebook-email" className="form-label font-pixel">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="prebook-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="e.g. explorer@mosslight.example"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                  />
                  {errors.email && (
                    <p id="error-email" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <fieldset
                  className="form-fieldset"
                  aria-describedby={errors.platform ? 'error-platform' : undefined}
                >
                  <legend className="form-label font-pixel">
                    Preferred Platform <span aria-hidden="true">*</span>
                  </legend>
                  <div className="platform-options">
                    {GAME_INFO.platforms.map((plat) => {
                      const isChecked = platform === plat;
                      return (
                        <label
                          key={plat}
                          className={`platform-choice ${isChecked ? 'is-selected' : ''} ${
                            errors.platform ? 'has-error' : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="platform"
                            value={plat}
                            checked={isChecked}
                            onChange={(e) => {
                              setPlatform(e.target.value);
                              if (errors.platform) {
                                setErrors((prev) => ({ ...prev, platform: '' }));
                              }
                            }}
                          />
                          <span className="platform-choice-name font-pixel">{plat}</span>
                          <span className="platform-choice-tag font-pixel">FREE</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.platform && (
                    <p id="error-platform" className="field-error" role="alert">
                      {errors.platform}
                    </p>
                  )}
                </fieldset>

                <button type="submit" className="pixel-btn pixel-btn-primary form-submit-btn">
                  <PixelSproutIcon size={18} />
                  <span>Complete Free Pre-booking</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
