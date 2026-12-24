const menuItems = [
  ["Fish","£8.50","fish"],["Sausage (Small)","£1.70","burgers"],["Haggis","£2.80","fish"],["Mince Pattie","£1.70","burgers"],
  ["Battered Burger","£2.80","burgers"],["Black Pudding","£2.80","fish"],["White Pudding","£2.80","fish"],["Red Pudding","£2.80","fish"],
  ["Beef Burger Roll","£3.00","burgers"],["Cheese Burger Roll","£3.20","burgers"],["Chicken Burger Roll","£3.40","burgers"],["Chicken Cheese Burger","£3.40","burgers"],
  ["King Rib","£3.50","burgers"],["Super Porkie (Big sausage)","£2.60","burgers"],["Smoked Sausage","£2.60","burgers"],
  ["Crab Sticks in Batter (8)","£4.50","fish"],["Chicken Nuggets (6)","£3.50","fish"],["Chicken Nuggets (10)","£5.50","fish"],
  ["Chicken ¼ (Breast or leg)","£6.00","fish"],["Scampi (10)","£5.50","fish"],["Panko Coated Squid Rings (6)","£6.50","fish"],
  ["Mozzarella Sticks (6)","£4.20","sides"],["Vegetable Spring Rolls (2)","£4.20","sides"],["Onion Rings (15)","£4.20","sides"],
  ["Tea or Coffee","£2.80","drinks"],["Chips & Cheese","£3.80","sides"],["Chips Salt Chilli","£4.50","sides"],
  ["Chips & Curry Sauce","£3.90","sides"],["Chips & Sweet 'N' Sour Sauce","£4.00","sides"],["Chips Butty","£2.90","sides"],
  ["Battered Mars Bar","£1.30","sides"],["Mushy Peas","£1.20","sides"],["Curry Sauce","£1.50","sides"],
  ["Sweet & Sour Sauce","£1.50","sides"],["Buttered Roll (each)","Confirm price","sides"],["Pickled Egg (each)","Confirm price","sides"],["Pickled Onion (each)","Confirm price","sides"]
];
const grid = document.getElementById("menuGrid");
const search = document.getElementById("menuSearch");
let activeFilter = "all";
function renderMenu(){
  const term = search.value.trim().toLowerCase();
  const filtered = menuItems.filter(([name,price,category]) =>
    (activeFilter === "all" || category === activeFilter) && name.toLowerCase().includes(term)
  );
  grid.innerHTML = filtered.length ? filtered.map(([name,price]) =>
    `<article class="menu-card"><div><h3>${name}</h3></div><span class="menu-price">${price}</span></article>`
  ).join("") : `<div class="empty-state">No menu items match that search. Try another word.</div>`;
}
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if(!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(el => el.classList.toggle("active", el === button));
  renderMenu();
});
search.addEventListener("input", renderMenu);
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); menuToggle.textContent="☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
