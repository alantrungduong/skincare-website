function productCard(product, relativePrefix = "") {
  const safeProduct = normalizeProduct(product);
  const image = normalizeProductImage(safeProduct, relativePrefix);
  const wished = getWishlist().includes(Number(safeProduct.id));
  return `
    <article class="col">
      <div class="card product-card">
        <a href="${relativePrefix}product-detail.html?id=${safeProduct.id}">
          <img src="${image}" class="card-img-top" alt="${safeProduct.name}" onerror="this.src='${relativePrefix}images/products/cream.svg'">
        </a>
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between gap-2 mb-2">
            <span class="badge text-bg-light">${safeProduct.category}</span>
            <span class="badge rounded-pill bg-pink-soft">${safeProduct.brand}</span>
          </div>
          <h3 class="h6 fw-bold"><a href="${relativePrefix}product-detail.html?id=${safeProduct.id}">${safeProduct.name}</a></h3>
          <p class="small text-muted flex-grow-1">${safeProduct.description}</p>
          <div class="small mb-2"><strong>Loại da:</strong> ${safeProduct.skinType.join(", ")}</div>
          <div class="rating mb-2">${"★".repeat(Math.round(safeProduct.rating))}<span class="text-muted ms-1">${safeProduct.rating}</span></div>
          <div class="d-flex align-items-center justify-content-between gap-2">
            <span class="price">${formatCurrency(safeProduct.price)}</span>
            <div class="btn-group">
              <button class="btn btn-soft btn-sm wishlist-btn" data-id="${safeProduct.id}" title="Yêu thích"><i class="bi ${wished ? "bi-heart-fill" : "bi-heart"}"></i></button>
              <button class="btn btn-pink btn-sm add-cart-btn" data-id="${safeProduct.id}" title="Thêm vào giỏ"><i class="bi bi-bag-plus"></i></button>
            </div>
          </div>
        </div>
      </div>
    </article>`;
}

function renderProducts(products = loadProducts(), targetId = "productGrid", relativePrefix = "") {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  grid.innerHTML = products.length
    ? products.map(product => productCard(product, relativePrefix)).join("")
    : `<div class="col-12"><div class="alert alert-warning">Không tìm thấy sản phẩm phù hợp.</div></div>`;
}

function filterProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const searchInput = document.getElementById("productSearch");
  const categoryFilter = document.getElementById("categoryFilter");
  const skinTypeFilter = document.getElementById("skinTypeFilter");
  const concernFilter = document.getElementById("concernFilter");
  const brandFilter = document.getElementById("brandFilter");
  const sortPrice = document.getElementById("sortPrice");
  const search = (searchInput ? searchInput.value : "").toLowerCase();
  const category = categoryFilter ? categoryFilter.value : "Tất cả";
  const skin = skinTypeFilter ? skinTypeFilter.value : "Tất cả";
  const concern = concernFilter ? concernFilter.value : "Tất cả";
  const brand = brandFilter ? brandFilter.value : "Tất cả";
  const sort = sortPrice ? sortPrice.value : "";

  let products = loadProducts().filter(product => {
    const safeProduct = normalizeProduct(product);
    const haystack = `${safeProduct.name} ${safeProduct.brand} ${safeProduct.category} ${safeProduct.ingredients.join(" ")} ${safeProduct.concerns.join(" ")}`.toLowerCase();
    return haystack.includes(search)
      && (category === "Tất cả" || safeProduct.category === category)
      && (skin === "Tất cả" || safeProduct.skinType.includes(skin))
      && (concern === "Tất cả" || safeProduct.concerns.includes(concern))
      && (brand === "Tất cả" || safeProduct.brand === brand);
  });

  if (sort === "asc") products.sort((a, b) => a.price - b.price);
  if (sort === "desc") products.sort((a, b) => b.price - a.price);
  if (grid.dataset.limit && !search && category === "Tất cả" && skin === "Tất cả" && concern === "Tất cả" && brand === "Tất cả" && !sort) {
    products = products.slice(0, Number(grid.dataset.limit));
  }
  renderProducts(products);
}

function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return showAlert("Không tìm thấy sản phẩm.", "danger");
  const cart = getCart();
  const item = cart.find(cartItem => Number(cartItem.id) === Number(productId));
  if (item) item.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart(cart);
  showAlert("Đã thêm sản phẩm vào giỏ hàng.");
}

function toggleWishlist(productId) {
  const id = Number(productId);
  const wishlist = getWishlist();
  const next = wishlist.includes(id) ? wishlist.filter(item => item !== id) : [...wishlist, id];
  saveWishlist(next);
  filterProducts();
  if (typeof renderWishlist === "function") renderWishlist();
  showAlert(next.includes(id) ? "Đã thêm vào wishlist." : "Đã xóa khỏi wishlist.");
}

function fillSelect(id, values) {
  const select = document.getElementById(id);
  if (!select) return;
  select.innerHTML = `<option>Tất cả</option>${values.map(value => `<option>${value}</option>`).join("")}`;
}

function initHeaderSearch() {
  const form = document.getElementById("headerSearchForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const keyword = form.querySelector("input").value.trim();
    window.location.href = `products.html?search=${encodeURIComponent(keyword)}`;
  });
}

function initProductPage() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  fillSelect("categoryFilter", categories);
  fillSelect("skinTypeFilter", skinTypes);
  fillSelect("concernFilter", concerns);
  fillSelect("brandFilter", brands);

  const params = new URLSearchParams(window.location.search);
  [["search", "productSearch"], ["category", "categoryFilter"], ["skin", "skinTypeFilter"], ["concern", "concernFilter"], ["brand", "brandFilter"]].forEach(([queryKey, elementId]) => {
    const value = params.get(queryKey);
    if (value && document.getElementById(elementId)) document.getElementById(elementId).value = value;
  });

  filterProducts();
  ["productSearch", "categoryFilter", "skinTypeFilter", "concernFilter", "brandFilter", "sortPrice"].forEach(id => {
    const filterElement = document.getElementById(id);
    if (filterElement) {
      filterElement.addEventListener("input", filterProducts);
      filterElement.addEventListener("change", filterProducts);
    }
  });
}

document.addEventListener("click", event => {
  const cartButton = event.target.closest(".add-cart-btn");
  if (cartButton) addToCart(cartButton.dataset.id);
  const wishlistButton = event.target.closest(".wishlist-btn");
  if (wishlistButton) toggleWishlist(wishlistButton.dataset.id);
});

document.addEventListener("DOMContentLoaded", () => {
  initHeaderSearch();
  initProductPage();
  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    showAlert("Cảm ơn bạn, Rosie Skin sẽ phản hồi sớm!");
    event.currentTarget.reset();
  });
});
