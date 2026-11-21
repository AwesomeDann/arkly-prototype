// Arkly onboarding: show one screen at a time, and remember the answers
// Lesson 6 (21 Nov 2026): showScreen(), Welcome button, Continue switch-on
// Lesson 7 (21 Nov 2026): the saver object, Name your dream, Screen 4 heading
// Lesson 8 (21 Nov 2026): weekly amount, finish month, timeframe picker
// Lesson 9 (21 Nov 2026): auto-save preview (switch, if/else, live summary)
// Lesson 10 (21 Nov 2026): demo BVN/NIN check (regular expression, setTimeout)
// Lesson 11 (21 Nov 2026): first save with practice money, progress bar, kobo
// Lesson 12 (21 Nov 2026): celebration (template literals, animated progress)
// Lesson 13 (21 Nov 2026): remember progress (localStorage), Back, Start over
// Lesson 14 (21 Nov 2026): code review. Shared helpers instead of repeated
//   code, one way of checking every form, safer loading, a test timer


// ---------- What the user has told us so far ----------

// An object: one box with labelled compartments. It starts empty
// and fills up as the user moves through the screens.
const saver = {
  currentScreen: 'screen-welcome',
  userType: '',
  goalName: '',
  goalAmount: 0,
  months: 6,
  weeklyAmount: 0,
  autosaveOn: false,
  frequency: 'weekly',
  saveDay: 'Friday',
  autosaveAmount: 0,
  idType: 'BVN',
  verified: false,
  // We never store the BVN or NIN itself, not even here.

  // PRACTICE MONEY. Kept in kobo (₦1 = 100 kobo) as a whole number,
  // the way the real ledger will in Phase 3. ₦1,000 is stored as 100000.
  balanceKobo: 0,
  firstSave: 0,

  // For user testing: when "Start my first goal" was tapped (a time in
  // milliseconds), and how many seconds it took to name the dream
  startedAt: 0,
  dreamSeconds: 0
};


// ---------- Find the screens ----------

// Every onboarding screen in index.html has the class "onboarding-screen".
const screens = document.querySelectorAll('.onboarding-screen');

// The screens in order, as a list (an array). Back uses this to know
// which screen comes before the current one.
const screenOrder = [
  'screen-welcome',
  'screen-who',
  'screen-dream',
  'screen-weekly',
  'screen-autosave',
  'screen-verify',
  'screen-first-save',
  'screen-celebrate'
];

// Testing mode is on when the address has ?test in it
const testMode = new URLSearchParams(window.location.search).has('test');


// ---------- Remembering progress (localStorage) ----------
//
// localStorage is a small notebook the browser keeps for this page.
// It survives a reload or closing the browser, but it is NOT private:
// anyone using this browser can read it, and it is not encrypted.
// SAFE here: practice answers and which screen you're on.
// NEVER: BVN, NIN, passwords, PINs, card or bank details. The saver
// object never holds an ID number, so it never reaches this notebook.

// The name of our page in the notebook
const storageKey = 'arkly-onboarding';

// Writes the whole saver object into the notebook, as text.
// It also shows saver in the Console, so you can watch it change.
function saveProgress() {
  console.log('Saved:', saver);

  try {
    localStorage.setItem(storageKey, JSON.stringify(saver));
  } catch (problem) {
    // Some browsers block storage (for example in private mode).
    // The app still works; it just won't remember after a reload.
    console.log('Could not save progress:', problem);
  }
}

// Reads the notebook (if there's anything in it) back into saver
function loadProgress() {
  try {
    const savedText = localStorage.getItem(storageKey);

    if (savedText !== null) {
      const savedSaver = JSON.parse(savedText);
      Object.assign(saver, savedSaver);
    }
  } catch (problem) {
    // The saved text was broken or unreadable: start fresh instead
    console.log('Could not load progress:', problem);
  }

  makeSaverSafe();
}

