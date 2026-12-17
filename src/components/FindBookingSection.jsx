import React, { useState, useEffect } from 'react';
import { findBookingById, formatBookingDate } from '../utils/bookingStorage';
import { PixelLanternIcon, PixelCheckIcon } from './PixelIcons';
import './FindBookingSection.css';

export default function FindBookingSection({ prefillBookingId }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefillBookingId) {
      setQuery(prefillBookingId);
      const lookup = findBookingById(prefillBookingId);
      if (lookup.ok) {
        setResult(lookup.booking);
        setErrorMsg('');
      }
    }
  }, [prefillBookingId]);

  const handleSearch = (e) => {
    e.preventDefault();
    const lookup = findBookingById(query);
    if (lookup.ok) {
      setResult(lookup.booking);
      setErrorMsg('');
    } else {
      setResult(null);
      setErrorMsg(lookup.error);
    }
  };

  return (
    <section id="find-booking" className="section section-parchment">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelLanternIcon size={15} />
            <span>Booking Lookup</span>
          </span>
          <h2 className="section-title">Find My Booking</h2>
          <p className="section-lead">
            Already pre-booked Sprouts and Lands? Enter your booking reference ID below to view
            your saved reservation details.
          </p>
        </div>

        <div className="find-booking-wrap wood-panel">
          <div className="parchment-box find-booking-inner">
            <form className="find-booking-form" onSubmit={handleSearch} noValidate>
              <label htmlFor="find-booking-input" className="form-label font-pixel">
                Booking Reference ID
              </label>
              <div className="find-input-row">
                <input
                  id="find-booking-input"
                  type="text"
                  placeholder="Enter ID (e.g. SL-1A2B3C4D-5E6F)"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className={`form-input find-input ${errorMsg ? 'has-error' : ''}`}
                />
                <button type="submit" className="pixel-btn pixel-btn-primary find-submit-btn">
                  Find Booking
                </button>
              </div>
            </form>

            <p className="find-local-notice" role="note">
              Your booking is saved locally in this browser. Please use the same browser and device
              to retrieve your booking.
            </p>

            {errorMsg && (
              <div className="find-error-box" role="alert">
                {errorMsg}
              </div>
            )}

            {result && (
              <div className="find-result-card" role="status" aria-live="polite">
                <div className="find-result-head">
                  <span className="pixel-badge pixel-badge-free font-pixel">
                    <PixelCheckIcon size={14} />
                    <span>Booking Found</span>
                  </span>
                  <code className="find-result-id font-pixel">{result.bookingId}</code>
                </div>

                <dl className="find-result-grid">
                  <div className="find-result-item">
                    <dt className="font-pixel">Booking ID</dt>
                    <dd>{result.bookingId}</dd>
                  </div>
                  <div className="find-result-item">
                    <dt className="font-pixel">Full Name</dt>
                    <dd>{result.fullName}</dd>
                  </div>
                  <div className="find-result-item">
                    <dt className="font-pixel">Email Address</dt>
                    <dd>{result.email}</dd>
                  </div>
                  <div className="find-result-item">
                    <dt className="font-pixel">Platform</dt>
                    <dd>{result.platform}</dd>
                  </div>
                  <div className="find-result-item find-result-date">
                    <dt className="font-pixel">Booking Date</dt>
                    <dd>{formatBookingDate(result.createdAt)}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
