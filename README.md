# ARKLY

**Build. Save. Secure Your Future.**

Arkly is a savings app for Nigeria. It's built around the psychology of saving, so putting money aside feels rewarding instead of like a sacrifice or a chore. It's for students, salaried workers and business owners. It starts with saving and will add more banking features later.

> **Current phase:** Phase 1, the clickable prototype. There's no backend and no real money yet.
> **Last updated:** 21 November 2026 (Lesson 4)

---

## How to run it

1. Open the `arkly-prototype` folder in VS Code.
2. Open `index.html` in Chrome.
3. To see it the way a phone user would, press **F12** (or right-click and choose **Inspect**), then click the phone-and-tablet icon at the top left of the panel.

You don't need to install anything at this stage.

## Project structure

```
arkly-prototype/
  index.html        The screens (content and structure)
  style.css         How everything looks (colours, sizes, spacing)
  dashboard.html    Home dashboard screen (fake data)
  dashboard.css     Styles for the dashboard
  dashboard.js      Greeting by time of day, hide/show balance
  images/           Design reference (reference.jpg) and illustrations (welcome-wallet.svg)
  README.md         This file: what Arkly is and where we are
  .gitignore        Files Git should leave out (Windows junk, secrets later)
  STYLE_GUIDE.md    Brand, design and code rules
```

## The onboarding flow (Phase 1)

The onboarding is goal-first. Users name their dream before anything else, and should see it on screen within about 90 seconds.

| # | Screen | Purpose | Status |
|---|--------|---------|--------|
| 1 | Welcome | First impression and one clear action | Done (Lesson 1). Button not linked yet |
| 2 | Who are you? | Student, salaried worker or business owner | Not started |
| 3 | Name your dream | What they're saving for | Not started |
| 4 | "₦X a week" | Turn the dream into a small weekly amount | Not started |
| 5 | Auto-save preview | Show how saving can run automatically | Not started |
| 6 | Verify your identity | BVN/NIN step (fake in the prototype) | Not started |
| 7 | First save | The first contribution (fake money) | Not started |
| 8 | Celebration | Reward the first step | Not started |

## Roadmap

- [ ] **Phase 1: Prototype.** Clickable onboarding screens in HTML, CSS and JavaScript, with fake data.
- [ ] **Phase 2: Working app.** A React web app (installable PWA) for goals, contributions and history, with fake money.
- [ ] **Phase 3: Real backend.** Node.js and PostgreSQL, a ledger that stores amounts in kobo, and the partner and KYC test (sandbox) APIs. Plus a basic admin.
- [ ] **Phase 4: Pilot launch.** A small closed beta with real money and low limits.

**Gate before Phase 4:** no real money moves until a licensed partner is signed **and** a security review has passed.

## Tech stack

| Layer | Now | Later |
|-------|-----|-------|
| Screens | HTML, CSS, JavaScript | React (PWA), then React Native with Expo |
| Backend | none | Node.js and PostgreSQL |
| Code history | Git, backed up to a private GitHub repository | same |

## Saving your work (Git)

At the end of every lesson, save a new version and back it up. In VS Code's terminal:

```
git add .
git commit -m "Short summary of the lesson"
git push
```

Or use the Source Control panel (**Ctrl+Shift+G**): type the message, click **Commit**, then **Sync Changes**. Claude gives you the exact message at the end of each lesson. Message rules are in `STYLE_GUIDE.md`, section 10.

## How we work

- Claude writes complete files and saves them to this folder. Danny reviews them in the browser and learns how each part works, one small step at a time.
- Small steps. Each lesson adds one real piece of Arkly.
- Rules for colours, fonts and code style are in `STYLE_GUIDE.md`.

## Background reading

- Research and build brief (licensing, compliance, market, partners, plan): https://claude.ai/artifact/GkYYKC5ghd2JukCQen52xt

## Changelog

| Date | Change |
|------|--------|
| 21 Nov 2026 | Lesson 4: Git set up. Added `.gitignore`, first commit made and pushed to a private GitHub repository. |
| 21 Nov 2026 | Lesson 3: Welcome screen redesigned in the style of the design reference (dark screen, wallet illustration). |
| 21 Nov 2026 | Lesson 2 finished: colour names tidied, button hover and keyboard focus styles added, all contrast checks pass. |
| 21 Nov 2026 | Lesson 1 finished: welcome screen passes the style guide (button and small-note contrast fixed, colours all through variables). |
| 21 Nov 2026 | Home dashboard built from the design reference (`dashboard.html`, `dashboard.css`, `dashboard.js`). Arkly orange kept as the brand colour. |
| 18 Nov 2026 | Project started. Lesson 1: welcome screen (`index.html`, `style.css`). README and style guide created. |
