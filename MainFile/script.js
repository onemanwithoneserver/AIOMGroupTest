const root = document.documentElement;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const dropdown = document.querySelector(".dropdown");
const dropdownButton = document.querySelector(".dropdown-toggle");
const themeButton = document.querySelector(".theme-toggle");
const productTabs = [...document.querySelectorAll(".product-tabs [data-product]")];
const productLinks = [...document.querySelectorAll(".dropdown-menu [data-product]")];
const productPanels = [...document.querySelectorAll(".product-panel")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

root.classList.add("js");

function setMenuOpen(open) {
  navigation.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

function setDropdownOpen(open) {
  dropdown.classList.toggle("open", open);
  dropdownButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!navigation.classList.contains("open"));
});

dropdownButton.addEventListener("click", () => {
  setDropdownOpen(!dropdown.classList.contains("open"));
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) setDropdownOpen(false);
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDropdownOpen(false);
    setMenuOpen(false);
    menuButton.focus();
  }
});

navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  });
});

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(isDark));
}

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("aiom-theme") || "light";
} catch (error) {
  console.warn("Theme preference could not be read from local storage.", error);
}
setTheme(savedTheme === "dark" ? "dark" : "light");

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("aiom-theme", nextTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved to local storage.", error);
  }
});

function showProduct(productId) {
  const matchingPanel = productPanels.find((panel) => panel.id === productId);
  if (!matchingPanel) return;

  productPanels.forEach((panel) => {
    const selected = panel === matchingPanel;
    panel.classList.toggle("is-active", selected);
    panel.hidden = !selected;
  });

  productTabs.forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.product === productId));
  });
}

productTabs.forEach((tab) => {
  tab.addEventListener("click", () => showProduct(tab.dataset.product));
});

productLinks.forEach((link) => {
  link.addEventListener("click", () => showProduct(link.dataset.product));
});

showProduct("pulsenex");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".info-card, .service-card, .stat-card, .value-card, .location-card")
    .forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        const element = entry.target;
        const end = Number(element.dataset.count);
        const suffix = element.dataset.suffix || "";
        if (reducedMotion || !Number.isFinite(end)) {
          element.textContent = `${element.dataset.count}${suffix}`;
          return;
        }

        const duration = 1000;
        let startTime;
        const animate = (time) => {
          startTime ??= time;
          const progress = Math.min((time - startTime) / duration, 1);
          element.textContent = `${Math.round(end * progress)}${suffix}`;
          if (progress < 1) window.requestAnimationFrame(animate);
        };
        window.requestAnimationFrame(animate);
      });
    },
    { threshold: 0.6 },
  );

  document.querySelectorAll("[data-count]").forEach((element) => {
    counterObserver.observe(element);
  });
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
