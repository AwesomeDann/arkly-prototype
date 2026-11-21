# Arkly Style Guide

These are the rules for how Arkly looks, sounds and is coded. Every screen follows them, so the app feels like one product. When something new gets decided during a lesson, it gets added here.

> **Last updated:** 21 November 2026 (Lesson 4)

---

## 1. Brand basics

| Item | Rule |
|------|------|
| Name in the logo | **ARKLY**, all capitals |
| Name in sentences | **Arkly** (for example, "Welcome to Arkly") |
| Tagline | **Build. Save. Secure Your Future.** |
| Brand colour | Arkly orange `#EC5E27` |

## 2. Voice and tone

Arkly sounds like an encouraging friend who's good with money, not like a bank.

- **Warm and hopeful.** For example: "You're one step closer to your laptop."
- **Plain English.** Write "save automatically", not "configure a recurring debit mandate".
- **Never shaming.** Withdrawing for an emergency isn't failing. Say "Life happens. Your goal is still here.", never "You broke your savings plan."
- **Short.** One idea per sentence. Buttons are a few words that say what happens next ("Start my first goal").
- **Celebrate small wins.** Saving ₦500 counts.

## 3. Money formatting

- Always use the naira sign, with no space: **₦5,000**, not "N5000" or "NGN 5000".
- Use commas for thousands: **₦1,250,000**.
- Only show kobo when it matters: **₦5,000**, not "₦5,000.00".
- In code (from Phase 3), store amounts as whole **kobo** (₦50 is `5000`) and never as decimals.

## 4. Colours

Colours are saved as CSS variables in `style.css` under `:root`. Always use the variable, never the raw colour code.

| Variable | Value | Used for |
|----------|-------|----------|
| `--arkly-orange` | `#EC5E27` | Logo, primary buttons, key highlights |
| `--ink` | `#1F1F1F` | Main text |
| `--soft-background` | `#FFF4EE` | Page background |
| `--arkly-orange-dark` | `#C9481A` | Button backgrounds, progress bars, the centre Save button (white text passes at 4.75) |
| `--arkly-orange-deeper` | `#A93C15` | Primary button on mouse hover (white text passes at 6.28) |
| `--arkly-ember` | `#5A1F08` | Dark hero cards such as Total savings |
| `--surface` | `#FFFFFF` | Cards and the bottom bar |
| `--tile` | `#FBE9DF` | Icon tiles, progress track, banners |
| `--line` | `#F3E1D6` | Dividers inside lists |
| `--muted` | `#666666` | Secondary text on the dashboard (passes at 5.31) |
| `--text-soft` | `#555555` | Intro and body text that should look softer (passes at 6.90) |
| `--text-note` | `#666666` | Small notes under buttons (passes at 5.31) |
| `--white` | `#FFFFFF` | Text on orange buttons, headlines on dark screens |
| `--arkly-peach` | `#FFB48F` | Highlight words on dark screens (7.45 on ember) |
| `--text-on-dark` | `#F5C6AE` | Softer text and notes on dark screens (8.30 on ember) |

`--text-note` and `--muted` share the same grey. Welcome and onboarding screens use `--text-note`; the dashboard keeps `--muted`. The old `#777777` grey is retired because it failed contrast.

**Orange and text:** bright `--arkly-orange` is only for big things (the logo, large highlights). Never put white text on it, and never use either orange for small text: even the dark orange scores only 4.39 as text on the page background.

## 5. Typography

- **Font:** `system-ui, sans-serif`. This uses the phone's own font, so it's fast and loads nothing extra.

| Style | Size | Weight | Used for |
|-------|------|--------|----------|
| Logo | 40px | 800 | ARKLY on the welcome screen |
| Tagline / subheading | 18px | 600 | Short lines under a heading |
| Body | 16px | 400, line height 1.5 | Normal text |
| Button | 17px | 700 | Primary buttons |
| Small note | 13px | 400 | Hints under buttons |

## 6. Spacing and layout

- **Mobile-first.** Design for a phone, then make sure it still looks fine on a laptop.
- **Screen width:** content sits in a `.screen` container with a `max-width` of `420px`, centred with `margin: 0 auto`.
- **Screen padding:** `80px` top and bottom, `24px` left and right.
- **Full-height dark screens** (`.welcome`, the Welcome screen): ember background, at least the full phone height (`min-height: 100vh`), laid out as a column (flexbox). Padding `24px` at the top and sides, `40px` at the bottom, so the button sits near the bottom of the phone. Text is left-aligned, like `images/reference.jpg`.
- **Spacing steps:** use `8px`, `16px`, `24px`, `40px` or `80px`. Don't use random values like `13px` or `27px`.
- **Every page** has the viewport meta tag, so phones display it at phone size.

## 7. Components

### Primary button (`.btn-primary`)
- Full width (`width: 100%`), `16px` padding, `12px` rounded corners
- Dark orange background (`--arkly-orange-dark`), white bold text, no border
- **Hover** (mouse only, inside `@media (hover: hover)`): background turns `--arkly-orange-deeper`
- **Keyboard focus** (`:focus-visible`): a `3px` solid `--ink` outline, `3px` away from the button (`outline-offset`). Never remove the focus outline without replacing it.
- **One primary button per screen.** It's the main thing we want the user to do.

### Light button (`.btn-light`)
- The primary button for **dark screens** only. Same size, padding and font as `.btn-primary`
- `--soft-background` background, `--arkly-ember` text (11.89), `16px` rounded corners
- Hover (mouse only): background turns `--white`
- Keyboard focus: a `3px` `--white` ring, `3px` away
- Still one primary button per screen: a screen uses `.btn-primary` **or** `.btn-light`, never both

