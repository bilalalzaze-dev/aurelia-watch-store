// Helper function to generate bespoke high-detail luxury watch SVG graphics
function createWatchSVG(caseColor, dialColor, accentColor, strapColor, isChrono = false) {
  const uniqueId = dialColor.replace('#', '') + caseColor.replace('#', '');
  return `
    <svg viewBox="0 0 200 220" width="145" height="160" xmlns="http://w3.org" style="max-width:100%; max-height:100%;">
      <defs>
        <radialGradient id="dialGrad_${uniqueId}" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="${dialColor}" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="${dialColor}"/>
        </radialGradient>
        <linearGradient id="metal_${uniqueId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${caseColor}"/>
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${caseColor}"/>
        </linearGradient>
      </defs>
      <!-- Top & Bottom Straps -->
      <rect x="72" y="8" width="56" height="55" rx="8" fill="${strapColor}"/>
      <rect x="72" y="157" width="56" height="55" rx="8" fill="${strapColor}"/>
      <!-- Strap Stitching / Links -->
      <line x1="78" y1="15" x2="78" y2="55" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <line x1="122" y1="15" x2="122" y2="55" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <line x1="78" y1="165" x2="78" y2="205" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <line x1="122" y1="165" x2="122" y2="205" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <!-- Crown & Pushers -->
      <rect x="163" y="102" width="9" height="16" rx="3" fill="${caseColor}"/>
      ${isChrono ? `<rect x="158" y="76" width="7" height="11" rx="2" transform="rotate(28 158 76)" fill="${caseColor}"/><rect x="158" y="133" width="7" height="11" rx="2" transform="rotate(-28 158 133)" fill="${caseColor}"/>` : ''}
      <!-- Outer Case & Bezel -->
      <circle cx="100" cy="110" r="65" fill="url(#metal_${uniqueId})" stroke="rgba(0,0,0,0.18)" stroke-width="2"/>
      <circle cx="100" cy="110" r="57" fill="url(#dialGrad_${uniqueId})" stroke="${accentColor}" stroke-width="1.5"/>
      <!-- Hour Markers -->
      <line x1="100" y1="58" x2="100" y2="66" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
      <line x1="100" y1="154" x2="100" y2="162" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="110" x2="56" y2="110" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
      <line x1="144" y1="110" x2="152" y2="110" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
      <!-- Chrono Sub-dials -->
      ${isChrono ? `
        <circle cx="80" cy="110" r="13" fill="none" stroke="${accentColor}" stroke-width="1" opacity="0.75"/>
        <circle cx="120" cy="110" r="13" fill="none" stroke="${accentColor}" stroke-width="1" opacity="0.75"/>
        <circle cx="100" cy="132" r="11" fill="none" stroke="${accentColor}" stroke-width="1" opacity="0.75"/>
      ` : ''}
      <!-- Brand Text -->
      <text x="100" y="86" text-anchor="middle" fill="${accentColor}" font-size="7.5" font-weight="800" letter-spacing="1.8" font-family="sans-serif">AURELIA</text>
      <!-- Watch Hands -->
      <line x1="100" y1="110" x2="76" y2="88" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="100" y1="110" x2="132" y2="82" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="100" y1="118" x2="115" y2="142" stroke="${accentColor}" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="100" cy="110" r="4" fill="${accentColor}"/>
    </svg>
  `;
}

