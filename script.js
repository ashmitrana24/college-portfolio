// Handle mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
    }
  });
}

// Smooth-ish scroll for older browsers (most modern ones already do this via CSS)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--nav-height"
      ),
      10
    );
    const top =
      target.getBoundingClientRect().top + window.scrollY - (offset + 24);

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

// Highlight active nav link based on scroll position
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

function setActiveLink() {
  const scrollPos = window.scrollY;
  const buffer = 120;

  let currentId = null;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY - buffer;
    if (scrollPos >= sectionTop) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((a) => {
    const hrefId = a.getAttribute("href")?.slice(1);
    if (hrefId && hrefId === currentId) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

// Initialize AOS scroll animations
if (window.AOS) {
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
  });
}

