export const BOOKING_STORAGE_KEY = 'sprouts_and_lands_bookings_v1';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBookingForm({ fullName, email, platform }) {
  const errors = {};
  const trimmedName = typeof fullName === 'string' ? fullName.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name (cannot be empty or spaces only).';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, sprout@mosslight.dev).';
  }

  if (platform !== 'Steam' && platform !== 'Epic Games Store') {
    errors.platform = 'Please select your preferred platform: Steam or Epic Games Store.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      fullName: trimmedName,
      email: trimmedEmail,
      platform,
    },
  };
}

export function readBookings() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ok: false, bookings: [], error: 'Browser localStorage is unavailable.' };
    }
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) {
      return { ok: true, bookings: [] };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { ok: true, bookings: [] };
    }
    const validRecords = parsed.filter(
      (item) => item && typeof item === 'object' && typeof item.bookingId === 'string'
    );
    return { ok: true, bookings: validRecords };
  } catch (err) {
    return {
      ok: false,
      bookings: [],
      error: 'Unable to read saved bookings from browser storage.',
    };
  }
}

function generateCandidateId() {
  let hex = '';
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    hex = crypto.randomUUID().replace(/-/g, '').toUpperCase();
  } else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  } else {
    const t = Date.now().toString(16).toUpperCase().padStart(12, '0');
    const r = Math.floor(Math.random() * 0xffffffff)
      .toString(16)
      .toUpperCase()
      .padStart(8, '0');
    hex = (t + r).slice(0, 12);
  }
  return `SL-${hex.slice(0, 8)}-${hex.slice(8, 12)}`;
}

export function generateUniqueBookingId(existingBookings) {
  const existingIds = new Set(
    (existingBookings || []).map((b) => String(b.bookingId || '').toUpperCase())
  );
  for (let attempt = 0; attempt < 25; attempt += 1) {
    const candidate = generateCandidateId();
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  const fallback = Date.now().toString(36).toUpperCase().padStart(8, '0').slice(-8);
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `SL-${fallback}-${suffix}`;
}

export function createAndSaveBooking({ fullName, email, platform }) {
  const readResult = readBookings();
  if (!readResult.ok) {
    return {
      ok: false,
      error:
        readResult.error ||
        'Could not access browser storage. Your pre-booking was not saved.',
    };
  }

  const existing = readResult.bookings;
  const bookingId = generateUniqueBookingId(existing);
  const newRecord = {
    bookingId,
    fullName,
    email,
    platform,
    createdAt: new Date().toISOString(),
  };

  const updated = [...existing, newRecord];

  try {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(updated));
    const verifyRaw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    const verifyParsed = verifyRaw ? JSON.parse(verifyRaw) : null;
    if (!Array.isArray(verifyParsed) || !verifyParsed.some((r) => r.bookingId === bookingId)) {
      return {
        ok: false,
        error: 'Storage verification failed. Your pre-booking could not be confirmed.',
      };
    }
    return { ok: true, booking: newRecord, totalCount: updated.length };
  } catch (err) {
    return {
      ok: false,
      error:
        'Saving to browser localStorage failed (storage may be disabled or full). Please enable storage and try again.',
    };
  }
}

export function findBookingById(rawInput) {
  const normalized = typeof rawInput === 'string' ? rawInput.trim().toUpperCase() : '';
  if (!normalized) {
    return {
      ok: false,
      reason: 'empty',
      error: 'Please enter your booking reference ID (for example, SL-1A2B3C4D-5E6F).',
    };
  }

  const readResult = readBookings();
  if (!readResult.ok) {
    return {
      ok: false,
      reason: 'storage_error',
      error: readResult.error || 'Unable to access browser localStorage.',
    };
  }

  const match = readResult.bookings.find(
    (b) => String(b.bookingId || '').trim().toUpperCase() === normalized
  );

  if (!match) {
    return {
      ok: false,
      reason: 'not_found',
      error: `No booking found with reference ID "${normalized}" in this browser.`,
    };
  }

  return { ok: true, booking: match };
}

export function formatBookingDate(isoString) {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoString;
  }
}
