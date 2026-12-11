// ===== LOADER =====
window.addEventListener("load", () => {
  const fill = document.getElementById("loaderFill");
  const loader = document.getElementById("loader");
  let p = 0;
  const t = setInterval(() => {
    p += 10;
    fill.style.width = p + "%";
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => loader.classList.add("hide"), 300);
    }
  }, 60);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  });
}

// ===== SIDE MENU =====
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");

function openOverlay(el){ el.classList.add("open"); overlay.classList.add("show"); }
function closeAllPanels(){
  sideMenu?.classList.remove("open");
  document.getElementById("searchPanel")?.classList.remove("open");
  overlay.classList.remove("show");
}
menuBtn?.addEventListener("click", () => openOverlay(sideMenu));
closeMenu?.addEventListener("click", closeAllPanels);
overlay?.addEventListener("click", closeAllPanels);

// ===== SEARCH =====
const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchBtn?.addEventListener("click", () => {
  openOverlay(searchPanel);
  setTimeout(() => searchInput?.focus(), 300);
});

searchInput?.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  searchResults.innerHTML = "";
  if (!q) return;
  const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 8);
  matches.forEach(p => {
    const div = document.createElement("div");
    div.className = "search-result-item";
    div.innerHTML = `<img src="${p.images[0]}"><div><h5 style="font-family:var(--font-serif);font-size:15px;">${p.name}</h5><span style="font-size:13px;color:var(--gray);">${formatPrice(p.salePrice || p.price)}</span></div>`;
    div.addEventListener("click", () => { window.location.href = `product.html?id=${p.id}`; });
    searchResults.appendChild(div);
  });
});

// ===== CART (localStorage) =====
function getCart(){ return JSON.parse(localStorage.getItem("noor_cart") || "[]"); }
function saveCart(cart){ localStorage.setItem("noor_cart", JSON.stringify(cart)); updateCartBadge(); }
function getWishlist(){ return JSON.parse(localStorage.getItem("noor_wishlist") || "[]"); }
function saveWishlist(list){ localStorage.setItem("noor_wishlist", JSON.stringify(list)); updateWishBadge(); }

function updateCartBadge(){
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = getCart().reduce((sum,i) => sum + i.qty, 0);
}
function updateWishBadge(){
  const badge = document.getElementById("wishBadge");
  if (badge) badge.textContent = getWishlist().length;
}

function addToCart(id, color, size, qty = 1){
  const cart = getCart();
  const existing = cart.find(i => i.id === id && i.color === color && i.size === size);
  if (existing) existing.qty += qty;
  else cart.push({ id, color, size, qty });
  saveCart(cart);
  renderCartDrawer();
}
function removeFromCart(index){
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartDrawer();
}
function changeQty(index, delta){
  const cart = getCart();
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart(cart);
  renderCartDrawer();
}
function toggleWishlist(id){
  let list = getWishlist();
  if (list.includes(id)) list = list.filter(x => x !== id);
  else list.push(id);
  saveWishlist(list);
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(b => b.classList.toggle("active"));
}

function renderCartDrawer(){
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!container) return;
  const cart = getCart();
  container.innerHTML = "";
  let total = 0;
  if (cart.length === 0){
    container.innerHTML = `<p class="empty-msg">Your bag is empty.</p>`;
  }
  cart.forEach((item, idx) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const price = p.salePrice || p.price;
    total += price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${p.images[0]}">
      <div class="cart-row-info">
        <h5>${p.name}</h5>
        <div class="cart-row-meta">${item.color} / ${item.size}</div>
        <div class="qty-control">
          <button onclick="changeQty(${idx},-1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${idx},1)">+</button>
          <span class="remove-item" onclick="removeFromCart(${idx})">Remove</span>
        </div>
      </div>
      <div>${formatPrice(price * item.qty)}</div>
    `;
    container.appendChild(row);
  });
  if (totalEl) totalEl.textContent = formatPrice(total);
}

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
cartBtn?.addEventListener("click", () => { renderCartDrawer(); cartDrawer.classList.add("open"); });
closeCart?.addEventListener("click", () => cartDrawer.classList.remove("open"));

updateCartBadge();
updateWishBadge();

// ===== PRODUCT CARD BUILDER (used across pages) =====
function buildProductCard(p){
  const price = p.salePrice || p.price;
  const wished = getWishlist().includes(p.id);
  const tag = p.tags.includes("sale") ? "SALE" : (p.tags.includes("new") ? "NEW" : "");
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-card-img">
      ${tag ? `<span class="tag-pill">${tag}</span>` : ""}
      <button class="wish-btn ${wished ? "active" : ""}" data-id="${p.id}">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.2C.5 8.3 2.3 5 6 5c2.1 0 3.6 1.1 6 3.4C14.4 6.1 15.9 5 18 5c3.7 0 5.5 3.3 4 6.8C19.5 16.4 12 21 12 21z"/></svg>
      </button>
      <img src="${p.images[0]}" alt="${p.name}">
    </div>
    <div class="product-card-info">
      <h4>${p.name}</h4>
      <div class="product-card-price">
        ${p.salePrice ? `<span class="old">${formatPrice(p.price)}</span><span class="sale">${formatPrice(p.salePrice)}</span>` : `<span>${formatPrice(p.price)}</span>`}
      </div>
    </div>
  `;
  card.querySelector(".product-card-img").addEventListener("click", () => {
    window.location.href = `product.html?id=${p.id}`;
  });
  card.querySelector(".wish-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWishlist(p.id);
  });
  return card;
}

// ===== HOMEPAGE: NEW ARRIVALS + TRENDING RAILS =====
const newTrack = document.getElementById("newArrivalsTrack");
if (newTrack) {
  PRODUCTS.filter(p => p.tags.includes("new")).forEach(p => newTrack.appendChild(buildProductCard(p)));
}
const trendTrack = document.getElementById("trendingTrack");
if (trendTrack) {
  PRODUCTS.filter(p => p.tags.includes("trending")).forEach(p => trendTrack.appendChild(buildProductCard(p)));
}

// ===== NEWSLETTER =====
const newsletterForm = document.getElementById("newsletterForm");
newsletterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterMsg").textContent = "Thank you for joining NOOR FASHION HOUSE.";
  newsletterForm.reset();
});

// ===== GSAP SCROLL ANIMATIONS =====
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".hero-title .reveal, .hero-tag.reveal", {
    opacity: 1, y: 0, duration: 1, stagger: 0.15, delay: 0.3, ease: "power3.out"
  });
  gsap.utils.toArray(".intro-line").forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 20, duration: 1, delay: i * 0.15,
      scrollTrigger: { trigger: ".brand-intro", start: "top 75%" }
    });
  });
  gsap.utils.toArray(".collection-card").forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 40, duration: 0.9, delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: el, start: "top 90%" }
    });
  });
  gsap.from(".editorial-text > *", {
    opacity: 0, y: 30, duration: 0.9, stagger: 0.1,
    scrollTrigger: { trigger: ".editorial", start: "top 70%" }
  });
}