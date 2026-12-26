# ⌚ AURELIA | Interactive Luxury Watch E-Commerce Storefront

A modern, fully responsive, and interactive luxury watch e-commerce web application built with **modular HTML5, CSS3, and Vanilla JavaScript**. Designed with a clean architecture, zero external dependencies, and persistent state management using `LocalStorage`.

🔗 **Live Demo:** https://bilalalzaze-dev.github.io/aurelia-watch-store/

---

## ✨ Key Features

- **🛍️ Dynamic Product Catalog:** Displays 9 luxury timepieces with custom bespoke vector graphics (SVG), pricing, ratings, and discount badges.
- **🔍 Live Search & Multi-Filter:** Instant search by watch name or category, paired with category tabs (*All, Chronograph, Minimalist, Diver*) and price sorting (*Low to High, High to Low*).
- **👁️ Product Quick View Modal:** Interactive modal displaying detailed watch specifications, water resistance, and movement details.
- **🛒 Slide-Over Shopping Cart:** Real-time quantity controls (`+` / `-`), item removal, automatic subtotal calculation, and **Promo Code support** (try code `VIP20` for a 20% discount).
- **❤️ Persistent Wishlist:** Save and manage favorite timepieces across browser sessions.
- **📦 Checkout & Order Management:** Complete checkout workflow generating unique order IDs (`#AUR-XXXX`), order history tracking, and one-click **Order Cancellation**.
- **📱 100% Responsive Design:** Seamlessly adapts to desktop, tablet, and mobile screens.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structure and accessible modals/drawers.
- **CSS3:** Custom CSS variables, CSS Grid, Flexbox, smooth animations, and responsive media queries.
- **Vanilla JavaScript (ES6+):** Modular DOM manipulation, state management, and `LocalStorage` persistence.

---

## 📂 Project Structure

```text
aurelia-watch-store/
├── index.html      # Main HTML structure & UI layout
├── style.css       # Styling, responsive rules & animations
├── app.js          # Interactive store logic, cart & order management
└── README.md       # Project documentation