// Saved answers might come from an older version of Arkly, or be
// half-finished. This fixes anything that would leave a broken screen.
function makeSaverSafe() {
  // A screen name we don't know: go back to the start
  if (screenOrder.includes(saver.currentScreen) === false) {
    saver.currentScreen = 'screen-welcome';
  }

  // Only 3, 6 or 12 months are allowed
  if ([3, 6, 12].includes(saver.months) === false) {
    saver.months = 6;
  }

  // Screens 4 to 8 need a goal. No goal yet: go to Name your dream.
  const here = screenOrder.indexOf(saver.currentScreen);
  const dreamStep = screenOrder.indexOf('screen-dream');
  if (here > dreamStep && saver.goalAmount < 1000) {
    saver.currentScreen = 'screen-dream';
  }

  // The celebration needs a first save. None yet: go to First save.
  if (saver.currentScreen === 'screen-celebrate' && saver.balanceKobo <= 0) {
    saver.currentScreen = 'screen-first-save';
  }
}


// ---------- showScreen() ----------

// Hides every screen, then shows the one whose id we pass in.
// Example: showScreen('screen-who') shows the "Who are you?" screen.
function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.hidden = true;
  });

  const screenToShow = document.getElementById(screenId);
  screenToShow.hidden = false;

  // Remember where we are, and save everything so far
  saver.currentScreen = screenId;
  saveProgress();

  // Start the new screen at the top, like a fresh page
  window.scrollTo(0, 0);

  // Move focus to the new screen's heading, so screen readers announce it
  screenToShow.querySelector('h1').focus();
}


// ---------- Helpers that many screens use ----------

// Which radio button in a group is picked? Gives back its value.
// pickedValue('timeframe') gives '6' when "6 months" is picked.
function pickedValue(groupName) {
  return document.querySelector(`input[name="${groupName}"]:checked`).value;
}

// Picks the radio button in a group whose value matches.
// Used when the page opens, to put the saved answers back.
function pickValue(choices, value) {
  choices.forEach(function (choice) {
    choice.checked = (choice.value === String(value));
  });
}

// Shows a kind message under a box, and marks the box as having a problem
function showError(input, errorBox, message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
  input.setAttribute('aria-invalid', 'true');
}

// Removes the message and the problem mark
function clearError(input, errorBox) {
  errorBox.textContent = '';
  errorBox.hidden = true;
  input.removeAttribute('aria-invalid');
}

// Every check below gives back a message, or '' (empty) if all is fine.
// This shows the message, or clears the box if there's nothing wrong.
// It gives back true when there was a problem.
function showProblem(input, errorBox, problem) {
  if (problem === '') {
    clearError(input, errorBox);
    return false;
  }

  showError(input, errorBox, problem);
  return true;
}

// Moves focus to the first box with a problem inside a form
function focusFirstProblem(form) {
  form.querySelector('[aria-invalid="true"]').focus();
}

// What share of the goal an amount covers, as a percentage between
// 0 and 100, with one decimal place: 1000 of 250000 gives 0.4
function percentOfGoal(amount) {
  let percent = amount / saver.goalAmount * 100;
  percent = Math.min(percent, 100);
  percent = Math.max(percent, 0);
  return Math.round(percent * 10) / 10;
}

// Puts a percentage on a progress bar: the orange fill's width,
// and the number screen readers hear
function setBar(bar, fill, percent) {
  fill.style.width = `${percent}%`;
  bar.setAttribute('aria-valuenow', percent);
}

// When auto-save would happen, in words: "every Friday, starting next week"
// or "on the 25th of every month, starting next month"
function describeSchedule(frequency, day) {
  if (frequency === 'weekly') {
    return `every ${day}, starting next week`;
  }
  return `on the ${day} of every month, starting next month`;
}


// ---------- Back buttons (screens 2 to 7) ----------

// Goes to the screen before the current one in screenOrder
function goBack() {
  const here = screenOrder.indexOf(saver.currentScreen);

  if (here > 0) {
    showScreen(screenOrder[here - 1]);
  }
}

document.querySelectorAll('.back-button').forEach(function (button) {
  button.addEventListener('click', goBack);
});


// ---------- Screen 1: Welcome ----------

// "Start my first goal" opens Screen 2, and starts the test timer
const startButton = document.getElementById('start-button');

startButton.addEventListener('click', function () {
  // Only the first tap counts, so going Back doesn't restart the clock
  if (saver.startedAt === 0) {
    saver.startedAt = Date.now();
  }
  showScreen('screen-who');
});


// ---------- Screen 2: Who are you? ----------

