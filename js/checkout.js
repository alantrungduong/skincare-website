function renderCheckoutSummary() {
  const summary = document.getElementById("checkoutSummary");
  if (!summary) return;
  const cart = getCart();
  if (!cart.length) {
    summary.innerHTML = `<div class="alert alert-info">Giỏ hàng của bạn đang trống.</div>`;
    return;
  }
  summary.innerHTML = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return "";
    return `<div class="d-flex justify-content-between border-bottom py-2">
      <span>${product.name} × ${item.quantity}</span>
      <strong>${formatCurrency(product.price * item.quantity)}</strong>
    </div>`;
  }).join("") + `<div class="d-flex justify-content-between pt-3 h5"><span>Tổng tiền</span><span class="price">${formatCurrency(calculateCheckoutTotal())}</span></div>`;
}

function calculateCheckoutTotal() {
  return getCart().reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function saveOrder(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const cart = getCart();
  const currentUser = typeof getSavedCurrentUser === "function" ? getSavedCurrentUser() : null;
  if (!cart.length) return showAlert("Giỏ hàng đang trống.", "warning");
  const customer = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    address: form.address.value.trim(),
    note: form.note.value.trim(),
    payment: form.payment.value
  };
  if (!customer.name || !customer.email || !customer.phone || !customer.address) return showAlert("Vui lòng nhập đầy đủ thông tin bắt buộc.", "warning");
  if (!validateEmail(customer.email)) return showAlert("Email không hợp lệ.", "warning");
  if (!validatePhone(customer.phone)) return showAlert("Số điện thoại không hợp lệ.", "warning");

  const order = {
    id: `DH${Date.now()}`,
    customer,
    accountUserId: currentUser ? currentUser.id : null,
    accountEmail: currentUser ? currentUser.email : customer.email,
    items: cart.map(item => ({ ...item, product: getProductById(item.id) })),
    total: calculateCheckoutTotal(),
    status: "Chờ xử lý",
    date: new Date().toLocaleString("vi-VN")
  };
  const orders = getStorage(STORAGE_KEYS.orders, []);
  orders.unshift(order);
  setStorage(STORAGE_KEYS.orders, orders);
  saveCart([]);
  showAlert("Đặt hàng thành công! Đang chuyển về trang chủ.");
  setTimeout(() => window.location.href = "index.html", 1400);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCheckoutSummary();
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) checkoutForm.addEventListener("submit", saveOrder);
});
