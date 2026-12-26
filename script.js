/* ---------- Menu ---------- */
const grid = document.getElementById("menuGrid");
const search = document.getElementById("menuSearch");
const filters = document.getElementById("filters");
let activeFilter = "all";
let menuItems = [];

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function renderMenu() {
  if (!grid) return;
  const term = (search?.value || "").trim().toLowerCase();
  const filtered = menuItems.filter(item =>
    (activeFilter === "all" || item.category === activeFilter) &&
    item.name.toLowerCase().includes(term)
  );

  grid.innerHTML = filtered.length
    ? filtered.map(item => `
        <article class="menu-card">
          <div><h3>${escapeHtml(item.name)}</h3></div>
          <span class="menu-price">${escapeHtml(item.price)}</span>
        </article>`).join("")
    : `<div class="empty-state">No menu items match that search. Try another word.</div>`;
}

async function loadMenu() {
  try {
    const res = await fetch("menu.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Menu request failed");
    menuItems = await res.json();
    renderMenu();
  } catch (err) {
    console.error(err);
    if (grid) {
      grid.innerHTML = `<div class="empty-state">Menu could not be loaded. Please call the restaurant on <a href="tel:+441856878857">01856 878857</a>.</div>`;
    }
  }
}

if (filters) {
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    filters.querySelectorAll(".filter").forEach(el => {
      const isActive = el === button;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-pressed", String(isActive));
    });
    renderMenu();
  });
}

if (search) search.addEventListener("input", renderMenu);

/* ---------- Mobile nav ---------- */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.textContent = open ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Contact form (progressive enhancement) ---------- */
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", async event => {
    // If the action still contains the placeholder, block and warn.
    if (form.action.includes("YOUR_FORM_ID")) {
      event.preventDefault();
      if (status) status.textContent = "Contact form is not connected yet. Please call 01856 878857.";
      return;
    }
    event.preventDefault();
    if (status) status.textContent = "Sending…";

    try {
      const res = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        form.reset();
        if (status) status.textContent = "Thanks — your message has been sent.";
      } else {
        if (status) status.textContent = "Something went wrong. Please call 01856 878857.";
      }
    } catch {
      if (status) status.textContent = "Network error. Please call 01856 878857.";
    }
  });
}

/* ---------- Boot ---------- */
loadMenu();