// "Name my dream" starts disabled (see index.html). Picking any card switches it on.
const whoContinueButton = document.getElementById('who-continue');
const userTypeChoices = document.querySelectorAll('input[name="user-type"]');

userTypeChoices.forEach(function (choice) {
  choice.addEventListener('change', function () {
    whoContinueButton.disabled = false;
  });
});

// "Name my dream": remember which card was picked, then open Screen 3
whoContinueButton.addEventListener('click', function () {
  saver.userType = pickedValue('user-type');
  showScreen('screen-dream');
});


// ---------- Screen 3: Name your dream ----------

const dreamForm = document.getElementById('dream-form');
const goalNameInput = document.getElementById('goal-name');
const goalAmountInput = document.getElementById('goal-amount');
const goalNameError = document.getElementById('goal-name-error');
const goalAmountError = document.getElementById('goal-amount-error');

// The biggest goal the prototype accepts: ₦100 million.
// Bigger numbers are almost always a typing slip, and don't fit on a phone.
const biggestGoal = 100000000;

// Idea chips: tapping one copies its words into the goal name box,
// then moves on to the amount box, which is the next thing to fill in
const ideaChips = document.querySelectorAll('.chip');

ideaChips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    goalNameInput.value = chip.textContent;
    clearError(goalNameInput, goalNameError);
    goalAmountInput.focus();
  });
});

// Check the goal's name. Gives back a message, or '' if it's fine.
function goalNameProblem(goalName) {
  if (goalName === '') {
    return 'Give your dream a name, like New laptop or Rent.';
  }
  return '';
}

// Check the goal's amount. Gives back a message, or '' if it's fine.
function goalAmountProblem(amountText) {
  const amount = Number(amountText);

  if (amountText === '') {
    return 'Type how much you need, in numbers, like 250000.';
  }
  if (Number.isInteger(amount) === false) {
    return 'Use whole naira, with no kobo, like 250000.';
  }
  if (amount < 1000) {
    return 'Aim for at least ₦1,000, so your goal has room to grow.';
  }
  if (amount > biggestGoal) {
    return `That's a very big dream! For now, goals go up to ${formatNaira(biggestGoal)}.`;
  }
  return '';
}

// "See my weekly plan" (or Enter): check the answers, save them, open Screen 4
dreamForm.addEventListener('submit', function (event) {
  // Stop the browser's normal form sending, which would reload the page
  event.preventDefault();

  // Read what the user typed. trim() removes spaces at the start and end.
  const goalName = goalNameInput.value.trim();
  const amountText = goalAmountInput.value;

  // Check both boxes, and show a message under any that needs fixing
  const nameIsWrong = showProblem(goalNameInput, goalNameError, goalNameProblem(goalName));
  const amountIsWrong = showProblem(goalAmountInput, goalAmountError, goalAmountProblem(amountText));

  // If anything needs fixing, move to the first box with a problem and stop here
  if (nameIsWrong || amountIsWrong) {
    focusFirstProblem(dreamForm);
    return;
  }

  // Everything is fine: save the answers in the saver object
  saver.goalName = goalName;
  saver.goalAmount = Number(amountText);
  recordDreamTime();

  // Fill in Screen 4, then show it
  fillWeeklyScreen();
  showScreen('screen-weekly');
});

// Writes the goal into Screen 4's heading, target and plan
function fillWeeklyScreen() {
  document.getElementById('weekly-goal-name').textContent = saver.goalName;
  document.getElementById('weekly-goal-amount').textContent = formatNaira(saver.goalAmount);
  document.getElementById('weekly-result-goal').textContent = saver.goalName;
  updateWeeklyPlan();
}


// ---------- Screen 4: ₦X a week ----------

const timeframeChoices = document.querySelectorAll('input[name="timeframe"]');

// Picking a different timeframe updates the answer straight away
timeframeChoices.forEach(function (choice) {
  choice.addEventListener('change', updateWeeklyPlan);
});

// Reads the picked timeframe, works out the plan, and shows it
function updateWeeklyPlan() {
  const months = Number(pickedValue('timeframe'));

  saver.months = months;
  saver.weeklyAmount = calculateWeekly(saver.goalAmount, months);

  document.getElementById('weekly-amount').textContent = formatNaira(saver.weeklyAmount);
  document.getElementById('weekly-finish').textContent = finishMonth(months);

  saveProgress();
}

