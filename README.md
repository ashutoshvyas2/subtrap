# 💳 SubTrap ("Free-Trial Amnesia Shield")

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![Manifest V3](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![React 18](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-purple.svg)](https://vitejs.dev/)
[![Zero Login](https://img.shields.io/badge/Auth-Zero%20Friction-success.svg)](#)

> **The Meme Problem**: Signing up for a "7-Day Free Trial" to edit one PDF ➡️ Forgetting to cancel and discovering 6 months later you've been paying ₹1,644/month for an app you deleted.  
> **The SubTrap Solution**: Paste the free-trial confirmation (or highlight it on the page) ➡️ Auto-generate a **1-click Google Calendar cancellation event** + the **direct link to the hidden "Cancel Subscription" page**.

---

## 🎭 The 3 Key Memes for Pitch Slides

| Meme | Situation | SubTrap Takeaway |
|---|---|---|
| **Shut Up and Take My Money (Unwillingly)** | Giving your credit card just to sign 1 lease PDF or crop 1 image. | You wanted to borrow a wrench, not marry the hardware store. |
| **Woman Yelling at Cat** | Screaming at SaaS billing for not warning you vs Smudge the cat pointing to the spam folder. | SaaS relies on the $37B "breakage economy". Never trust the vendor to remind you. |
| **Leonardo DiCaprio Toasting (The Great Gatsby)** | Raising a champagne glass at 11:58 PM on Day 6 after cancelling without paying a single dime. | The pure ecstasy of a \$0.00 bill. Automated by SubTrap every single time. |

---

## ⚡ Features

### 1. 🛡️ Heuristic Free-Trial Amnesia Parser
- Paste any confirmation email, receipt, or checkout text (or click the quick presets).
- Auto-extracts:
  - **Service Name** (e.g. Adobe Acrobat, Canva, Amazon Prime, Grammarly, Spotify).
  - **Trial Duration & Renewal Date** (e.g. "7 days free", "valid until Oct 23").
  - **Future Recurring Price** (e.g. "₹1,644/month", "₹299/month").
  - **Kill Switch Date**: Calculated automatically with your choice of buffer (24h before, 48h before, or morning of renewal).

### 2. 📅 1-Click Google Calendar Kill Switch & .ICS Export
- **Zero-Auth, 1-Click URL**: Uses standard Google Calendar URL templates so there is **zero login friction or OAuth token permissions** required.
- Pre-populated event title: `🚨 CANCEL [Service] Free Trial (SubTrap Alert: renews at ₹X/mo)`.
- Pre-set with dual alerts (2 hours before + 15 minutes before deadline).
- Event details contain the direct hidden cancellation URL and step-by-step bypass instructions.
- Also provides a downloadable `.ics` iCalendar file for Apple Calendar, Outlook, iPhone, and Android.

### 3. ⚔️ The Guillotine Directory (50+ Direct Cancel Routes)
- Curated database of direct URLs straight to the cancellation page for Adobe, Amazon Prime, Canva, Chegg, Disney+, Netflix, Spotify, Grammarly, Tinder, NordVPN, and more.
- Dark pattern warnings (e.g., *"Adobe early termination fee warning"*, *"Amazon 3-screen cancellation gauntlet"*).
- Step-by-step instructions to bypass retention traps and discount bribes.

### 4. ⏳ Active Trials Vault & Ticking Countdown Timers
- Live countdown (Days : Hours : Mins : Secs) for every active trial.
- Dynamic urgency levels:
  - 🟢 **Safe** (> 48 hours remaining)
  - 🟡 **Warning** (< 48 hours remaining)
  - 🔴 **Emergency Pulse** (< 24 hours remaining — CANCEL TODAY!)
- **"Mark Canceled & Save $$"**: Confetti celebration + cumulative savings tracker tallying avoided yearly zombie charges!

### 5. 📈 Comprehensive Savings & Risk Dashboard
- **Monthly Run-Rate Saved**: Live calculation of recurring monthly expenses permanently averted.
- **Annual Wealth Retained**: Projected 12-month wealth retained in Indian Rupees.
- **Active Trial Risk Capital**: Real-time total exposure of all active trials currently counting down.
- **Wall of Slain Subscriptions (History)**: Complete log of canceled trials with timestamps, categorized breakdown, and 1-click restore (undo) capability.
- **Real-World Indian Milestones**: Tangible comparisons (e.g. "₹12,000 saved = 1 year of broadband or round-trip flight!").
- **Shareable Report**: 1-click summary copy to clipboard.

---

## 🚀 Quick Start & Installation

### Option A: Run as Standalone Web App (Dev Server)

```bash
# 1. Clone repository
git clone https://github.com/subtrap/subtrap.git
cd subtrap

# 2. Install dependencies
npm install

# 3. Start Vite dev server
npm run dev
```

Open your browser to `http://localhost:5173`.

---

### Option B: Load as Unpacked Chrome Extension (Manifest V3)

```bash
# 1. Build extension bundle
npm run build
```

1. Open Google Chrome and navigate to `chrome://extensions`.
2. Toggle on **"Developer mode"** in the top-right corner.
3. Click **"Load unpacked"**.
4. Select the `dist/` directory inside `subtrap`.
5. Pin **SubTrap** to your toolbar!
6. Highlight any trial text on any webpage ➡️ Right click ➡️ **"🛡️ Shield Free Trial with SubTrap"** to parse instantly!

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Tailwind CSS, Lucide React, Canvas Confetti.
- **Build Tool**: Vite 6 (multi-target web and extension bundling).
- **Extension Engine**: Chrome Extension Manifest V3 (`chrome.storage.local`, `chrome.contextMenus`, `chrome.alarms`, `chrome.action`).
- **Calendar Engine**: Google Calendar Action Template + RFC 5545 iCalendar (`.ics`).

---

## 🔒 Privacy & Security

- **100% Client-Side**: All data is stored strictly in your browser (`chrome.storage.local` / `localStorage`).
- **Zero Third-Party Trackers**: No analytics, no ads, no telemetry.
- **Zero Credentials Stored**: Calendar events are constructed via direct template URLs; no Google tokens or passwords are ever accessed.

---

## 📜 License

MIT License © 2026 SubTrap Contributors.
