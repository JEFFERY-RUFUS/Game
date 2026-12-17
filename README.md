# Sprouts and Lands — Official Promotional Website

Promotional website and interactive showcase for **Sprouts and Lands**, a cozy pixel-art adventure game developed by **Mosslight Studio**.

- **Game:** Sprouts and Lands
- **Developer:** Mosslight Studio
- **Genre:** Cozy Pixel-Art Adventure
- **Release Date:** 24 February 2027 at 3:30 PM IST
- **Platforms:** Steam & Epic Games Store
- **Price:** FREE
- **Game Mode:** Single Player
- **Live Hosted Website:** Pending deployment (will be updated upon Vercel/Netlify publish)
- **Team:** Team Sprouts and Lands (Competition Submission)

## Tech Stack

- **React 18** + **Vite 5**
- **JavaScript (ES Modules)**
- **CSS3** with custom pixel-art wooden & parchment design tokens
- **Local Fonts** via `@font-face` (`Minecraft.ttf`, `DMSerifText-Regular.ttf`, `DMSerifText-Italic.ttf`)
- **Browser `localStorage`** for simulated client-side pre-booking persistence

## Features

- **Responsive Navigation:** Sticky header with official logo, active section highlighting, smooth scrolling, Sunlit Day / Starlight Dusk ambient toggle, and mobile hamburger drawer.
- **Immersive Hero Section:** Official promo artwork (`Frame 1.png`), logo, tagline (*"Tiny Sprouts. Endless Adventures."*), release badges, subtle floating particles, and animated companion lineup.
- **About the Game:** Storybook overview of the meadow world, story, and core pillars.
- **Interactive Companion Showcase:** Video-game style selection screen featuring **Pink**, **Light Blue**, **Black**, **Yellow**, and **Rainbow**, with **Front**, **Side**, and **Walk** pose switching and interactive cheer animations.
- **Game Features Grid:** Highlights *Whimsical Pixel World*, *Charming Companion Cast*, *Grow & Nurture*, and *Relaxed Exploration*.
- **Explore the Lands:** Interactive switcher showcasing all four official environment illustrations.
- **Gameplay Gallery & Lightbox:** Four official vertical gameplay screenshots with click-to-expand lightbox, Previous/Next controls, counter, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and mobile support.
- **Interactive Seed-Growing Mini-Garden:** Plant and nurture pixel-art sprouts through four growth stages.
- **Simulated Pre-booking & Retrieval:** Client-side validation, collision-checked `SL-XXXXXXXX-XXXX` IDs generated with `crypto.randomUUID()`, `localStorage` persistence, copyable confirmation card, and case-insensitive booking lookup.
- **Live IST Release Countdown:** Real-time countdown targeting `2027-02-24T15:30:00+05:30` across all visitor timezones.

## Architecture (100% Static Frontend)

This project is a purely static frontend application with **no backend server, database, authentication service, email service, or payment gateway**.

### How the `localStorage` Pre-booking System Works

- All pre-bookings are saved under the `localStorage` key `sprouts_and_lands_bookings_v1` as a JSON array.
- Form submissions validate non-empty names, valid email format, and an explicit platform selection (`Steam` or `Epic Games Store`).
- Each valid booking generates a unique ID formatted as `SL-XXXXXXXX-XXXX` via `crypto.randomUUID()` (with `crypto.getRandomValues()` fallback) and checks existing records to prevent collisions.
- New bookings append cleanly while preserving all prior bookings across page reloads and browser restarts.
- Safe JSON parsing and `localStorage` write verification ensure confirmations are only shown if persistence succeeds.
- The **Find My Booking** lookup normalizes trimmed, uppercase/lowercase reference IDs against saved records on the same browser and device.

## Local Installation & Running

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

You can preview the production bundle locally with:

```bash
npm run preview
```

## Asset Credits

All official logos, color palette, typography (`Minecraft.ttf`, `DMSerifText-Regular.ttf`, `DMSerifText-Italic.ttf`), promotional artwork, character sprite sheets, environment illustrations, gameplay screenshots, and UI reference art are credited to **Mosslight Studio** and the competition-provided **Sprouts and Lands** official asset pack.