// "Set up saving" opens Screen 5, with its summary ready
document.getElementById('weekly-continue').addEventListener('click', function () {
  updateAutosave();
  showScreen('screen-autosave');
});


// ---------- Screen 5: Auto-save preview ----------

const autosaveToggle = document.getElementById('autosave-toggle');
const autosaveOptions = document.getElementById('autosave-options');
const autosaveOffNote = document.getElementById('autosave-off-note');
const weekdayField = document.getElementById('weekday-field');
const monthdayField = document.getElementById('monthday-field');
const weekdaySelect = document.getElementById('weekday-select');
const monthdaySelect = document.getElementById('monthday-select');
const frequencyChoices = document.querySelectorAll('input[name="frequency"]');

// Any change on this screen (switch, Weekly/Monthly, day) runs updateAutosave()
autosaveToggle.addEventListener('change', updateAutosave);
weekdaySelect.addEventListener('change', updateAutosave);
monthdaySelect.addEventListener('change', updateAutosave);
frequencyChoices.forEach(function (choice) {
  choice.addEventListener('change', updateAutosave);
});

// Reads every choice on Screen 5, shows the right parts, rewrites the
// summary line, and saves the choices in the saver object
function updateAutosave() {
  const frequency = pickedValue('frequency');
  const isWeekly = (frequency === 'weekly');

  // Switch on: show the options. Switch off: show the "No pressure" note.
  autosaveOptions.hidden = !autosaveToggle.checked;
  autosaveOffNote.hidden = autosaveToggle.checked;

  // Weekly or monthly? Show the matching day picker, and work out the amount
  weekdayField.hidden = !isWeekly;
  monthdayField.hidden = isWeekly;

  let amount;
  let day;

  if (isWeekly) {
    amount = saver.weeklyAmount;
    day = weekdaySelect.value;
  } else {
    amount = Math.ceil(saver.goalAmount / saver.months);
    day = monthdaySelect.value;
  }

  // The summary line, for example "₦9,616 every Friday, starting next week"
  document.getElementById('autosave-amount').textContent = formatNaira(amount);
  document.getElementById('autosave-when').textContent = describeSchedule(frequency, day);

  // Save the choices
  saver.autosaveOn = autosaveToggle.checked;
  saver.frequency = frequency;
  saver.saveDay = day;
  saver.autosaveAmount = amount;

  saveProgress();
}

// "Confirm it's me" opens Screen 6
document.getElementById('autosave-continue').addEventListener('click', function () {
  showScreen('screen-verify');
});


// ---------- Screen 6: Verify your identity (DEMO ONLY) ----------
//
// THIS IS A PRETEND CHECK FOR THE PROTOTYPE.
// - Nothing is sent anywhere: there is no server and no internet request.
// - The number is never saved: not in saver, not in the browser.
// - Testers should type a made-up 11-digit number.
// The real check (Phase 3) goes through a licensed KYC provider, which asks
// NIBSS (for BVN) or NIMC (for NIN) whether the number matches the person.

const verifyForm = document.getElementById('verify-form');
const idNumberInput = document.getElementById('id-number');
const idNumberLabel = document.getElementById('id-number-label');
const idNumberHint = document.getElementById('id-number-hint');
const idNumberError = document.getElementById('id-number-error');
const verifyButton = document.getElementById('verify-button');
const verifyStatus = document.getElementById('verify-status');
const verifySuccess = document.getElementById('verify-success');
const verifyContinueButton = document.getElementById('verify-continue');
const idTypeChoices = document.querySelectorAll('input[name="id-type"]');

// The pattern for "exactly 11 digits, nothing else"
const elevenDigits = /^\d{11}$/;

// BVN or NIN? Change the label and the "Don't know it?" tip to match
idTypeChoices.forEach(function (choice) {
  choice.addEventListener('change', function () {
    showIdType(choice.value);
    clearError(idNumberInput, idNumberError);
  });
});

