/**
 * AI Project Portfolio — Experiment 1
 * Intelligent Web Designing (01AL0501)
 * Vanilla JavaScript (ES6+): mobile navigation, project filters,
 * and a dark/light theme stored in localStorage.
 */


const THEME_KEY = "portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");

const getPreferredTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const nextMode = theme === "light" ? "dark" : "light";
  themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
};

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light");
});

const navToggle = document.querySelector('#nav-toggle');
const siteNav = document.querySelector('#site-nav');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterEmpty = document.querySelector('#filter-empty');

const setMenuOpen = (isOpen) => {
  siteNav.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
};

navToggle.addEventListener('click', () => {
  const willOpen = !siteNav.classList.contains('is-open');
  setMenuOpen(willOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false);
  }
});

const filterProjects = (category) => {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const categories = (card.dataset.category || "").split(/\s+/);
    const isVisible = category === "all" || categories.includes(category);
    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  filterEmpty.hidden = visibleCount !== 0;
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const { filter } = button.dataset;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    filterProjects(filter);
  });
});
