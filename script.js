const tripStart = new Date('2026-08-07T08:00:00+05:00');

function updateCountdown() {
  const remaining = Math.max(0, tripStart.getTime() - Date.now());
  const totalMinutes = Math.floor(remaining / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  document.querySelector('[data-count="days"]').textContent = String(days).padStart(2, '0');
  document.querySelector('[data-count="hours"]').textContent = String(hours).padStart(2, '0');
  document.querySelector('[data-count="minutes"]').textContent = String(minutes).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 30000);

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? 'Закрыть' : 'Меню';
});

nav.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Меню';
});

const checklist = [...document.querySelectorAll('[data-checklist] input')];
const progress = document.querySelector('[data-progress]');
const progressText = document.querySelector('[data-progress-text]');
const storageKey = 'meeting-ekb-checklist';

function readChecklist() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function updateProgress() {
  const checked = checklist.filter((item) => item.checked);
  const percent = Math.round((checked.length / checklist.length) * 100);
  progress.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
  localStorage.setItem(storageKey, JSON.stringify(checked.map((item) => item.value)));
}

const saved = readChecklist();
checklist.forEach((item) => {
  item.checked = saved.includes(item.value);
  item.addEventListener('change', updateProgress);
});
updateProgress();
