/**
 * AI Project Portfolio — Experiment 1
 * Intelligent Web Designing (01AL0501)
 * Vanilla JavaScript (ES6+): theme, navigation, filters, typed role,
 * canvas network, scroll reveal, scroll-spy, and copy-email.
 */

const THEME_KEY = "portfolio-theme";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Theme ---------- */
const themeToggle = document.querySelector("#theme-toggle");

const getPreferredTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const nextMode = theme === "light" ? "dark" : "light";
  themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
};

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "light" ? "dark" : "light");
});

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector("#nav-toggle");
const siteNav = document.querySelector("#site-nav");

const setMenuOpen = (isOpen) => {
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
};

navToggle.addEventListener("click", () => {
  setMenuOpen(!siteNav.classList.contains("is-open"));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

/* ---------- Project filters ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const filterEmpty = document.querySelector("#filter-empty");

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
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    filterProjects(button.dataset.filter);
  });
});

/* ---------- Typed role line ---------- */
const ROLES = [
  "AI/ML Engineer",
  "Research Student",
  "Head of Artificial Intelligence at DeoDap",
  "Undergraduate AI Researcher",
];

const typedEl = document.querySelector("#typed-role");

const startTypedRole = () => {
  if (!typedEl || reduceMotion) {
    if (typedEl) {
      typedEl.textContent = ROLES.join(" · ");
    }
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = ROLES[roleIndex];
    if (!deleting) {
      charIndex += 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        window.setTimeout(tick, 1800);
        return;
      }
      window.setTimeout(tick, 55);
      return;
    }

    charIndex -= 1;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      window.setTimeout(tick, 280);
      return;
    }
    window.setTimeout(tick, 32);
  };

  tick();
};

startTypedRole();

/* ---------- Scroll reveal ---------- */
const revealItems = document.querySelectorAll("[data-reveal]");

if (reduceMotion) {
  revealItems.forEach((el) => el.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Scroll-spy ---------- */
const sectionIds = ["about", "experience", "projects", "research", "skills", "contact"];
const navLinks = [...siteNav.querySelectorAll("a")];

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
  });
};

const updateSpy = () => {
  if (window.scrollY < 120) {
    navLinks.forEach((link) => link.classList.remove("is-active"));
    return;
  }
  const marker = window.scrollY + 120;
  let current = sectionIds[0];
  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section && section.offsetTop <= marker) {
      current = id;
    }
  });
  setActiveLink(current);
};

updateSpy();
window.addEventListener("scroll", updateSpy, { passive: true });

/* ---------- Copy email ---------- */
const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");

const announce = (message) => {
  if (copyStatus) {
    copyStatus.textContent = message;
  }
};

const copyEmail = async () => {
  const email = copyButton?.dataset.email || "kagravat39@gmail.com";
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    announce("Email address copied.");
  } catch (error) {
    announce("Could not copy automatically. The address is kagravat39@gmail.com.");
  }
};

if (copyButton) {
  copyButton.addEventListener("click", copyEmail);
}

/* ---------- Neural-network canvas ---------- */
const canvas = document.querySelector("#net-canvas");
const hero = document.querySelector(".hero");

const startNetwork = () => {
  if (!canvas || !hero || reduceMotion || typeof canvas.getContext !== "function") {
    if (canvas) {
      canvas.hidden = true;
    }
    return;
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  const nodes = [];
  let width = 0;
  let height = 0;
  let running = false;
  let frame = 0;
  let visible = true;

  const countForSize = () => {
    const area = width * height;
    return Math.max(18, Math.min(42, Math.round(area / 28000)));
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    nodes.length = 0;
    const count = countForSize();
    for (let i = 0; i < count; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.8,
      });
    }
  };

  const strokeColor = () => {
    const dark = document.documentElement.getAttribute("data-theme") !== "light";
    return dark ? [34, 211, 238] : [14, 116, 144];
  };

  const draw = () => {
    if (!running) {
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const [r, g, b] = strokeColor();
    const threshold = Math.min(width, height) * 0.22;

    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) {
        node.vx *= -1;
      }
      if (node.y < 0 || node.y > height) {
        node.vy *= -1;
      }
    }

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const c = nodes[j];
        const dx = a.x - c.x;
        const dy = a.y - c.y;
        const dist = Math.hypot(dx, dy);
        if (dist < threshold) {
          const alpha = (1 - dist / threshold) * 0.28;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }
      }
    }

    nodes.forEach((node) => {
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.7)`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();
    });

    frame = window.requestAnimationFrame(draw);
  };

  const play = () => {
    if (!running && visible && !document.hidden) {
      running = true;
      frame = window.requestAnimationFrame(draw);
    }
  };

  const pause = () => {
    running = false;
    window.cancelAnimationFrame(frame);
  };

  resize();
  play();

  window.addEventListener("resize", () => {
    resize();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pause();
    } else {
      play();
    }
  });

  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        play();
      } else {
        pause();
      }
    });
    heroObserver.observe(hero);
  }
};

startNetwork();
