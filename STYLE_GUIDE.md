# Arkly Style Guide

These are the rules for how Arkly looks, sounds and is coded. Every screen follows them, so the app feels like one product. When something new gets decided during a lesson, it gets added here.

> **Last updated:** 21 November 2026 (Lesson 14)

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
- **Short.** One idea per sentence. Buttons are a few words that say what happens next ("Start my first goal", "Name my dream", "See my weekly plan"). Avoid a bare "Continue" or "Submit": they don't tell you where you're going.
- **Only promise what the app does.** Don't write "We'll suggest goals that match" until it really does.
- **Write so every answer fits.** Copy with the user's words in it must read well for every option. "Let's save for your Rent" works; "Let's get you that Rent" doesn't.
- **Celebrate small wins.** Saving ₦500 counts.
- **Pausing is normal.** Many Nigerians earn different amounts each month. Pausing auto-save is a normal, one-tap choice, never a failure. Say "Money tight this week? Pause any time... Your goal waits for you.", never "Are you sure? You'll fall behind." Never make pausing harder than turning it on.
- **Talk like a friend, not a bank.** "We move money into your goal for you", not "Recurring debit mandate activated". "No pressure", not "Optional".

## 3. Money formatting

- Always use the naira sign, with no space: **₦5,000**, not "N5000" or "NGN 5000".
- Use commas for thousands: **₦1,250,000**.
- Only show kobo when it matters: **₦5,000**, not "₦5,000.00".
- On screens, always show money with `formatNaira()` in `script.js`. It uses `toLocaleString('en-NG')` for the commas and adds the ₦ sign.
- **Weekly amounts are rounded up** to the next whole naira (`Math.ceil`), so saving the weekly amount always reaches the goal. Never round a saving amount down.
- **Weeks in a period:** months × 52 ÷ 12 (3 months = 13 weeks, 6 = 26, 12 = 52). Finish dates are today plus that many weeks, shown as month and year: **May 2027**.
- In code, store balances as whole **kobo** (₦50 is `5000`) and never as decimals. The prototype's practice balance already does this (`saver.balanceKobo`). Convert with `nairaToKobo()` (which rounds with `Math.round`) and `koboToNaira()` in `script.js`. Why: computers can't store most decimals exactly, so `0.1 + 0.2` gives `0.30000000000000004`. Whole numbers are always exact.
- Practice money is always labelled: a "Practice money" demo banner, and words like "pretend" or "practice", never just "saved" on its own without that context on screen.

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
| `--ember-card` | `#6B2710` | Choice card background on dark screens, one step lighter than ember |
| `--ember-line` | `#9A4A2A` | Choice card edge before it's picked (decoration only) |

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
- **Full-height dark screens** (`.dark-screen`, used by every onboarding screen): the page gets `class="dark-body"` for the ember background. Each screen is at least the full visible phone height (`min-height: 100svh`, with `100vh` first for older browsers), laid out as a column (flexbox), with a `.screen-top` row (small logo, "Step X of 8"). Padding `24px` at the top and sides, `40px` at the bottom, so the button sits near the bottom of the phone. Text is left-aligned, like `images/reference.jpg`. On screens without a picture, add `.push-down` to the button to keep it at the bottom.
- **One screen at a time.** Every onboarding screen is a `<section class="dark-screen onboarding-screen">` inside the one `<main>` in `index.html`, with its own `id` such as `screen-who`. Every screen except Welcome starts with the `hidden` attribute. `showScreen('screen-id')` in `script.js` hides them all and shows the one asked for. A global `[hidden] { display: none !important; }` rule in `style.css` makes sure `hidden` always wins.
- **Each screen's `<h1>` has `tabindex="-1"`**, so `showScreen()` can move focus to it and screen readers announce the new screen.
- **Top row:** Welcome and Celebration show the small ARKLY logo on the left. Screens 2 to 7 show a **Back** button there instead (`.back-button`). Every screen shows "Step X of 8" on the right.
- **Back** goes to the screen before, in the order of `screenOrder` in `script.js`. Answers are kept.
- **Screen headings:** `.screen-title`, 32px, weight 800. Only the Welcome tagline is bigger (40px).
- **Spacing steps:** use `8px`, `16px`, `24px`, `40px` or `80px`. Don't use random values like `13px` or `27px`. (Sizes inside a drawing, like the switch thumb or the ₦ sign's position, aren't spacing and can be exact.)
- **Fields after choice cards** get `.field-spaced` (24px above). Every form on a dark screen uses `.screen-form`, a column so its button can sit at the bottom.
- **Images** have `width` and `height` in the HTML, so the page doesn't jump when they load on a slow connection.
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
- **Disabled** (`:disabled`, for example Continue before a card is picked): `--ember-card` background, `--text-on-dark` text, `not-allowed` cursor. It should look clearly switched off. The disabled rule comes after the hover rule so hover can't light it up.
- Still one primary button per screen: a screen uses `.btn-primary` **or** `.btn-light`, never both

