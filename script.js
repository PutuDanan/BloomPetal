/* ============================================================
   BloomPetal — script.js
   Smooth animations, slider, form handling, scroll effects
   ============================================================ */

"use strict";

/* ── SCROLL PROGRESS BAR ─────────────────────────────────────── */
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + "%";
}

/* ── NAVBAR SCROLL EFFECT ────────────────────────────────────── */
const navbar = document.getElementById("navbar");

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

/* ── ACTIVE NAV LINK HIGHLIGHT ───────────────────────────────── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  const scrollMid = window.scrollY + window.innerHeight / 2;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollMid >= top && scrollMid < bottom) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + section.id,
        );
      });
    }
  });
}

/* ── HAMBURGER MENU ──────────────────────────────────────────── */
const hamburger = document.getElementById("hamburger");
const navLinksEl = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinksEl.classList.toggle("open");
});

// Close menu on nav link click
navLinksEl.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinksEl.classList.remove("open");
  });
});

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Stop observing once revealed
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  },
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ── TESTIMONIAL SLIDER ──────────────────────────────────────── */
const track = document.getElementById("testimonialTrack");
const cards = document.querySelectorAll(".testimonial-card");
const dotsContainer = document.getElementById("sliderDots");

let index = 0;
const total = cards.length;

/* CREATE DOTS */
cards.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

/* UPDATE */
function updateSlider() {
  track.style.transform = `translateX(-${index * 100}%)`;

  cards.forEach((card) => card.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  cards[index].classList.add("active");
  dots[index].classList.add("active");
}

/* BUTTONS */
document.getElementById("nextBtn").onclick = () => {
  index = (index + 1) % total;
  updateSlider();
};

document.getElementById("prevBtn").onclick = () => {
  index = (index - 1 + total) % total;
  updateSlider();
};

/* AUTO SLIDE */
setInterval(() => {
  index = (index + 1) % total;
  updateSlider();
}, 4000);

/* INIT */
updateSlider();

/* ── CONTACT FORM ────────────────────────────────────────────── */
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector(".btn-primary");
    const btnText = btn.querySelector(".btn-text");

    // Simulate sending
    btnText.textContent = "Sending...";
    btn.style.opacity = "0.75";
    btn.disabled = true;

    await new Promise((r) => setTimeout(r, 1600));

    btn.style.opacity = "1";
    btn.disabled = false;
    btnText.textContent = "Send Message";

    contactForm.reset();
    formSuccess.classList.add("show");
    setTimeout(() => formSuccess.classList.remove("show"), 4000);
  });
}

/* ── HERO PARALLAX ───────────────────────────────────────────── */
const heroImg = document.querySelector(".hero-img");

function updateParallax() {
  if (!heroImg) return;
  const scrollY = window.scrollY;
  const heroH = document.querySelector(".hero").offsetHeight;
  if (scrollY < heroH) {
    const offset = scrollY * 0.35;
    heroImg.style.transform = `scale(1.08) translateY(${offset}px)`;
  }
}

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offsetTop =
        target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  });
});

/* ── ADD TO CART MICRO-INTERACTION ───────────────────────────── */
document.querySelectorAll(".card-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const original = this.textContent;
    this.textContent = "✓ Added!";
    this.style.background = "linear-gradient(135deg, #4ade80, #22c55e)";
    this.style.color = "#fff";
    setTimeout(() => {
      this.textContent = original;
      this.style.background = "";
      this.style.color = "";
    }, 1800);
  });
});

/* ── MAIN SCROLL HANDLER (RAF-based) ─────────────────────────── */
let ticking = false;

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      updateActiveLink();
      updateParallax();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });

/* ── INIT ────────────────────────────────────────────────────── */
(function init() {
  updateNavbar();
  updateScrollProgress();
  updateActiveLink();
})();
