const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;

function applyTheme(theme) {
  const isLight = theme === 'light';
  root.dataset.theme = isLight ? 'light' : 'dark';
  themeButton.textContent = isLight ? 'Dark' : 'Light';
  themeButton.setAttribute('aria-pressed', String(isLight));
  themeButton.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
}

const savedTheme = localStorage.getItem('preferred-theme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
applyTheme(savedTheme || preferredTheme);

themeButton.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem('preferred-theme', nextTheme);
});

document.querySelector('#year').textContent = new Date().getFullYear();
