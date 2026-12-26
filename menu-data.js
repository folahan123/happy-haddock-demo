// Menu data kept in a JS file so it works on file://, GitHub Pages and offline.
// Change prices or add items here — no rebuild needed.
const MENU_DATA = [
  { name: "Fish", price: 8.50, category: "fish", popular: true },
  { name: "Sausage (Small)", price: 1.70, category: "burgers" },
  { name: "Haggis", price: 2.80, category: "fish", popular: true },
  { name: "Mince Pattie", price: 1.70, category: "burgers" },
  { name: "Battered Burger", price: 2.80, category: "burgers" },
  { name: "Black Pudding", price: 2.80, category: "fish" },
  { name: "White Pudding", price: 2.80, category: "fish" },
  { name: "Red Pudding", price: 2.80, category: "fish" },
  { name: "Beef Burger Roll", price: 3.00, category: "burgers" },
  { name: "Cheese Burger Roll", price: 3.20, category: "burgers" },
  { name: "Chicken Burger Roll", price: 3.40, category: "burgers" },
  { name: "Chicken Cheese Burger", price: 3.40, category: "burgers" },
  { name: "King Rib", price: 3.50, category: "burgers" },
  { name: "Super Porkie (Big sausage)", price: 2.60, category: "burgers" },
  { name: "Smoked Sausage", price: 2.60, category: "burgers" },
  { name: "Crab Sticks in Batter (8)", price: 4.50, category: "fish" },
  { name: "Chicken Nuggets (6)", price: 3.50, category: "fish" },
  { name: "Chicken Nuggets (10)", price: 5.50, category: "fish" },
  { name: "Chicken ¼ (Breast or leg)", price: 6.00, category: "fish" },
  { name: "Scampi (10)", price: 5.50, category: "fish" },
  { name: "Panko Coated Squid Rings (6)", price: 6.50, category: "fish" },
  { name: "Mozzarella Sticks (6)", price: 4.20, category: "sides" },
  { name: "Vegetable Spring Rolls (2)", price: 4.20, category: "sides" },
  { name: "Onion Rings (15)", price: 4.20, category: "sides" },
  { name: "Tea or Coffee", price: 2.80, category: "drinks" },
  { name: "Chips & Cheese", price: 3.80, category: "sides", popular: true },
  { name: "Chips Salt Chilli", price: 4.50, category: "sides" },
  { name: "Chips & Curry Sauce", price: 3.90, category: "sides" },
  { name: "Chips & Sweet 'N' Sour Sauce", price: 4.00, category: "sides" },
  { name: "Chips Butty", price: 2.90, category: "sides" },
  { name: "Battered Mars Bar", price: 1.30, category: "sides", popular: true },
  { name: "Mushy Peas", price: 1.20, category: "sides" },
  { name: "Curry Sauce", price: 1.50, category: "sides" },
  { name: "Sweet & Sour Sauce", price: 1.50, category: "sides" },
  { name: "Buttered Roll (each)", price: null, priceLabel: "Confirm price", category: "sides" },
  { name: "Pickled Egg (each)", price: null, priceLabel: "Confirm price", category: "sides" },
  { name: "Pickled Onion (each)", price: null, priceLabel: "Confirm price", category: "sides" }
];

// Opening hours (0 = Sunday, 1 = Monday ... 6 = Saturday) in UK local time
const OPENING_HOURS = {
  0: [[15.5, 21.5]],                 // Sunday 15:30–21:30
  1: [[11.5, 14], [16, 21.5]],       // Monday
  2: [[11.5, 14], [16, 21.5]],       // Tuesday
  3: [[11.5, 14], [16, 21.5]],       // Wednesday
  4: [[11.5, 14], [16, 21.5]],       // Thursday
  5: [[11.5, 21.5]],                 // Friday
  6: [[11.5, 21.5]]                  // Saturday
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];