// Dashboard behaviour (prototype only, fake data).

// 1. Greeting that matches the time of day.
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();
let partOfDay = 'evening';
if (hour < 12) {
  partOfDay = 'morning';
} else if (hour < 17) {
  partOfDay = 'afternoon';
}
greeting.textContent = 'Good ' + partOfDay + ', Ada';

// 2. Eye button hides and shows the balance.
const toggleButton = document.getElementById('toggle-balance');
const balance = document.getElementById('balance-amount');

toggleButton.addEventListener('click', function () {
  const isHidden = toggleButton.getAttribute('aria-pressed') === 'true';
  if (isHidden) {
    balance.textContent = balance.dataset.amount;
    toggleButton.setAttribute('aria-pressed', 'false');
    toggleButton.setAttribute('aria-label', 'Hide balance');
  } else {
    balance.textContent = '₦ • • • • •';
    toggleButton.setAttribute('aria-pressed', 'true');
    toggleButton.setAttribute('aria-label', 'Show balance');
  }
});
