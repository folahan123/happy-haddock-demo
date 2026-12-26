/* =========================================================
   HAPPY HADDOCK — INTERACTIVE SCRIPT
   Works on GitHub Pages, localhost and file://
   ========================================================= */

const grid = document.getElementById("menuGrid");
const search = document.getElementById("menuSearch");
const filters = document.getElementById("filters");

let activeFilter = "all";
let sortMode = "default";
let slip = {}; // { itemName: qty }

const safeText = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

/* ---------- Formatting helpers ---------- */
function formatPrice(item) {
  if (typeof item.price === "number") return "£" + item.price.toFixed(2);
  return item.priceLabel || "Confirm price";
}

/* ---------- Menu render ---------- */
function renderMenu() {
  if (!grid) return;

  const term = (search?.value || "").trim().toLowerCase();

  let items = MENU_DATA.filter((item) => {
    const matchFilter = activeFilter === "all" || item.category === activeFilter;
    const matchTerm =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term);
    return matchFilter && matchTerm;
  });

  if (sortMode === "price-asc") {
    items = [...items].sort((a, b) => (a.price ?? 999) - (b.price ?? 999));
  } else if (sortMode === "price-desc") {
    items = [...items].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  } else if (sortMode === "name") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    // popular first, then original order
    items = [...items].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
  }

  if (!items.length) {
    grid.innerHTML = `<div class="empty-state">No menu items match “${safeText(term)}”. Try another word or clear the search.</div>`;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const qty = slip[item.name] || 0;
      const canAdd = typeof item.price === "number";
      return `
      <article class="menu-card ${qty > 0 ? "in-slip" : ""}">
        <div class="menu-card-info">
          <h3>${safeText(item.name)} ${item.popular ? '<span class="pop-tag">Popular</span>' : ""}</h3>
          <span class="menu-price">${safeText(formatPrice(item))}</span>
        </div>
        <div class="menu-card-actions">
          ${
            canAdd
              ? `<button type="button" class="add-btn" data-add="${safeText(item.name)}" aria-label="Add ${safeText(item.name)} to order slip">
                   <span>${qty > 0 ? `In slip (${qty})` : "+ Add"}</span>
                 </button>`
              : `<span class="confirm-tag">Ask in shop</span>`
          }
        </div>
      </article>`;
    })
    .join("");
}

/* ---------- Filters ---------- */
if (filters) {
  filters.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    filters.querySelectorAll(".filter").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    renderMenu();
  });
}

if (search) search.addEventListener("input", renderMenu);

/* ---------- Add to order slip ---------- */
if (grid) {
  grid.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-add]");
    if (!btn) return;
    const name = btn.dataset.add;
    slip[name] = (slip[name] || 0) + 1;
    updateSlipCount();
    renderMenu();
    openSlip();
  });
}

function updateSlipCount() {
  const total = Object.values(slip).reduce((a, b) => a + b, 0);
  const badge = document.getElementById("slipCount");
  if (badge) badge.textContent = String(total);
  const stickyBtn = document.getElementById("openSlipBtn");
  if (stickyBtn) stickyBtn.classList.toggle("has-items", total > 0);
}

/* ---------- Slip modal ---------- */
const slipModal = document.getElementById("slipModal");
const slipBody = document.getElementById("slipBody");
const slipTotal = document.getElementById("slipTotal");
const slipFeedback = document.getElementById("slipFeedback");

function renderSlip() {
  if (!slipBody) return;
  const entries = Object.entries(slip).filter(([, qty]) => qty > 0);

  if (!entries.length) {
    slipBody.innerHTML = `<p class="slip-empty">Your order slip is empty. Tap “+ Add” on any menu item to start building your order.</p>`;
    if (slipTotal) slipTotal.textContent = "£0.00";
    return;
  }

  let total = 0;
  slipBody.innerHTML = entries
    .map(([name, qty]) => {
      const item = MENU_DATA.find((m) => m.name === name);
      const price = item?.price ?? 0;
      total += price * qty;
      return `
        <div class="slip-row">
          <div class="slip-row-name">
            <strong>${safeText(name)}</strong>
            <small>${safeText(formatPrice(item))} each</small>
          </div>
          <div class="slip-qty">
            <button type="button" data-dec="${safeText(name)}" aria-label="Remove one ${safeText(name)}">−</button>
            <span>${qty}</span>
            <button type="button" data-inc="${safeText(name)}" aria-label="Add one ${safeText(name)}">+</button>
          </div>
          <div class="slip-line-total">£${(price * qty).toFixed(2)}</div>
        </div>`;
    })
    .join("");

  if (slipTotal) slipTotal.textContent = "£" + total.toFixed(2);
}

if (slipBody) {
  slipBody.addEventListener("click", (event) => {
    const dec = event.target.closest("button[data-dec]");
    const inc = event.target.closest("button[data-inc]");
    if (dec) {
      const name = dec.dataset.dec;
      slip[name] = Math.max(0, (slip[name] || 0) - 1);
      if (!slip[name]) delete slip[name];
    } else if (inc) {
      const name = inc.dataset.inc;
      slip[name] = (slip[name] || 0) + 1;
    } else return;

    updateSlipCount();
    renderSlip();
    renderMenu();
  });
}