// 1. Product Catalog Data with Custom Bespoke Watch Graphics
const products = [
  { id: 1, name: "Midnight Onyx 40mm", category: "Minimalist", price: 189, oldPrice: null, badge: "Best Seller", bg: "#F1F5F9", svg: createWatchSVG("#1E293B", "#0F172A", "#F59E0B", "#1E293B", false), rating: "4.9 (128)", specs: "40mm Matte Black Case • Japanese Quartz • Sapphire Glass • 5ATM Water Resistant" },
  { id: 2, name: "Royal Rose Gold", category: "Chronograph", price: 215, oldPrice: 269, badge: "-20% OFF", bg: "#FEF3C7", svg: createWatchSVG("#D97706", "#1E1B18", "#FCD34D", "#78350F", true), rating: "4.8 (94)", specs: "42mm Rose Gold Steel • Chronograph Stopwatch • Genuine Italian Leather Strap" },
  { id: 3, name: "Nordic Silver Mesh", category: "Minimalist", price: 159, oldPrice: null, badge: "New", bg: "#F8FAFC", svg: createWatchSVG("#94A3B8", "#334155", "#E2E8F0", "#64748B", false), rating: "4.7 (62)", specs: "38mm Ultra-Thin 6mm Case • Milanese Stainless Steel Mesh • Scratch Resistant" },
  { id: 4, name: "Deep Ocean 200M", category: "Diver", price: 279, oldPrice: null, badge: "Pro Diver", bg: "#E0E7FF", svg: createWatchSVG("#CBD5E1", "#1E3A8A", "#38BDF8", "#0F172A", true), rating: "5.0 (210)", specs: "44mm Ceramic Rotating Bezel • Automatic Movement • 200M Professional Waterproof" },
  { id: 5, name: "Carbon Stealth Chrono", category: "Chronograph", price: 245, oldPrice: 290, badge: "Limited", bg: "#E2E8F0", svg: createWatchSVG("#334155", "#090D16", "#EF4444", "#0F172A", true), rating: "4.9 (77)", specs: "43mm Forged Carbon Case • Luminous Hands • Tactical Silicone Strap" },
  { id: 6, name: "Emerald Classic Gold", category: "Minimalist", price: 199, oldPrice: null, badge: "", bg: "#DCFCE7", svg: createWatchSVG("#EAB308", "#064E3B", "#FDE047", "#713F12", false), rating: "4.8 (53)", specs: "40mm Sunburst Emerald Dial • 18K Gold Plated Bezel • Date Window" },
  { id: 7, name: "Heritage Brown Leather", category: "Minimalist", price: 175, oldPrice: 210, badge: "Classic", bg: "#FEF3C7", svg: createWatchSVG("#CBD5E1", "#27272A", "#F59E0B", "#92400E", false), rating: "4.9 (142)", specs: "41mm Polished Silver Case • Handcrafted Saddle Brown Leather • Swiss Movement" },
  { id: 8, name: "Titan Silver Chrono", category: "Chronograph", price: 295, oldPrice: null, badge: "Premium", bg: "#F1F5F9", svg: createWatchSVG("#94A3B8", "#0F172A", "#38BDF8", "#475569", true), rating: "5.0 (89)", specs: "42mm Brushed Titanium Link Bracelet • Tachymeter Bezel • Anti-Reflective Coating" },
  { id: 9, name: "Abyssal Blue Diver", category: "Diver", price: 260, oldPrice: 310, badge: "-15% OFF", bg: "#DBEAFE", svg: createWatchSVG("#64748B", "#172554", "#60A5FA", "#1E3A8A", false), rating: "4.8 (115)", specs: "43mm Deep Blue Sunray Dial • Helium Escape Valve • Super-LumiNova Markers" }
];

// 2. App State (LocalStorage Persistence)
let cart = JSON.parse(localStorage.getItem('aurelia_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aurelia_wish')) || [];
let orders = JSON.parse(localStorage.getItem('aurelia_orders')) || [];
let currentFilter = 'All';
let discountRate = 0;

function saveState() {
  localStorage.setItem('aurelia_cart', JSON.stringify(cart));
  localStorage.setItem('aurelia_wish', JSON.stringify(wishlist));
  localStorage.setItem('aurelia_orders', JSON.stringify(orders));
  updateCounters();
}

function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  toast.innerText = msg;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 2500);
}

// 3. Live Watch Clock in Hero Section
function updateLiveClock() {
  const now = new Date();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const clockEl = document.getElementById('liveClock');
  if (clockEl) clockEl.innerText = `${hrs}:${mins}`;
}
setInterval(updateLiveClock, 1000);
updateLiveClock();

// 4. Filter, Search & Sort Products
function setFilter(category, btnElement) {
  currentFilter = category;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btnElement.classList.add('active');
  renderProducts();
}

function renderProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const sortType = document.getElementById('sortSelect').value;
  const grid = document.getElementById('productsGrid');

  let filtered = products.filter(p => {
    const matchesCat = currentFilter === 'All' || p.category === currentFilter;
    const matchesSearch = p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (sortType === 'low-high') filtered.sort((a, b) => a.price - b.price);
  if (sortType === 'high-low') filtered.sort((a, b) => b.price - a.price);

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">No watches found matching "${query}".</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isWished = wishlist.includes(p.id);
    return `
      <div class="product-card">
        <div>
          <div class="prod-img-box" style="background:${p.bg}" onclick="openProductModal(${p.id})">
            ${p.badge ? `<span class="prod-badge ${p.badge.includes('%') ? 'sale' : ''}">${p.badge}</span>` : ''}
            <button class="wish-heart" onclick="toggleWishlist(event, ${p.id})">${isWished ? '❤️' : '🤍'}</button>
            ${p.svg}
            <span class="quick-view-hint">👁 Quick View</span>
          </div>
          <div class="prod-info">
            <div class="prod-cat">${p.category}</div>
            <div class="prod-title" onclick="openProductModal(${p.id})">${p.name}</div>
            <div class="prod-rating">★ ${p.rating}</div>
          </div>
        </div>
        <div class="prod-info" style="padding-top:0;">
          <div class="prod-bottom">
            <div class="price">$${p.price}.00 ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ''}</div>
            <button class="add-btn" onclick="addToCart(${p.id})">+ Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 5. Wishlist Logic
function toggleWishlist(e, id) {
  e.stopPropagation();
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from Wishlist");
  } else {
    wishlist.push(id);
    showToast("❤️ Saved to Wishlist");
  }
  saveState();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const container = document.getElementById('wishlistContainer');
  if (wishlist.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:48px 16px; color:var(--text-muted);">Your wishlist is empty. Click the heart icon on any watch to save it here!</div>`;
    return;
  }

  container.innerHTML = wishlist.map(id => {
    const p = products.find(item => item.id === id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-icon" style="padding:4px;">${p.svg}</div>
        <div style="flex:1;">
          <div style="font-weight:700; font-size:14px;">${p.name}</div>
          <div style="font-size:13px; color:var(--accent); font-weight:700;">$${p.price}.00</div>
          <div class="qty-controls">
            <button class="add-btn" style="padding:5px 10px; font-size:11px;" onclick="addToCart(${p.id})">Move to Cart</button>
            <button class="remove-btn" onclick="toggleWishlist(event, ${p.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 6. Product Quick View Modal
function openProductModal(id) {
  const p = products.find(item => item.id === id);
  const modal = document.getElementById('productModal');
  document.getElementById('productModalContent').innerHTML = `
    <button class="close-btn" style="position:absolute; top:16px; right:16px; z-index:10;" onclick="closeDrawer('productModal')">✕</button>
    <div style="background:${p.bg}; height:210px; border-radius:14px; display:flex; align-items:center; justify-content:center; margin-bottom:18px;">
      ${p.svg}
    </div>
    <span class="prod-cat">${p.category}</span>
    <h3 style="font-size:22px; font-weight:800; margin:4px 0 8px;">${p.name}</h3>
    <div class="prod-rating">★ ${p.rating} Reviews</div>
    <p style="font-size:14px; color:var(--text-muted); margin-bottom:18px; line-height:1.6;">${p.specs}</p>
    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:16px;">
      <div style="font-size:22px; font-weight:800;">$${p.price}.00</div>
      <button class="btn-gold" onclick="addToCart(${p.id}); closeDrawer('productModal');">Add to Cart</button>
    </div>
  `;
  modal.classList.add('open');
}

// 7. Cart & Promo Code Logic
function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const prod = products.find(p => p.id === id);
    cart.push({ ...prod, qty: 1 });
  }
  saveState();
  renderCart();
  showToast("✓ Added to shopping cart");
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveState();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveState();
  renderCart();
  showToast("Item removed from cart");
}

function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'VIP20') {
    discountRate = 0.20;
    renderCart();
    showToast("🎉 20% VIP Discount Applied!");
  } else {
    discountRate = 0;
    renderCart();
    showToast("❌ Invalid promo code (Try: VIP20)");
  }
}

