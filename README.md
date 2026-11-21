# ARKLY

**Build. Save. Secure Your Future.**

Arkly is a savings app for Nigeria. It's built around the psychology of saving, so putting money aside feels rewarding instead of like a sacrifice or a chore. It's for students, salaried workers and business owners. It starts with saving and will add more banking features later.

> **Current phase:** Phase 1 is done: the clickable prototype works end to end, with practice money. Next: test it with real people, then Phase 2. There's no backend and no real money yet.
> **Last updated:** 21 November 2026 (Lesson 14)

**Try it:** https://awesomedann.github.io/arkly-prototype/ (works once GitHub Pages is switched on, see Lesson 14)

---

## How to run it

1. Open the `arkly-prototype` folder in VS Code.
2. Open `index.html` in Chrome.
3. To see it the way a phone user would, press **F12** (or right-click and choose **Inspect**), then click the phone-and-tablet icon at the top left of the panel.
4. If something doesn't work, press **Ctrl+Shift+J** to open the **Console**. Errors show in red. Copy them and paste them to Claude.
5. The app remembers where you got to, even after a reload. To start from scratch while testing, add `?test` to the end of the address and press **Start over (testing)** in the bottom corner, or type `startOver()` in the Console.

You don't need to install anything at this stage.

## Testing with real people

Phase 1 ends with 3 to 5 people trying the prototype: at least one student, one salaried worker and one business owner.

1. Open the link with `?test` on the end: https://awesomedann.github.io/arkly-prototype/?test
2. Press **Start over (testing)** before each new person, so they start from the Welcome screen.
3. Hand over the phone. Don't explain or help; ask them to say out loud what they're thinking.
4. **Time:** from their tap on "Start my first goal" to their goal being accepted on Screen 3. With `?test`, Arkly shows "Dream named in ...s" in the bottom left corner. Target: about **90 seconds**. You can also use your phone's stopwatch.
5. Write down where they hesitate, then ask the five questions:
   1. In your own words, what is Arkly for?
   2. Was there a moment you felt unsure what to do? Where?
   3. How did the weekly amount feel: easy, about right, or too much?
   4. In the real app, would you be comfortable giving Arkly your BVN or NIN? What would make you trust it more?
   5. Would you use Arkly to save for something real? Why, or why not?

## Project structure

