function calculateTotal() {
  return getCart().reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const wrapper = document.getElementById("cartContent");
  if (!wrapper) return;
  const cart = getCart();
  if (cart.length === 0) {
    wrapper.innerHTML = `
      <div class="alert alert-info">Giỏ hàng của bạn đang trống</div>
      <a class="btn btn-pink" href="products.html">Tiếp tục mua hàng</a>`;
    return;
  }

  const rows = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return "";
    const lineTotal = product.price * item.quantity;
    return `
      <tr>
        <td><img src="${product.image}" alt="${product.name}" class="cart-img"></td>
        <td class="fw-semibold">${product.name}</td>
        <td>${formatCurrency(product.price)}</td>
        <td>
          <div class="d-inline-flex align-items-center gap-2">
            <button class="btn btn-outline-secondary qty-btn" data-change="-1" data-id="${product.id}">-</button>
            <span class="fw-bold">${item.quantity}</span>
            <button class="btn btn-outline-secondary qty-btn" data-change="1" data-id="${product.id}">+</button>
          </div>
        </td>
        <td class="price">${formatCurrency(lineTotal)}</td>
        <td><button class="btn btn-sm btn-outline-danger remove-cart-btn" data-id="${product.id}">×</button></td>
      </tr>`;
  }).join("");

  wrapper.innerHTML = `
    <div class="table-responsive bg-white rounded-3 shadow-sm">
      <table class="table align-middle mb-0">
        <thead class="table-light"><tr><th>Ảnh</th><th>Sản phẩm</th><th>Giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mt-4">
      <a class="btn btn-soft" href="products.html">Tiếp tục mua hàng</a>
      <div class="text-md-end">
        <p class="h4 mb-3">Tổng tiền: <span class="price">${formatCurrency(calculateTotal())}</span></p>
        <a class="btn btn-pink px-4" href="checkout.html">Đặt hàng</a>
      </div>
    </div>`;
}

function updateQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find(cartItem => Number(cartItem.id) === Number(productId));
  if (!item) return;
  item.quantity += Number(change);
  const nextCart = cart.filter(cartItem => cartItem.quantity > 0);
  saveCart(nextCart);
  renderCart();
}

function removeFromCart(productId) {
  saveCart(getCart().filter(item => Number(item.id) !== Number(productId)));
  renderCart();
}

document.addEventListener("click", event => {
  const qty = event.target.closest(".qty-btn");
  if (qty) updateQuantity(qty.dataset.id, qty.dataset.change);
  const remove = event.target.closest(".remove-cart-btn");
  if (remove) removeFromCart(remove.dataset.id);
});

document.addEventListener("DOMContentLoaded", renderCart);
