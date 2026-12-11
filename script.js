// ===================================================
// ENTRY LOADER — particle canvas + percentage + wipe
// ===================================================
const loaderCanvas = document.getElementById("loaderParticles");
const loaderCtx = loaderCanvas?.getContext("2d");
let loaderParticles = [];

function resizeLoaderCanvas(){
  if (!loaderCanvas) return;
  loaderCanvas.width = window.innerWidth;
  loaderCanvas.height = window.innerHeight;
}
resizeLoaderCanvas();
window.addEventListener("resize", resizeLoaderCanvas);

function initLoaderParticles(){
  loaderParticles = [];
  const count = window.innerWidth < 600 ? 40 : 80;
  for (let i = 0; i < count; i++){
    loaderParticles.push({
      x: Math.random() * loaderCanvas.width,
      y: Math.random() * loaderCanvas.height,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      c: Math.random() > 0.5 ? "255,45,120" : "0,240,255"
    });
  }
}
initLoaderParticles();

let loaderRAF;
function animateLoaderParticles(){
  if (!loaderCtx) return;
  loaderCtx.clearRect(0, 0, loaderCanvas.width, loaderCanvas.height);
  loaderParticles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > loaderCanvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > loaderCanvas.height) p.vy *= -1;
    loaderCtx.beginPath();
    loaderCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    loaderCtx.fillStyle = `rgba(${p.c},0.8)`;
    loaderCtx.shadowBlur = 8;
    loaderCtx.shadowColor = `rgba(${p.c},1)`;
    loaderCtx.fill();
  });
  loaderRAF = requestAnimationFrame(animateLoaderParticles);
}
animateLoaderParticles();

window.addEventListener("load", () => {
  const fill = document.getElementById("loaderFill");
  const percentEl = document.getElementById("loaderPercent");
  const loader = document.getElementById("loader");
  let p = 0;
  const t = setInterval(() => {
    p += Math.floor(Math.random() * 8) + 4;
    if (p > 100) p = 100;
    fill.style.width = p + "%";
    percentEl.textContent = p + "%";
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => {
        loader.classList.add("exit");
        setTimeout(() => {
          loader.classList.add("hide");
          cancelAnimationFrame(loaderRAF);
        }, 750);
      }, 300);
    }
  }, 90);
});

// ===================================================
// 3D HERO — Three.js floating glowing particle field
// ===================================================
if (window.THREE && document.getElementById("heroCanvas")) {
  const canvas = document.getElementById("heroCanvas");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Glowing particle field
  const particleCount = window.innerWidth < 600 ? 500 : 1200;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [[1,0.18,0.47],[0,0.94,1],[0.55,0.18,1]];

  for (let i = 0; i < particleCount; i++){
    positions[i*3] = (Math.random() - 0.5) * 60;
    positions[i*3+1] = (Math.random() - 0.5) * 60;
    positions[i*3+2] = (Math.random() - 0.5) * 60;
    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i*3] = col[0]; colors[i*3+1] = col[1]; colors[i*3+2] = col[2];
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.25, vertexColors: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Floating glowing rings (torus) for 3D depth
  const ringGeo = new THREE.TorusGeometry(8, 0.08, 16, 100);
  const ringMatPink = new THREE.MeshBasicMaterial({ color: 0xff2d78, transparent: true, opacity: 0.5 });
  const ringMatCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.4 });
  const ring1 = new THREE.Mesh(ringGeo, ringMatPink);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(12, 0.06, 16, 100), ringMatCyan);
  ring1.position.set(-8, 2, -10);
  ring2.position.set(10, -4, -15);
  ring1.rotation.x = Math.PI / 3;
  ring2.rotation.x = Math.PI / 4;
  scene.add(ring1, ring2);

  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]){
      mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
    }
  });

  function animateHero(){
    particles.rotation.y += 0.0007;
    particles.rotation.x += 0.0002;
    ring1.rotation.z += 0.003;
    ring2.rotation.z -= 0.002;

    camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 2 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animateHero);
  }
  animateHero();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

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
    div.innerHTML = `<img src="${p.images[0]}"><div><h5 style="font-family:var(--font-display);font-size:13px;">${p.name}</h5><span style="font-size:13px;color:var(--cyan);">${formatPrice(p.salePrice || p.price)}</span></div>`;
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

// ===== PRODUCT CARD BUILDER =====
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

// ===== HOMEPAGE RAILS =====
const newTrack = document.getElementById("newArrivalsTrack");
if (newTrack) PRODUCTS.filter(p => p.tags.includes("new")).forEach(p => newTrack.appendChild(buildProductCard(p)));
const trendTrack = document.getElementById("trendingTrack");
if (trendTrack) PRODUCTS.filter(p => p.tags.includes("trending")).forEach(p => trendTrack.appendChild(buildProductCard(p)));

// ===== NEWSLETTER =====
const newsletterForm = document.getElementById("newsletterForm");
newsletterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterMsg").textContent = "Thank you for joining NOOR FASHION HOUSE.";
  newsletterForm.reset();
});

// ===== GSAP SCROLL ANIMATIONS =====
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".hero-title .reveal, .hero-tag.reveal", {
    opacity: 1, y: 0, duration: 1, stagger: 0.15, delay: 1.2, ease: "power3.out"
  });
  gsap.utils.toArray(".intro-line").forEach((el, i) => {
    gsap.from(el, { opacity: 0, y: 20, duration: 1, delay: i * 0.15,
      scrollTrigger: { trigger: ".brand-intro", start: "top 75%" } });
  });
  gsap.utils.toArray(".collection-card").forEach((el, i) => {
    gsap.from(el, { opacity: 0, y: 40, duration: 0.9, delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  gsap.from(".editorial-text > *", { opacity: 0, y: 30, duration: 0.9, stagger: 0.1,
    scrollTrigger: { trigger: ".editorial", start: "top 70%" } });
}