```
arkly-prototype/
  index.html        The onboarding screens (one shows at a time)
  script.js         Switches screens, remembers answers (saver), checks the goal form, works out the weekly amount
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
| 1 | Welcome | First impression and one clear action | Done (Lessons 1 and 3). Button opens Screen 2 (Lesson 6) |
| 2 | Who are you? | Student, salaried worker or business owner | Done (Lessons 5 to 7). Continue opens Screen 3 |
| 3 | Name your dream | What they're saving for, and how much | Done (Lesson 7). Checks the name and a ₦1,000 minimum |
| 4 | "₦X a week" | Turn the dream into a small weekly amount | Done (Lessons 8 and 9): pick 3, 6 or 12 months, see the weekly amount and finish month |
| 5 | Auto-save preview | Show how saving can run automatically | Done (Lessons 9 and 10): on/off switch, weekly or monthly, day, live summary, pause note. Preview only |
| 6 | Verify your identity | BVN/NIN step (fake in the prototype) | Done as a demo (Lessons 10 and 11): checks the 11-digit format only, pretends to check for 2 seconds. Nothing sent or stored |
| 7 | First save | The first contribution (fake money) | Done (Lesson 11): ₦500, ₦1,000, weekly amount or other; progress bar; practice balance kept in kobo |
| 8 | Celebration | Reward the first step | Done (Lesson 12): personal message, pop-in badge and confetti (off for reduced motion), animated progress bar, link to the home dashboard |

**The onboarding flow is complete** (Lesson 12). It runs end to end with practice money. Since Lesson 13 it remembers your answers and screen after a reload (in the browser's localStorage, never ID numbers), and screens 2 to 7 have a Back button. Lesson 14 reviewed all the code, fixed the bugs it found, and added a test timer. The home dashboard still shows sample data, not the user's own goal.

## Roadmap

- [x] **Phase 1: Prototype.** Clickable onboarding screens in HTML, CSS and JavaScript, with fake data. **Done 21 November 2026 (Lesson 14).** Still to do before Phase 2: test with 3 to 5 people and note what to change.
- [ ] **Phase 2: Working app.** A React web app (installable PWA) for goals, contributions and history, with fake money.
- [ ] **Phase 3: Real backend.** Node.js and PostgreSQL, a ledger that stores amounts in kobo, and the partner and KYC test (sandbox) APIs. Plus a basic admin.
- [ ] **Phase 4: Pilot launch.** A small closed beta with real money and low limits.

**Gate before Phase 4:** no real money moves until a licensed partner is signed **and** a security review has passed.

## Tech stack

| Layer | Now | Later |
|-------|-----|-------|
| Screens | HTML, CSS, JavaScript | React (PWA), then React Native with Expo |
| Backend | none | Node.js and PostgreSQL |
| Code history | Git, backed up to GitHub | same |
| Hosting | GitHub Pages (free, for the prototype) | to be decided in Phase 2 |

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
| 21 Nov 2026 | Lesson 14: **Phase 1 done.** Code review: shared helpers replace repeated code, every form checked the same way, saved data that would break the app is now fixed on load, goals must be whole naira up to ₦100,000,000, ID numbers can have dashes, screens fit the visible phone height. Test timer with `?test`. Published with GitHub Pages; testing guide and questions added. |
| 21 Nov 2026 | Lesson 13: progress saved in localStorage and restored on reload, Back buttons on screens 2 to 7, Start over for testing. |
| 21 Nov 2026 | Lesson 12: Screen 8, the celebration. Onboarding flow complete. Voice review: buttons now say where they go, Screen 2 intro and Screen 4 heading reworded. |
| 21 Nov 2026 | Lesson 11: Screen 7, first save with practice money. Amount cards, live button text, progress bar, `saver.balanceKobo`. Screen 6 Continue now opens it. |
| 21 Nov 2026 | Lesson 10: Screen 6, demo BVN/NIN check (regular expression, `setTimeout`, demo banner, "why we ask"). Screen 5 Continue now opens it. |
| 21 Nov 2026 | Lesson 9: Screen 5, auto-save preview. Switch built from a checkbox, schedule shown with if/else, live summary saved in `saver`. Screen 4 Continue now opens it. |
| 21 Nov 2026 | Lesson 8: Screen 4, ₦X a week. `calculateWeekly()`, `formatNaira()`, `finishMonth()`; the weekly amount updates as soon as a timeframe is picked. |
| 21 Nov 2026 | Lesson 7: Screen 3, Name your dream (labelled inputs, idea chips, kind error messages). Answers saved in the `saver` object; Screen 4's heading shows the goal. |
| 21 Nov 2026 | Lesson 6: first JavaScript. `script.js` shows one screen at a time; "Start my first goal" opens Screen 2; Continue stays off until a card is picked. |
| 21 Nov 2026 | Lesson 5: Screen 2, Who are you?, added below Welcome in `index.html` (three choice cards with real radio buttons). |
| 21 Nov 2026 | Lesson 4: Git set up. Added `.gitignore`, first commit made and pushed to a private GitHub repository. |
| 21 Nov 2026 | Lesson 3: Welcome screen redesigned in the style of the design reference (dark screen, wallet illustration). |
| 21 Nov 2026 | Lesson 2 finished: colour names tidied, button hover and keyboard focus styles added, all contrast checks pass. |
| 21 Nov 2026 | Lesson 1 finished: welcome screen passes the style guide (button and small-note contrast fixed, colours all through variables). |
| 21 Nov 2026 | Home dashboard built from the design reference (`dashboard.html`, `dashboard.css`, `dashboard.js`). Arkly orange kept as the brand colour. |
| 18 Nov 2026 | Project started. Lesson 1: welcome screen (`index.html`, `style.css`). README and style guide created. |