function openSlip() {
  if (!slipModal) return;
  renderSlip();
  slipModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeSlip() {
  if (!slipModal) return;
  slipModal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.getElementById("openSlipBtn")?.addEventListener("click", openSlip);
document.getElementById("closeSlipBtn")?.addEventListener("click", closeSlip);

slipModal?.addEventListener("click", (e) => {
  if (e.target === slipModal) closeSlip();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && slipModal && !slipModal.hidden) closeSlip();
});

document.getElementById("clearSlipBtn")?.addEventListener("click", () => {
  slip = {};
  updateSlipCount();
  renderSlip();
  renderMenu();
  if (slipFeedback) slipFeedback.textContent = "Slip cleared.";
});

/* ---------- Copy slip text ---------- */
document.getElementById("copySlipBtn")?.addEventListener("click", async () => {
  const entries = Object.entries(slip).filter(([, qty]) => qty > 0);
  if (!entries.length) {
    if (slipFeedback) slipFeedback.textContent = "Add something to your slip first.";
    return;
  }
  const lines = ["Order for Happy Haddock (65 Junction Road, Kirkwall):"];
  let total = 0;
  entries.forEach(([name, qty]) => {
    const item = MENU_DATA.find((m) => m.name === name);
    const price = item?.price ?? 0;
    total += price * qty;
    lines.push(`• ${qty} × ${name} — £${(price * qty).toFixed(2)}`);
  });
  lines.push(`Estimated total: £${total.toFixed(2)}`);
  lines.push("Please confirm availability and total when I call.");

  const text = lines.join("\n");
  try {
    await navigator.clipboard.writeText(text);
    if (slipFeedback) slipFeedback.textContent = "Order copied! Paste it into a text or read it over the phone.";
  } catch {
    // Fallback
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      if (slipFeedback) slipFeedback.textContent = "Order copied!";
    } catch {
      if (slipFeedback) slipFeedback.textContent = "Could not copy automatically — please select and copy manually.";
    }
    area.remove();
  }
});

/* ---------- Mobile navigation ---------- */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.textContent = open ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

/* ---------- Live open / closed status (UK time) ---------- */
function getUKTime() {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());

    const map = {};
    parts.forEach((p) => (map[p.type] = p.value));

    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[map.weekday];
    const hour = parseInt(map.hour, 10) % 24;
    const minute = parseInt(map.minute, 10);
    return { day, time: hour + minute / 60 };
  } catch {
    const d = new Date();
    return { day: d.getDay(), time: d.getHours() + d.getMinutes() / 60 };
  }
}

function formatHour(h) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const suffix = hr >= 12 ? "pm" : "am";
  const display = hr % 12 === 0 ? 12 : hr % 12;
  return `${display}${min ? ":" + String(min).padStart(2, "0") : ""} ${suffix}`;
}

function getOpenStatus() {
  if (typeof OPENING_HOURS === "undefined") return { open: false, text: "Call for hours" };

  const { day, time } = getUKTime();
  const today = OPENING_HOURS[day] || [];

  for (const [start, end] of today) {
    if (time >= start && time < end) {
      return { open: true, text: `Open now · until ${formatHour(end)}` };
    }
  }

  // Check next opening slot today
  const nextToday = today.find(([start]) => time < start);
  if (nextToday) {
    return { open: false, text: `Closed · opens ${formatHour(nextToday[0])} today` };
  }

  // Find next open day
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const slots = OPENING_HOURS[d] || [];
    if (slots.length) {
      const label = i === 1 ? "tomorrow" : DAY_NAMES[d];
      return { open: false, text: `Closed · opens ${label} at ${formatHour(slots[0][0])}` };
    }
  }

  return { open: false, text: "Call for hours" };
}

function renderStatus() {
  const pill = document.getElementById("statusPill");
  const statusText = document.getElementById("statusText");
  const heroStatus = document.getElementById("heroStatus");
  if (!pill || !statusText) return;

  const s = getOpenStatus();
  statusText.textContent = s.text;
  pill.classList.toggle("is-open", s.open);
  pill.classList.toggle("is-closed", !s.open);
  if (heroStatus) heroStatus.textContent = s.open ? "Open right now" : "Check hours below";
}

/* ---------- Hours list ---------- */
function renderHours() {
  const container = document.getElementById("hoursList");
  if (!container || typeof OPENING_HOURS === "undefined") return;

  const { day: today } = getUKTime();

  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups = [
    { label: "Monday–Thursday", days: [1, 2, 3, 4], slots: "11:30–14:00<br>16:00–21:30" },
    { label: "Friday–Saturday", days: [5, 6], slots: "11:30–21:30" },
    { label: "Sunday", days: [0], slots: "15:30–21:30" },
  ];

  container.innerHTML = groups
    .map((g) => {
      const isToday = g.days.includes(today);
      return `<p class="${isToday ? "today" : ""}">
        <b>${g.label}${isToday ? ' <span class="today-tag">Today</span>' : ""}</b>
        <span>${g.slots}</span>
      </p>`;
    })
    .join("");
}

/* ---------- Contact form ---------- */
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", async (event) => {
    if (form.action.includes("YOUR_FORM_ID")) {
      event.preventDefault();
      // Fallback: open mailto or show call instruction
      if (formStatus) {
        formStatus.innerHTML =
          'This demo form is not connected yet. Please call <a href="tel:+441856878857"><strong>01856 878857</strong></a> instead.';
      }
      return;
    }

    event.preventDefault();
    if (formStatus) formStatus.textContent = "Sending your message…";

    try {
      const res = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        if (formStatus) formStatus.textContent = "Thanks! Your message has been sent — the team will get back to you.";
      } else {
        if (formStatus) formStatus.textContent = "Something went wrong. Please call 01856 878857.";
      }
    } catch {
      if (formStatus) formStatus.textContent = "Network error. Please call 01856 878857.";
    }
  });
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Boot ---------- */
renderMenu();
renderStatus();
renderHours();
updateSlipCount();