function showIdType(idType) {
  idNumberLabel.textContent = `Your 11-digit ${idType}`;

  if (idType === 'BVN') {
    idNumberHint.textContent = `Don't know it? Dial *565*0# from the phone number linked to your bank.`;
  } else {
    idNumberHint.textContent = `Don't know it? Dial *346# from the phone number linked to your NIN.`;
  }
}

// Check the number's format. Gives back a message, or '' if it's fine.
function idNumberProblem(idNumber, idType) {
  if (idNumber === '') {
    return `Type the 11 numbers of your ${idType} (a made-up one is fine here).`;
  }
  if (elevenDigits.test(idNumber) === false) {
    return `A ${idType} is exactly 11 numbers, with no letters. Check it and try again.`;
  }
  return '';
}

// "Check my number" (or Enter)
verifyForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const idType = pickedValue('id-type');

  // People often type numbers in groups, like "222 1234 5678" or
  // "222-1234-5678", so remove spaces and dashes before checking.
  // /[\s-]/g means "every space or dash, anywhere".
  const idNumber = idNumberInput.value.replace(/[\s-]/g, '');

  if (showProblem(idNumberInput, idNumberError, idNumberProblem(idNumber, idType))) {
    focusFirstProblem(verifyForm);
    return;
  }

  // The format is right. Start the pretend check:
  // switch the button off so it can't be pressed twice, and say what's happening
  verifyButton.disabled = true;
  verifyButton.textContent = 'Checking...';
  idNumberInput.readOnly = true;
  verifyStatus.textContent = `Checking your ${idType}. This takes a moment.`;

  // setTimeout waits 2000 milliseconds (2 seconds), then runs the function.
  // A real app would be waiting for the KYC provider's answer here.
  setTimeout(function () {
    // Save only the type and the result, never the number
    saver.idType = idType;
    saver.verified = true;
    saveProgress();

    // Swap the form for the "Verified" message (this also empties the box)
    showVerifiedState();

    // Move focus to the result, but only if the user is still on this
    // screen (they might have pressed Back while it was checking)
    if (saver.currentScreen === 'screen-verify') {
      document.getElementById('verify-success-title').focus();
    }
  }, 2000);
});

// "Make my first save" (after Verified) opens Screen 7, ready to go
verifyContinueButton.addEventListener('click', function () {
  fillFirstSaveScreen();
  showScreen('screen-first-save');
});

// Shows Screen 6 as "Verified" or "not yet", to match saver.verified.
// Also resets the form and empties the number box, so the number is forgotten.
function showVerifiedState() {
  verifyForm.hidden = saver.verified;
  verifySuccess.hidden = !saver.verified;
  verifyContinueButton.hidden = !saver.verified;
  verifyButton.disabled = false;
  verifyButton.textContent = 'Check my number';
  idNumberInput.readOnly = false;
  idNumberInput.value = '';
  verifyStatus.textContent = '';
}

// Writes the goal and weekly amount into Screen 7
function fillFirstSaveScreen() {
  document.getElementById('first-save-goal').textContent = saver.goalName;
  document.getElementById('weekly-choice-amount').textContent = formatNaira(saver.weeklyAmount);
  updateFirstSave();
}


// ---------- Screen 7: First save (PRACTICE MONEY ONLY) ----------

const firstSaveForm = document.getElementById('first-save-form');
const amountChoices = document.querySelectorAll('input[name="first-amount"]');
const customAmountField = document.getElementById('custom-amount-field');
const customAmountInput = document.getElementById('custom-amount');
const customAmountError = document.getElementById('custom-amount-error');
const saveButton = document.getElementById('save-button');
const saveBar = document.getElementById('save-bar');
const saveBarFill = document.getElementById('save-bar-fill');
const saveBarText = document.getElementById('save-bar-text');

// Picking a card updates everything. Picking "Other" also jumps to its box.
amountChoices.forEach(function (choice) {
  choice.addEventListener('change', function () {
    updateFirstSave();
    if (choice.value === 'custom') {
      customAmountInput.focus();
    }
  });
});

// "input" fires on every key press, so the button keeps up as you type
customAmountInput.addEventListener('input', function () {
  clearError(customAmountInput, customAmountError);
  updateFirstSave();
});

