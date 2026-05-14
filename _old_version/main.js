const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const prefersReducedMotion = window.matchMedia?.(
  "(prefers-reduced-motion: reduce)",
)?.matches;

const hero = document.querySelector("[data-hero]");
const parallax = document.querySelector("[data-parallax]");
const magnetics = Array.from(document.querySelectorAll("[data-magnetic]"));

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

let mouseX = 0.5;
let mouseY = 0.5;
let hasMouse = false;

function updateMouse(e) {
  hasMouse = true;
  mouseX = e.clientX / window.innerWidth;
  mouseY = e.clientY / window.innerHeight;
}

window.addEventListener("mousemove", updateMouse, { passive: true });
window.addEventListener(
  "touchmove",
  (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    updateMouse({ clientX: t.clientX, clientY: t.clientY });
  },
  { passive: true },
);

let raf = 0;
let px = 0.5;
let py = 0.5;

function tick() {
  raf = requestAnimationFrame(tick);

  const t = prefersReducedMotion ? 1 : 0.08;
  px = lerp(px, mouseX, t);
  py = lerp(py, mouseY, t);

  if (parallax && hero) {
    const dx = (px - 0.5) * 2;
    const dy = (py - 0.5) * 2;
    parallax.style.setProperty("--px", String(dx));
    parallax.style.setProperty("--py", String(dy));
  }

  // Magnetic text hover removed per request
}

tick();

window.addEventListener("visibilitychange", () => {
  const hidden = document.visibilityState === "hidden";
  if (hidden && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  } else if (!hidden && !raf) {
    tick();
  }
});

// Tabs
const tabsRoot = document.querySelector("[data-tabs]");
if (tabsRoot) {
  const tabButtons = Array.from(tabsRoot.querySelectorAll("[data-tab]"));
  const panels = Array.from(tabsRoot.querySelectorAll("[data-panel]"));

  function setActive(id) {
    for (const b of tabButtons) {
      const active = b.getAttribute("data-tab") === id;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    }
    for (const p of panels) {
      const active = p.getAttribute("data-panel") === id;
      p.classList.toggle("is-active", active);
      p.toggleAttribute("hidden", !active);
    }
  }

  for (const b of tabButtons) {
    b.addEventListener("click", () => setActive(b.getAttribute("data-tab")));
  }

  // Ensure non-active panels are hidden on load.
  const initial = tabButtons.find((b) => b.classList.contains("is-active"))?.getAttribute("data-tab") || "p1";
  setActive(initial);
}