function calculateCartTotal() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Math.round(subtotal * (1 - discountRate));
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotal');
  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:48px 16px; color:var(--text-muted);">Your cart is empty.<br><br><button class="tab active" onclick="closeDrawer('cartDrawer')">Browse Watches</button></div>`;
    totalEl.innerText = "$0.00";
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon" style="padding:4px;">${item.svg}</div>
      <div style="flex:1;">
        <div style="font-weight:700; font-size:14px;">${item.name}</div>
        <div style="font-size:13px; color:var(--accent); font-weight:700;">$${item.price * item.qty}.00</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span style="font-size:13px; font-weight:700; min-width:18px; text-align:center;">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');

  const finalTotal = calculateCartTotal();
  totalEl.innerText = discountRate > 0 ? `$${finalTotal}.00 (20% OFF)` : `$${finalTotal}.00`;
}

// 8. Checkout & Orders Management
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }
  document.getElementById('checkoutTotal').innerText = `$${calculateCartTotal()}.00`;
  closeDrawer('cartDrawer');
  document.getElementById('checkoutModal').classList.add('open');
}

function submitOrder(e) {
  e.preventDefault();
  const name = document.getElementById('custName').value;
  const address = document.getElementById('custAddress').value;
  const payment = document.getElementById('custPayment').value;
  const total = calculateCartTotal();

  const newOrder = {
    id: 'AUR-' + Math.floor(1000 + Math.random() * 9000),
    customer: name,
    address: address,
    payment: payment,
    items: [...cart],
    total: total,
    status: 'Confirmed',
    date: new Date().toLocaleDateString()
  };

  orders.unshift(newOrder);
  cart = [];
  discountRate = 0;
  saveState();
  renderCart();
  renderOrders();
  closeDrawer('checkoutModal');
  openDrawer('ordersDrawer');
  showToast(`🎉 Order #${newOrder.id} Placed!`);
}

function cancelOrder(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = 'Cancelled';
    saveState();
    renderOrders();
    showToast(`Order #${orderId} cancelled`);
  }
}

function renderOrders() {
  const container = document.getElementById('ordersContainer');
  if (orders.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:48px 16px; color:var(--text-muted);">No orders placed yet.</div>`;
    return;
  }

  container.innerHTML = orders.map(o => `
    <div class="order-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-weight:800; font-size:14px;">Order #${o.id}</span>
        <span class="status-pill ${o.status === 'Confirmed' ? 'status-active' : 'status-cancelled'}">${o.status}</span>
      </div>
      <div style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">
        <strong>Customer:</strong> ${o.customer} • ${o.date}<br>
        <strong>Shipping:</strong> ${o.address}<br>
        <strong>Items:</strong> ${o.items.map(i => `${i.name} (x${i.qty})`).join(', ')}
      </div>
      <div style="display:flex; justify-content:space-between; font-weight:800; font-size:14px; border-top:1px solid var(--border); padding-top:8px;">
        <span>Total Paid (${o.payment}):</span>
        <span>$${o.total}.00</span>
      </div>
      ${o.status === 'Confirmed' ? `<button class="cancel-order-btn" onclick="cancelOrder('${o.id}')">Cancel Order</button>` : ''}
    </div>
  `).join('');
}

// 9. Drawers, Modals & Counters
function openDrawer(id) {
  if (id === 'cartDrawer') renderCart();
  if (id === 'wishlistDrawer') renderWishlist();
  if (id === 'ordersDrawer') renderOrders();
  document.getElementById(id).classList.add('open');
}

function closeDrawer(id) {
  document.getElementById(id).classList.remove('open');
}

function closeOnBackdrop(e, id) {
  if (e.target.id === id) closeDrawer(id);
}

function updateCounters() {
  document.getElementById('cartCount').innerText = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('wishCount').innerText = wishlist.length;
  document.getElementById('ordersCount').innerText = orders.length;
}

// Initialize App
renderProducts();
updateCounters();
