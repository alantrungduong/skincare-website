function renderProductDetail() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product = getProductById(id) || loadProducts()[0];
  const related = loadProducts()
    .filter(item => item.id !== product.id && (item.category === product.category || item.concerns.some(concern => product.concerns.includes(concern))))
    .slice(0, 4);

  root.innerHTML = `
    <section class="row g-4 align-items-start">
      <div class="col-lg-5"><img src="${normalizeProductImage(product)}" class="img-fluid rounded-3 bg-white shadow-sm" alt="${product.name}"></div>
      <article class="col-lg-7">
        <span class="badge bg-pink-soft mb-2">${product.brand}</span>
        <h1 class="section-title">${product.name}</h1>
        <div class="rating mb-2">${"★".repeat(Math.round(product.rating))}<span class="text-muted ms-1">${product.rating}</span></div>
        <p class="price h3">${formatCurrency(product.price)}</p>
        <p>${product.description}</p>
        <div class="row g-3 my-3">
          <div class="col-md-6"><div class="info-tile"><strong>Loại da phù hợp</strong><br>${product.skinType.join(", ")}</div></div>
          <div class="col-md-6"><div class="info-tile"><strong>Vấn đề da hỗ trợ</strong><br>${product.concerns.join(", ")}</div></div>
          <div class="col-md-6"><div class="info-tile"><strong>Thành phần nổi bật</strong><br>${product.ingredients.join(", ")}</div></div>
          <div class="col-md-6"><div class="info-tile"><strong>Xuất xứ / dung tích</strong><br>${product.origin} · ${product.volume}</div></div>
        </div>
        <h2 class="h5">Hướng dẫn sử dụng</h2>
        <p>${product.usage}</p>
        <div class="d-flex gap-2">
          <button class="btn btn-pink add-cart-btn" data-id="${product.id}"><i class="bi bi-bag-plus me-1"></i>Thêm vào giỏ</button>
          <button class="btn btn-soft wishlist-btn" data-id="${product.id}"><i class="bi bi-heart me-1"></i>Wishlist</button>
        </div>
      </article>
    </section>
    <section class="mt-5">
      <h2 class="section-title h3">Sản phẩm liên quan</h2>
      <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">${related.map(productCard).join("")}</div>
    </section>`;
}

document.addEventListener("DOMContentLoaded", renderProductDetail);
