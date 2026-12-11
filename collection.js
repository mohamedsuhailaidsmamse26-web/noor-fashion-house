const params = new URLSearchParams(window.location.search);
const cat = params.get("cat") || "new";

const CATEGORY_LABELS = {
  women: "Women's Fashion",
  men: "Men's Fashion",
  kids: "Kids' Fashion",
  new: "New Arrivals",
  trending: "Trending Collection",
  luxury: "Luxury Collection",
  sale: "Sale Collection"
};

document.getElementById("collectionTag").textContent = cat.toUpperCase();
document.getElementById("collectionTitle").textContent = CATEGORY_LABELS[cat] || "Collection";

function getBaseList(){
  if (["new","trending","luxury","sale"].includes(cat)) {
    return PRODUCTS.filter(p => p.tags.includes(cat));
  }
  return PRODUCTS.filter(p => p.category === cat);
}

let currentList = getBaseList();

// Populate size & colour filter options from this category's products
const sizeFilter = document.getElementById("sizeFilter");
const colorFilter = document.getElementById("colorFilter");
const allSizes = [...new Set(currentList.flatMap(p => p.sizes))];
const allColors = [...new Set(currentList.flatMap(p => p.colors.map(c => c.name)))];
allSizes.forEach(s => sizeFilter.innerHTML += `<option value="${s}">${s}</option>`);
allColors.forEach(c => colorFilter.innerHTML += `<option value="${c}">${c}</option>`);

function renderGrid(){
  const grid = document.getElementById("collectionGrid");
  const noResults = document.getElementById("noResults");
  let list = getBaseList();

  const sizeVal = sizeFilter.value;
  const colorVal = colorFilter.value;
  if (sizeVal !== "all") list = list.filter(p => p.sizes.includes(sizeVal));
  if (colorVal !== "all") list = list.filter(p => p.colors.some(c => c.name === colorVal));

  const sortVal = document.getElementById("sortSelect").value;
  if (sortVal === "low") list.sort((a,b) => (a.salePrice||a.price) - (b.salePrice||b.price));
  if (sortVal === "high") list.sort((a,b) => (b.salePrice||b.price) - (a.salePrice||a.price));

  grid.innerHTML = "";
  if (list.length === 0) {
    noResults.style.display = "block";
    return;
  }
  noResults.style.display = "none";
  list.forEach(p => grid.appendChild(buildProductCard(p)));
}

document.getElementById("sortSelect").addEventListener("change", renderGrid);
sizeFilter.addEventListener("change", renderGrid);
colorFilter.addEventListener("change", renderGrid);

renderGrid();