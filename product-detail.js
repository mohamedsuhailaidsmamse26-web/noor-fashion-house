const pdParams = new URLSearchParams(window.location.search);
const productId = pdParams.get("id");
const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

let selectedColor = product.colors[0].name;
let selectedSize = null;
let qty = 1;

// ===== TITLE / PRICE / TEXT =====
document.title = product.name + " | NOOR FASHION HOUSE";
document.getElementById("pdTitle").textContent = product.name;
document.getElementById("pdDesc").textContent = product.description;
document.getElementById("pdFabric").textContent = product.fabric;

function renderPrice(){
  const priceEl = document.getElementById("pdPrice");
  if (product.salePrice){
    priceEl.innerHTML = `<span class="old">${formatPrice(product.price)}</span><span class="sale">${formatPrice(product.salePrice)}</span>`;
  } else {
    priceEl.innerHTML = `<span>${formatPrice(product.price)}</span>`;
  }
}
renderPrice();

// ===== IMAGES =====
const mainImg = document.getElementById("mainImg");
const thumbRow = document.getElementById("thumbRow");
mainImg.src = product.images[0];
mainImg.alt = product.name;
product.images.forEach((img, i) => {
  const t = document.createElement("img");
  t.src = img;
  if (i === 0) t.classList.add("active");
  t.addEventListener("click", () => {
    mainImg.style.opacity = 0;
    setTimeout(() => { mainImg.src = img; mainImg.style.opacity = 1; }, 150);
    thumbRow.querySelectorAll("img").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
  });
  thumbRow.appendChild(t);
});

// ===== COLOUR SWATCHES =====
const colorSwatches = document.getElementById("colorSwatches");
const colorNameEl = document.getElementById("colorName");
colorNameEl.textContent = selectedColor;
product.colors.forEach((c, i) => {
  const sw = document.createElement("div");
  sw.className = "pd-swatch" + (i === 0 ? " active" : "");
  sw.style.background = c.hex;
  sw.addEventListener("click", () => {
    selectedColor = c.name;
    colorNameEl.textContent = c.name;
    colorSwatches.querySelectorAll(".pd-swatch").forEach(x => x.classList.remove("active"));
    sw.classList.add("active");
  });
  colorSwatches.appendChild(sw);
});

// ===== SIZE BUTTONS =====
const sizeButtons = document.getElementById("sizeButtons");
product.sizes.forEach(s => {
  const btn = document.createElement("div");
  btn.className = "pd-size-btn";
  btn.textContent = s;
  btn.addEventListener("click", () => {
    selectedSize = s;
    sizeButtons.querySelectorAll(".pd-size-btn").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
  });
  sizeButtons.appendChild(btn);
});

// ===== QUANTITY =====
const qtyVal = document.getElementById("qtyVal");
document.getElementById("qtyPlus").addEventListener("click", () => { qty++; qtyVal.textContent = qty; });
document.getElementById("qtyMinus").addEventListener("click", () => { if (qty > 1){ qty--; qtyVal.textContent = qty; } });

// ===== ADD TO CART =====
document.getElementById("addToCartBtn").addEventListener("click", () => {
  if (!selectedSize){
    document.getElementById("addedMsg").textContent = "Please select a size.";
    return;
  }
  addToCart(product.id, selectedColor, selectedSize, qty);
  document.getElementById("addedMsg").textContent = "Added to your bag.";
});

// ===== WISHLIST =====
const pdWishBtn = document.getElementById("pdWishBtn");
if (getWishlist().includes(product.id)) pdWishBtn.classList.add("active");
pdWishBtn.addEventListener("click", () => {
  toggleWishlist(product.id);
  pdWishBtn.classList.toggle("active");
});

// ===== SIZE GUIDE MODAL =====
const sizeGuideModal = document.getElementById("sizeGuideModal");
document.getElementById("openSizeGuide").addEventListener("click", () => sizeGuideModal.classList.add("open"));
document.getElementById("closeSizeGuide").addEventListener("click", () => sizeGuideModal.classList.remove("open"));

// ===== RELATED PRODUCTS =====
const relatedTrack = document.getElementById("relatedTrack");
PRODUCTS.filter(p => p.category === product.category && p.id !== product.id)
  .slice(0, 6)
  .forEach(p => relatedTrack.appendChild(buildProductCard(p)));