### Illustrations
- Saved as SVG files in `images/` and shown with `<img ... alt="">` (empty `alt` because they're decoration).
- Drawn only in brand colours. An image file can't read CSS variables, so it uses the colour codes directly. That's the one exception to the variables rule.

### Choice card (`.choice-card`)
For "pick one" questions, such as Who are you?. Each card is a big tappable box with a **real radio button** inside.

- **Structure:** a `<fieldset class="choice-group">` holds the cards. Its `<legend>` holds the screen's `<h1>` question, so screen readers read the question before the options. A hint paragraph under it is linked with `aria-describedby`.
- **Each card** is a `<label class="choice-card">` wrapped around `<input class="choice-input" type="radio">`, a `.choice-title` (18px, bold, white) and a `.choice-hint` (16px, `--text-on-dark`). Wrapping makes the whole card tappable.
- **All radios in one question share the same `name`** (for example `name="user-type"`), so picking one un-picks the others. Each has its own `value`.
- **Look:** `--ember-card` background, `16px` padding, `16px` rounded corners, `3px` `--ember-line` border, `16px` gap between cards.
- **Radio:** kept visible, `24px`, filled with `--arkly-orange` through `accent-color`.
- **Hover** (mouse only): border turns `--arkly-peach`.
- **Picked** (`:checked`): border turns `--arkly-orange`. Written as `.choice-card:has(.choice-input:checked)`, which means "a card whose radio is checked". The filled radio dot also shows the choice, so colour is never the only sign.
- **Keyboard focus:** a `3px` `--white` ring around the whole card, `3px` away. Tab moves into the group, arrow keys move between cards.
- **Never** hide the radio with `display: none`, and never build a pick-one choice from `<div>`s or buttons: keyboards and screen readers wouldn't know it's a choice.

### Form field (`.field`)
For anything the user types. Used on Name your dream.

- **Every input has a visible `<label>`**, joined to it by matching `for="..."` and `id="..."`. Never use placeholder text instead of a label: it disappears when you type and is usually too faint to read.
- **Label** (`.field-label`): 16px, bold, `--white`.
- **Input** (`.field-input`): full width, `16px` padding, 17px text (16px or more stops phones zooming in), `--ink` text on `--soft-background` (15.25), `12px` corners, `3px` border in the same colour as the background.
- **Focus:** a `3px` `--white` ring, `3px` away.
- **Hint** (`.field-hint`): 13px, `--text-on-dark`, under the input. Linked with `aria-describedby`.
- **Money:** `type="number"`, `inputmode="numeric"` (phones show a number pad), and a `₦` sign drawn inside the box (`.amount-box`, `.amount-sign`). Show amounts back with `formatNaira()` in `script.js`, which follows section 3.
- **Forms** use `novalidate` and our own checks in `script.js`, so messages follow Arkly's voice instead of the browser's.
- **Amounts** are whole naira. Goals are ₦1,000 to ₦100,000,000; a first save is at least ₦100.
- **Checks:** each box has its own check function that gives back a message, or `''` when all is fine (`goalAmountProblem()`, `idNumberProblem()`). `showProblem()` shows or clears the message, and `focusFirstProblem()` moves to the first box with a problem.

### Error message (`.field-error`)
- Sits under its input, starts `hidden`, and is linked with `aria-describedby`.
- 16px, bold, `--arkly-peach` (7.45 on ember), with a `!` in front, so it doesn't rely on colour alone. The input gets `aria-invalid="true"`, which gives it a peach border and tells screen readers it has a problem.
- After a failed check, focus moves to the first box with a problem.
- **Wording** (section 2): say what to do, not what went wrong. Give an example. Never blame. Write "Give your dream a name, like New laptop or Rent.", never "Invalid input" or "Error: field required".

### Idea chip (`.chip`)
- Small rounded buttons with quick suggestions, in a `.chip-list` group with a label above it (`.chip-label`, `aria-labelledby`).
- `--ember-card` background, `--white` 16px text (10.92), `2px` `--ember-line` border, fully rounded (`999px`), `8px 16px` padding, `8px` gap, wrapping onto new lines.
- Hover (mouse only): border turns `--arkly-peach`. Keyboard focus: `3px` `--white` ring.
- Always `type="button"`, so tapping one never sends the form.

### Result card (`.result-card`)
- The answer a screen has worked out, such as "Save ₦9,616 a week". One per screen at most.
- `--soft-background` box on a dark screen, `--arkly-ember` text (11.89), `24px` padding, `16px` corners.
- Small lead-in and detail lines at 16px; the key number at 32px, weight 800.
- `aria-live="polite"` so screen readers read out the new answer when it changes.

### Compact choice list (`.choice-list-compact`)
- Choice cards with short options (like "3 months"): `8px` gap instead of `16px`. The question is a `<legend>` styled as `.field-label`, not a heading.

### Switch (`.switch`)
For on/off settings, such as Auto-save.

- **Built from a real `<input type="checkbox" role="switch">`** inside a `<label>`. The checkbox gives keyboard (Space) and screen reader support for free; `role="switch"` makes screen readers say "on" and "off".
- The checkbox is made invisible (`opacity: 0`, 1px), never `display: none`, so keyboards and screen readers can still reach it. The track and thumb are drawings with `aria-hidden="true"`.
- **Row:** `--ember-card` background, `16px` padding and corners, title and hint on the left, track on the right. Tapping anywhere on the row flips it.
- **Off:** `--arkly-ember` track with a `2px` `--text-on-dark` edge (7.06 on the card) and a `--text-on-dark` thumb on the left.
- **On:** `--arkly-orange` track (3.22 on the card), `--white` thumb (3.39 on orange) slid right. The thumb's position shows the state too, so it doesn't rely on colour.
- **Focus:** a `3px` `--white` ring around the track. The slide animation is switched off for people who ask for less motion (`prefers-reduced-motion`).

### Pause note (`.pause-note`)
- A calm, always-visible reassurance box: `2px` dashed `--text-on-dark` border, `16px` padding and corners, bold white title, soft body text. Not a warning colour.

### Demo banner (`.demo-banner`)
- On any screen that pretends to handle sensitive information (identity numbers, bank details, money), until the real thing is built.
- Top of the screen, `--arkly-peach` background, `--arkly-ember` text (7.45), `16px` padding, `12px` corners, `role="note"`. Starts with **Demo only.** (pretend checks, which tell testers to type made-up details) or **Practice money.** (pretend money).

### Waiting state
- While something is being checked: disable the button (so it can't be pressed twice), change its words to say what's happening ("Checking..."), make the input `readOnly`, and put a plain-English line in a `role="status"` element so screen readers hear it.
- After it finishes, move focus to the result's heading.

### Progress bar (`.save-bar`)
- A `16px` track (`--ember-card`, `2px` `--ember-line` edge, fully rounded) with an `--arkly-orange` fill (3.22 on the track).
- JavaScript sets the fill's width as a percentage (`fill.style.width = percent + '%'`). This is the one place we let JavaScript set a style directly, because the width depends on numbers only known while the app runs.
- The fill has a `min-width` of `8px` so even tiny progress shows, and is hidden at exactly 0%.
- `role="progressbar"` with `aria-valuenow`, plus a line of words under it ("This covers 0.4% of your New laptop."), so it never relies on the picture alone. Percentages show one decimal place at most.

### Amount grid (`.choice-grid`)
- Choice cards in a 2 by 2 grid (`8px` gap) for short amount options. The last one can be "Other", which shows a typing box below.

### Celebration (`.celebrate-badge`, `.confetti`)
- Celebrate real progress, warmly and briefly: "You've started!", then the facts ("₦25,000 saved towards your New laptop."). Never over the top.
- The badge pops in once (`@keyframes badge-pop`, 0.6s). Confetti is 12 dots that burst out and fade (`@keyframes confetti-burst`, 1.2s). Both run once, never loop.
- Decoration only: `aria-hidden="true"`.

### Motion
- Keep animation short (under 1.5s), purposeful and one-off. Nothing flashes or loops.
- **Every animation and transition has a `prefers-reduced-motion: reduce` rule** that turns it off. The screen must look complete and make sense without the motion.

### Back button (`.back-button`)
- A real `<button>` with "← Back" (the arrow is `aria-hidden`). 16px bold `--text-on-dark` text, no background, at least `44px` tall so it's easy to tap. Hover turns it `--white`; keyboard focus shows a `3px` `--white` ring.

### Testing tools (`.test-button`)
- "Start over (testing)" is hidden unless the address has `?test` in it. Small, dashed, bottom right. It's for testers, never for real users. `startOver()` in the Console does the same.
- **Test timer** (`.test-timer`): with `?test`, once Screen 3 is done, "Dream named in 52s" shows bottom left (`--arkly-ember` on `--arkly-peach`, 7.45). It counts from the first tap on "Start my first goal". Target: about 90 seconds.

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
| Behaviour goes in JavaScript files | `script.js` for onboarding, linked with `<script src="script.js"></script>` just before `</body>`. No `onclick="..."` inside HTML tags |
| JavaScript finds elements by `id` | `document.getElementById('start-button')` |
| JavaScript names: camelCase (first word small, each next word starts with a capital) | `showScreen`, `startButton`, `whoContinueButton` |
| Use `const` for names that won't be pointed at something else | `const screens = ...` |
| Strings in single quotes, lines end with `;` | `showScreen('screen-who');` |
| A comment above each block saying what it does and why | `// "Start my first goal" opens Screen 2` |
| Use `let` only for names that will change | `let allGood = true;` |
| The user's answers live in one object, `saver` | `saver.goalName = goalName;` |
| Put user-typed text on the page with `textContent`, never `innerHTML` | `heading.textContent = saver.goalName;` |
| Build sentences with template literals (backticks and `${ }`), never by joining strings with `+` | `` `${formatNaira(saved)} saved towards your ${saver.goalName}.` `` |
| Plain text in single quotes; text with an apostrophe in backticks | `'Save now'`, `` `Don't know it?` `` |
| Write it once: if the same lines appear twice, make a function | `pickedValue('timeframe')`, `percentOfGoal(amount)` |
| Comments match what the screen says now | `// "See my weekly plan" opens Screen 4`, not "Continue" |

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
| White card title on `--ember-card` | 10.92 | Pass |
| `--text-on-dark` card hint on `--ember-card` | 7.06 | Pass |
| `--arkly-orange` picked border on `--ember-card` | 3.22 | Pass (needs 3) |
| `--arkly-orange` picked border on `--arkly-ember` | 3.79 | Pass (needs 3) |
| `--ember-line` card edge on `--arkly-ember` | 2.07 | Decoration only. The card's text and the white radio circle show it's a choice |

### Sensitive numbers (BVN, NIN)
- Use `type="text"` with `inputmode="numeric"`, never `type="number"`: these are identifiers, not amounts, and a leading 0 must survive.
- `autocomplete="off"` and `spellcheck="false"`.
- Accept spaces (people type numbers in groups) and remove them before checking.
- Check the format with a regular expression (`/^\d{11}$/` for 11 digits).
- **Never store the number** in the prototype: not in `saver`, not in the browser. Empty the box after the check.
- Always say why we ask, and show the USSD code to look it up (`*565*0#` for BVN, `*346#` for NIN).

### Saving in the browser (localStorage)
- The prototype saves the `saver` object in `localStorage` (key `arkly-onboarding`) every time a screen changes and after each choice, with `JSON.stringify`, and reads it back with `JSON.parse` when the page opens.
- `localStorage` is **not private or encrypted**: anyone using the browser, and any script on the page, can read it. Only store practice answers and app position.
- **Never store** BVN, NIN, passwords, PINs, OTPs, card or bank account details. Not even "just for testing".
- Always wrap storage in `try`/`catch`, so the app still works when storage is blocked or the saved data is broken.
- In the real app (Phase 3), the user's data lives on Arkly's server, not in the browser.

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
| 21 Nov 2026 | Lesson 14: Phase 1 code review. Added code rules (no `+` for sentences, quotes, write it once, comments match the screen), the check-function pattern, whole-naira and ₦100,000,000 limits, `.screen-form` and `.field-spaced` (replacing `.dream-form` and `.day-field`), image sizes, `100svh`, the test timer. Demo banner may start with "Practice money." |
| 21 Nov 2026 | Lesson 13: progress saved in localStorage, reload returns to the same screen, Back buttons on screens 2 to 7, hidden Start over for testing. Added the localStorage, Back button, top row and testing tool rules. |
| 21 Nov 2026 | Lesson 12: celebration screen and a voice review of all onboarding. Added voice rules (no bare "Continue", only promise what the app does, copy must fit every answer), the celebration and motion rules, and the template literal code rule. |
| 21 Nov 2026 | Lesson 11: first save. Added kobo rules for the practice balance, the practice money label rule, the progress bar and the amount grid. |
| 21 Nov 2026 | Lesson 10: demo BVN/NIN check. Added the demo banner, the waiting state, and rules for sensitive numbers. |
| 21 Nov 2026 | Lesson 9: auto-save preview. Added voice rules for pausing and sounding like a friend, the switch and pause note components, and side-by-side choice cards (`.choice-list-row`). |
| 21 Nov 2026 | Lesson 8: ₦X a week. Added money rules for rounding up, weeks and finish dates, the result card and the compact choice list. |
| 21 Nov 2026 | Lesson 7: Name your dream. Added the form field, error message and idea chip components, `.title-accent`, and code rules for `let`, the `saver` object and `textContent`. |
| 21 Nov 2026 | Lesson 6: first JavaScript (`script.js`). Added the one-screen-at-a-time rule, `.onboarding-screen`, the global `[hidden]` rule, heading focus with `tabindex="-1"`, the disabled light button, and JavaScript code conventions in section 8. |
| 21 Nov 2026 | Lesson 5: Who are you? screen. Added the choice card component, `--ember-card` and `--ember-line`, `.screen-title`, and the one-file rule. Renamed the Welcome layout classes so all dark screens share them: `.welcome-body` → `.dark-body`, `.welcome` → `.dark-screen`, `.welcome-top` → `.screen-top`, `.welcome-note` → `.dark-note`. |
| 21 Nov 2026 | Lesson 4: added section 10, commit message rules. |
| 21 Nov 2026 | Lesson 3: Welcome screen redesigned to follow `images/reference.jpg` (dark ember screen, two-colour headline, wallet illustration, light button at the bottom). Added `--arkly-peach`, `--text-on-dark`, `.btn-light`, full-height dark screen layout and illustration rules. |
| 21 Nov 2026 | Lesson 2: colour names `--text-soft` and `--text-note` (replacing `--body-grey`), `--arkly-orange-deeper` for hover, button hover and keyboard focus styles. Sections 4, 7 and 9 updated; all three failing pairs now fixed. |
| 21 Nov 2026 | Lesson 1: welcome screen fixed. Button now uses `--arkly-orange-dark`, small note uses `--muted`, and `--body-grey` and `--white` added so no raw colours are left. |
| 21 Nov 2026 | Dashboard colours added. Layout follows `images/reference.jpg`: rounded cards, soft tiles, dark hero card, bottom bar with a centre action. |
| 18 Nov 2026 | First version: brand, voice, money format, colours, type, spacing, button, code rules, contrast check. |
