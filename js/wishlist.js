function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return;
  const ids = getWishlist();
  const products = loadProducts().filter(product => ids.includes(Number(product.id)));
  grid.innerHTML = products.length
    ? products.map(product => productCard(product)).join("")
    : `<div class="col-12"><div class="alert alert-info">Wishlist của bạn đang trống.</div><a href="products.html" class="btn btn-pink">Khám phá sản phẩm</a></div>`;
}

document.addEventListener("DOMContentLoaded", renderWishlist);