### Illustrations
- Saved as SVG files in `images/` and shown with `<img ... alt="">` (empty `alt` because they're decoration).
- Drawn only in brand colours. An image file can't read CSS variables, so it uses the colour codes directly. That's the one exception to the variables rule.

### Small note (`.small-note`)
- `13px` grey text (`--text-note`) under a button, used for reassurance or hints

## 8. Code conventions

| Rule | Example |
|------|---------|
| File names: lowercase, hyphens between words | `index.html`, `who-are-you.html` |
| Class names: lowercase, hyphens between words | `.btn-primary`, `.small-note` |
| Indent with 2 spaces | |
| Colours only through CSS variables | `color: var(--arkly-orange);` |
| Every element on every page gets `box-sizing: border-box` | `* { box-sizing: border-box; }` |
| Structure goes in HTML, looks go in CSS | No `style="..."` inside HTML tags |

## 9. Accessibility

Text has to be readable for everyone, including people with weaker eyesight or using a phone in bright sunlight. The standard measure is **contrast ratio**, which compares how different two colours are in brightness, from 1 (identical) to 21 (black on white). The rules come from WCAG, the worldwide web accessibility guidelines, at level AA:

- Normal text needs at least **4.5**.
- Large text (24px and up, or about 19px bold and up) needs at least **3**.
- Outlines that show focus, and other shapes people need to see, need at least **3** against what's next to them.

Check any new colour pair before using it, with the free [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) or the contrast score in Chrome's colour picker (DevTools).

### The three failing pairs, fixed (21 Nov 2026, Lessons 1 and 2)

| Pair | Before | After | Fix |
|------|--------|-------|-----|
| White button text (17px bold) on button | 3.39 on `#EC5E27`, **fails** | 4.75 on `--arkly-orange-dark`, passes | Darker button background |
| Small-note grey on soft background | 4.14 with `#777777`, **fails** | 5.31 with `--text-note`, passes | Darker grey |
| Small orange text (such as links) on soft background | 3.13, **fails** | 15.25 with `--ink`, passes | Rule: links use `--ink` with an underline, never orange. No screen has a link yet. |

### All current pairs

| Pair | Ratio | Result |
|------|-------|--------|
| Ink `--ink` on soft background | 15.25 | Pass |
| `--text-soft` on soft background | 6.90 | Pass |
| `--text-note` on soft background | 5.31 | Pass |
| Orange logo (40px) on soft background | 3.13 | Pass (large text only) |
| White on `--arkly-orange-dark` (button) | 4.75 | Pass |
| White on `--arkly-orange-deeper` (button hover) | 6.28 | Pass |
| `--ink` focus ring on soft background | 15.25 | Pass (needs 3) |
| White headline on `--arkly-ember` | 12.85 | Pass |
| `--arkly-peach` headline on `--arkly-ember` | 7.45 | Pass |
| `--text-on-dark` on `--arkly-ember` (intro, notes) | 8.30 | Pass |
| Orange logo (24px, bold) on `--arkly-ember` | 3.79 | Pass (large text only) |
| `--arkly-ember` text on `.btn-light` | 11.89 | Pass |
| White focus ring on `--arkly-ember` | 12.85 | Pass (needs 3) |

### Keyboard users

Some people use a keyboard instead of a mouse or touch screen, pressing **Tab** to move between buttons and **Enter** to press one. Every button must show a clear focus ring (see section 7) so they can see where they are.

## 10. Commit messages

A commit message is the label on each saved version of Arkly. Anyone reading the history (including future you) should know what changed without opening the files.

| Rule | Example |
|------|---------|
| First line: a short summary, 50 characters or fewer | `Add "Who are you?" screen` |
| Start with an action word, as if giving an order | `Add`, `Fix`, `Update`, `Remove`, not `Added` or `Adding` |
| Capital letter at the start, no full stop at the end | `Fix button contrast on welcome screen` |
| If more is needed, add a body after a blank line: say **what** and **why** | `Users couldn't read white text on bright orange.` |
| One lesson or one idea per commit | Don't mix a new screen and a colour change in one message |
| Never vague | Not `update`, `stuff`, `changes` or `final final` |

Commit at the end of every lesson. Claude gives the message to use.

## Change log

| Date | Change |
|------|--------|
| 21 Nov 2026 | Lesson 4: added section 10, commit message rules. |
| 21 Nov 2026 | Lesson 3: Welcome screen redesigned to follow `images/reference.jpg` (dark ember screen, two-colour headline, wallet illustration, light button at the bottom). Added `--arkly-peach`, `--text-on-dark`, `.btn-light`, full-height dark screen layout and illustration rules. |
| 21 Nov 2026 | Lesson 2: colour names `--text-soft` and `--text-note` (replacing `--body-grey`), `--arkly-orange-deeper` for hover, button hover and keyboard focus styles. Sections 4, 7 and 9 updated; all three failing pairs now fixed. |
| 21 Nov 2026 | Lesson 1: welcome screen fixed. Button now uses `--arkly-orange-dark`, small note uses `--muted`, and `--body-grey` and `--white` added so no raw colours are left. |
| 21 Nov 2026 | Dashboard colours added. Layout follows `images/reference.jpg`: rounded cards, soft tiles, dark hero card, bottom bar with a centre action. |
| 18 Nov 2026 | First version: brand, voice, money format, colours, type, spacing, button, code rules, contrast check. |
