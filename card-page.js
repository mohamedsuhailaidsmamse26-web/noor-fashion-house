function renderCartPage(){
  const cart = getCart();
  const itemsCol = document.getElementById("cpItemsCol");
  const grid = document.getElementById("cpGrid");
  let total = 0;

  if (cart.length === 0){
    grid.innerHTML = `<div class="empty-cart"><p style="color:var(--gray);">Your bag is currently empty.</p><a href="index.html" class="btn-outline">CONTINUE SHOPPING</a></div>`;
    return;
  }

  itemsCol.innerHTML = "";
  cart.forEach((item, idx) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const price = p.salePrice || p.price;
    total += price * item.qty;
    const row = document.createElement("div");
    row.className = "cp-row";
    row.innerHTML = `
      <img src="${p.images[0]}">
      <div class="cp-row-info">
        <h4>${p.name}</h4>
        <div class="cp-row-meta">${item.color} / ${item.size} &nbsp;•&nbsp; ${formatPrice(price)}</div>
        <div class="qty-control">
          <button onclick="changeQtyPage(${idx},-1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQtyPage(${idx},1)">+</button>
          <span class="remove-item" onclick="removeFromCartPage(${idx})">Remove</span>
        </div>
      </div>
      <div>${formatPrice(price * item.qty)}</div>
    `;
    itemsCol.appendChild(row);
  });

  document.getElementById("cpSubtotal").textContent = formatPrice(total);
  document.getElementById("cpTotal").textContent = formatPrice(total);
}

function changeQtyPage(idx, delta){
  changeQty(idx, delta);
  renderCartPage();
}
function removeFromCartPage(idx){
  removeFromCart(idx);
  renderCartPage();
}

renderCartPage();

// ===== CHECKOUT (DEMO) =====
document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (getCart().length === 0) return;

  const orderId = "NOOR" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("orderIdText").textContent = orderId;

  document.getElementById("cpWrap").style.display = "none";
  document.getElementById("orderSuccess").classList.add("show");

  localStorage.removeItem("noor_cart");
  updateCartBadge();
});