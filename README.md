# SubTrap

[![React 18](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://reactjs.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8.svg)](https://tailwindcss.com/)
[![100% Client-Side](https://img.shields.io/badge/Privacy-100%25_Client--Side-10b981.svg)](#privacy)

Client-side React web app that parses pasted free-trial confirmation text into a 1-click Google Calendar cancellation alert (or `.ics` download), tracks active trials with live countdown timers, and links straight to cancellation pages.

**Live Demo:** https://ashutoshvyas2.github.io/subtrap/

---

## Features

### 1. Shield — Heuristic Free-Trial Parser
- Paste any free-trial confirmation email, receipt, or checkout snippet, use the **Paste from Clipboard** button, or click one of the quick demo presets.
- Automatically parses the service name, trial duration / end date, and future recurring price.
- Calculates a kill-switch alert date with your chosen lead-time buffer: **48h before**, **24h before (recommended)**, or **6h before** renewal.
- Lets you jump straight to generating a calendar event or saving the trial into the Vault.

### 2. Google Calendar Kill Switch & `.ics` Export
- Builds a zero-auth Google Calendar template URL (`https://calendar.google.com/calendar/render?...`) with no OAuth or account login required.
- Generates a downloadable RFC 5545 `.ics` file for Apple Calendar, Outlook, and mobile calendar apps, including two `VALARM` display alerts (**2 hours** and **15 minutes** before the kill-switch time).
- Includes the renewal amount, direct cancellation URL, dark-pattern notes, and step-by-step cancellation checklist in the event details.

### 3. Vault — Active Trials Countdown Tracker
- Displays saved active trials with live ticking countdown timers (`DDd HHh MMm SSs`).
- Flags urgency levels automatically:
  - **Safe** (> 48 hours remaining)
  - **Warning** (≤ 48 hours remaining)
  - **Emergency** (≤ 24 hours remaining)
  - **Expired / Charged** (past end date)
- Marking a trial as canceled triggers a confetti celebration, moves it to canceled history, and adds its annualized value to your saved total.

### 4. Guillotine — Direct Cancellation Directory
- Searchable, category-filterable directory of **25** curated cancellation routes (including Adobe Acrobat/Creative Cloud, Amazon Prime India, Canva Pro, Grammarly Premium, Netflix India, Spotify Premium India, Apple Services, YouTube Premium / Google One, and more).
- Shows dark-pattern warnings, step-by-step instructions, direct cancellation links, and a button to load any service straight into the Shield parser.

### 5. Savings — Dashboard & Canceled History
- Calculates **monthly saved**, **annual wealth retained**, and **active trial exposure** in INR.
- Breaks down saved amounts by category and maps totals to real-world INR milestone benchmarks.
- Lists canceled trials with timestamps, **Restore** (undo back to Vault), individual delete, clear-all, and a **Copy Report** button for clipboard sharing.

---

## Tech Stack

- **UI:** React 18, Tailwind CSS 3, Lucide React, Canvas Confetti
- **Build & Deploy:** Vite 6, GitHub Actions & GitHub Pages
- **Persistence:** Browser `localStorage` (`subtrap_active_trials`, `subtrap_canceled_history`, `subtrap_total_saved_amount`)
- **Calendar Output:** Google Calendar template URL & `.ics` file download (`VALARM` reminders)

---

## Local Development

```bash
git clone https://github.com/ashutoshvyas2/subtrap.git
cd subtrap
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Privacy

- **100% client-side:** All tracked trials, history, and savings totals stay in your browser's `localStorage`.
- **No backend or accounts:** No sign-in, no OAuth tokens, and no third-party analytics or trackers.