// Which amount is picked right now? Gives back a number of naira,
// or 0 if "Other" is picked and its box is empty
function chosenAmount() {
  const picked = pickedValue('first-amount');

  if (picked === 'weekly') {
    return saver.weeklyAmount;
  } else if (picked === 'custom') {
    return Number(customAmountInput.value);
  } else {
    return Number(picked);
  }
}

// Shows the "Other" box only when needed, rewrites the button,
// and moves the progress bar
function updateFirstSave() {
  customAmountField.hidden = (pickedValue('first-amount') !== 'custom');

  const amount = chosenAmount();

  // Button text: "Save ₦1,000 now", or just "Save now" if there's no amount yet
  if (amount > 0) {
    saveButton.textContent = `Save ${formatNaira(amount)} now`;
  } else {
    saveButton.textContent = 'Save now';
  }

  // The bar, and the words under it: "This covers 0.4% of your Laptop."
  const percent = percentOfGoal(amount);
  setBar(saveBar, saveBarFill, percent);
  saveBarFill.hidden = (percent === 0);
  saveBarText.textContent = `This covers ${percent}% of your ${saver.goalName}.`;
}

// Check a typed amount. Gives back a message, or '' if it's fine.
function customAmountProblem(amountText) {
  const amount = Number(amountText);

  if (amountText === '') {
    return 'Type how much you want to save, like 2000.';
  }
  if (Number.isInteger(amount) === false) {
    return 'Use whole naira, with no kobo, like 2000.';
  }
  if (amount < 100) {
    return 'The smallest first save is ₦100. Even that counts!';
  }
  if (amount > saver.goalAmount) {
    return `That's more than your whole goal. Try ${formatNaira(saver.goalAmount)} or less.`;
  }
  return '';
}

// "Save ₦X now": check the amount, add it to the practice balance
firstSaveForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Checks only matter for "Other": the other cards are always fine
  if (pickedValue('first-amount') === 'custom') {
    const problem = customAmountProblem(customAmountInput.value);

    if (showProblem(customAmountInput, customAmountError, problem)) {
      focusFirstProblem(firstSaveForm);
      return;
    }
  }

  // Add it to the practice balance, in kobo
  const amount = chosenAmount();
  saver.firstSave = amount;
  saver.balanceKobo = saver.balanceKobo + nairaToKobo(amount);

  // Off to the celebration (showScreen saves the new balance)
  showCelebration();
});


// ---------- Screen 8: Celebration ----------

// Writes the personal message, shows the screen, then fills the bar
function showCelebration() {
  const saved = koboToNaira(saver.balanceKobo);
  const percent = percentOfGoal(saved);

  // Template literals: text between backticks, with ${ } holes for values
  document.getElementById('celebrate-message').textContent =
    `${formatNaira(saved)} saved towards your ${saver.goalName}.`;

  document.getElementById('celebrate-bar-text').textContent =
    `${percent}% of the way to ${formatNaira(saver.goalAmount)}.`;

  // What happens next depends on the auto-save choice from Screen 5
  let nextLine;
  if (saver.autosaveOn) {
    nextLine = `Next: Arkly would save ${formatNaira(saver.autosaveAmount)} ${describeSchedule(saver.frequency, saver.saveDay)}.`;
  } else {
    nextLine = `Next: save ${formatNaira(saver.weeklyAmount)} a week and you'll reach it by ${finishMonth(saver.months)}.`;
  }
  document.getElementById('celebrate-next').textContent = nextLine;

  // Start the bar empty, show the screen, then fill it.
  // The short wait lets the browser draw the empty bar first,
  // so the CSS transition has something to grow from.
  const bar = document.getElementById('celebrate-bar');
  const fill = document.getElementById('celebrate-bar-fill');
  setBar(bar, fill, 0);
  showScreen('screen-celebrate');

  setTimeout(function () {
    setBar(bar, fill, percent);
  }, 300);
}


// ---------- Testing tools ----------

// Wipes the notebook and reloads the page, so everything starts fresh.
// Type startOver() in the Console, or open the page with ?test on the end
// of the address to see a "Start over (testing)" button.
function startOver() {
  try {
    localStorage.removeItem(storageKey);
  } catch (problem) {
    console.log('Could not clear progress:', problem);
  }
  window.location.reload();
}

const startOverButton = document.getElementById('start-over');
startOverButton.addEventListener('click', startOver);

