const menu = document.querySelector('.mast');
const toggle = menu.querySelector('.mobile-menu-toggle');
const links = menu.querySelector('.mast-links');
const mobile = window.matchMedia('(max-width: 760px)');

function closeMenu(returnFocus = false) {
  toggle.setAttribute('aria-expanded', 'false');
  if (returnFocus) toggle.focus();
}

toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
  } else {
    toggle.setAttribute('aria-expanded', 'true');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu(true);
  }
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});

links.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobile.matches || !link) return;
  closeMenu();
  const section = document.querySelector(link.hash);
  if (!section) return;
  if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
  section.focus({preventScroll: true});
});

mobile.addEventListener('change', () => closeMenu());
menu.classList.add('menu-ready');

function updateFloatingHeader() {
  menu.classList.toggle('is-scrolled', window.scrollY > 48);
}

window.addEventListener('scroll', updateFloatingHeader, {passive: true});
window.addEventListener('pageshow', updateFloatingHeader);
updateFloatingHeader();

const themeToggle = document.querySelector('.theme-toggle');
const portrait = document.querySelector('.edition-portrait');
const themeLabel = themeToggle.querySelector('.theme-toggle-label');
const themeThumb = themeToggle.querySelector('.theme-toggle-thumb');
const themes = {
  light: { name: 'Light', icon: '☀︎', portrait: 'images/portrait-light.jpg' },
  dark: { name: 'Dark', icon: '☾', portrait: 'images/portrait-dark.jpg' }
};

function applyTheme(next) {
  const other = next === 'light' ? 'dark' : 'light';
  const theme = themes[next];
  document.documentElement.dataset.theme = next;
  themeLabel.textContent = theme.name + ' mode';
  themeThumb.textContent = theme.icon;
  themeToggle.setAttribute('aria-label', theme.name + ' mode. Switch to ' + other + ' mode');
  themeToggle.setAttribute('href', '?theme=' + other + location.hash);
}


const requestedTheme = new URLSearchParams(location.search).get('theme');
if (requestedTheme === 'dark') {
  portrait.src = themes.dark.portrait;
  applyTheme('dark');
}

let changingTheme = false;
themeToggle.addEventListener('click', async event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (changingTheme) return;
  changingTheme = true;

  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  try {
    if (portrait) {
      const preloaded = new Image();
      preloaded.src = themes[next].portrait;
      await preloaded.decode();
      portrait.src = themes[next].portrait;
    }
    applyTheme(next);
  } catch {
    // Retain the current theme and portrait if the alternate photo cannot load.
  } finally {
    changingTheme = false;
  }
});