const testTimer = document.getElementById('test-timer');

if (testMode) {
  startOverButton.hidden = false;
  document.body.classList.add('testing');
}

// Works out how long it took to name the dream, from the first tap on
// "Start my first goal" to a goal that passes the checks.
// Only the first time counts, so going Back and changing it doesn't.
function recordDreamTime() {
  if (saver.dreamSeconds === 0 && saver.startedAt > 0) {
    saver.dreamSeconds = Math.round((Date.now() - saver.startedAt) / 1000);
    console.log(`Dream named in ${saver.dreamSeconds} seconds (target: about 90)`);
  }
  showTestTimer();
}

// In testing mode, shows the time in the bottom left corner
function showTestTimer() {
  if (testMode && saver.dreamSeconds > 0) {
    testTimer.textContent = `Dream named in ${saver.dreamSeconds}s`;
    testTimer.hidden = false;
  }
}


// ---------- Putting the screens back to match saver ----------

// Sets every choice and box on every screen from the saver object.
// Runs when the page opens, so a reload puts everything back.
function restoreScreens() {
  // Screen 2
  pickValue(userTypeChoices, saver.userType);
  whoContinueButton.disabled = (saver.userType === '');

  // Screen 3
  goalNameInput.value = saver.goalName;
  if (saver.goalAmount > 0) {
    goalAmountInput.value = saver.goalAmount;
  } else {
    goalAmountInput.value = '';
  }

  // Screen 4
  pickValue(timeframeChoices, saver.months);

  // Screen 5
  autosaveToggle.checked = saver.autosaveOn;
  pickValue(frequencyChoices, saver.frequency);
  if (saver.frequency === 'weekly') {
    weekdaySelect.value = saver.saveDay;
  } else {
    monthdaySelect.value = saver.saveDay;
  }

  // Screen 6 (the number itself is never saved, so the box stays empty)
  pickValue(idTypeChoices, saver.idType);
  showIdType(saver.idType);
  showVerifiedState();

  // Screens 4, 5 and 7 can only be filled in once there's a goal
  if (saver.goalAmount > 0) {
    fillWeeklyScreen();
    updateAutosave();
    fillFirstSaveScreen();
  }

  showTestTimer();
}


// ---------- Money and date helpers ----------
// You can try these in the Console, for example: calculateWeekly(250000, 6)

// How many weeks are in a number of months.
// A year has 52 weeks and 12 months, so each month is 52 ÷ 12 weeks.
// 3 months = 13 weeks, 6 months = 26 weeks, 12 months = 52 weeks.
function weeksIn(months) {
  return months * 52 / 12;
}

// How much to save each week, in whole naira, rounded UP so the
// user never ends up short. calculateWeekly(250000, 6) gives 9616.
function calculateWeekly(amount, months) {
  const weeks = weeksIn(months);
  return Math.ceil(amount / weeks);
}

// Shows an amount the Arkly way: naira sign, no space, commas, no kobo.
// formatNaira(5000) gives "₦5,000". formatNaira(1250000) gives "₦1,250,000".
function formatNaira(amount) {
  const withCommas = amount.toLocaleString('en-NG', { maximumFractionDigits: 0 });
  return `₦${withCommas}`;
}

// Naira to kobo, as a whole number. Math.round tidies the tiny errors
// computers make with decimals: 1.15 * 100 is 114.99999999999999, not 115.
// nairaToKobo(1000) gives 100000.
function nairaToKobo(naira) {
  return Math.round(naira * 100);
}

// Kobo back to naira, for showing on screen. koboToNaira(100000) gives 1000.
function koboToNaira(kobo) {
  return kobo / 100;
}

// The month and year the goal is reached, if saving starts today.
// finishMonth(6) on 21 November 2026 gives "May 2027".
function finishMonth(months) {
  const finishDate = new Date();
  finishDate.setDate(finishDate.getDate() + weeksIn(months) * 7);
  return finishDate.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
}


// ---------- When the page opens ----------
// This runs last, once everything above is ready.

loadProgress();
restoreScreens();

if (saver.currentScreen === 'screen-celebrate') {
  showCelebration();
} else if (saver.currentScreen !== 'screen-welcome') {
  showScreen(saver.currentScreen);
}
