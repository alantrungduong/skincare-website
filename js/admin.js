const adminStatuses = ["Chờ xử lý", "Đang giao", "Hoàn thành", "Đã hủy"];

function money(value) {
    return formatCurrency(value);
}

function renderDashboard() {
    const root = document.getElementById("dashboardStats");
    if (!root) return;

    const products = loadProducts();
    const orders = getStorage(STORAGE_KEYS.orders, []);
    const users = getStorage(STORAGE_KEYS.users, []);
    const revenue = orders.filter(order => order.status !== "Đã hủy").reduce((sum, order) => sum + Number(order.total || 0), 0);

    const stats = [
        ["Tổng sản phẩm", products.length, "bi-box-seam", "SKU skincare"],
        ["Tổng đơn hàng", orders.length, "bi-receipt", "Đơn đã ghi nhận"],
        ["Tổng tài khoản", users.length, "bi-people", "Khách hàng"],
        ["Tổng doanh thu", money(revenue), "bi-cash-coin", "Không tính đơn hủy"]
    ];

    root.innerHTML = stats.map(([label, value, icon, note]) => `
    <div class="col-md-6 col-xl-3">
      <div class="card stat-card h-100">
        <div class="card-body d-flex align-items-center justify-content-between gap-3">
          <div>
            <p class="text-muted mb-1">${label}</p>
            <h3 class="mb-1">${value}</h3>
            <span class="small text-muted">${note}</span>
          </div>
          <div class="stat-icon"><i class="bi ${icon}"></i></div>
        </div>
      </div>
    </div>`).join("");

    renderLatestOrders();
    renderOrderStatusSummary();
}

function renderLatestOrders() {
    const table = document.getElementById("latestOrders");
    if (!table) return;
    const orders = getStorage(STORAGE_KEYS.orders, []).slice(0, 6);
    table.innerHTML = orders.length ? orders.map(order => `
    <tr>
      <td class="fw-bold text-danger">${order.id}</td>
      <td>${order.customer.name}</td>
      <td class="price">${money(order.total)}</td>
      <td><span class="badge bg-pink-soft">${order.status}</span></td>
      <td>${order.date}</td>
    </tr>
  `).join("") : `<tr><td colspan="5" class="text-center text-muted py-4">Chưa có đơn hàng.</td></tr>`;
}

function renderOrderStatusSummary() {
    const root = document.getElementById("orderStatusSummary");
    if (!root) return;
    const orders = getStorage(STORAGE_KEYS.orders, []);
    const total = Math.max(orders.length, 1);
    root.innerHTML = adminStatuses.map(status => {
        const count = orders.filter(order => order.status === status).length;
        const percent = Math.round((count / total) * 100);
        return `
      <div class="status-item">
        <div class="status-row"><span>${status}</span><strong>${count}</strong></div>
        <div class="status-bar"><span style="width:${percent}%"></span></div>
      </div>`;
    }).join("");
}

function renderAdminProducts() {
    const table = document.getElementById("adminProductsTable");
    if (!table) return;
    const products = loadProducts();
    table.innerHTML = products.map(product => `
    <tr>
      <td>${product.id}</td>
      <td><img src="../${product.image}" alt="${product.name}"></td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${money(product.price)}</td>
      <td>${product.rating}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary edit-product-btn" data-id="${product.id}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger delete-product-btn" data-id="${product.id}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>`).join("");
}

function resetProductForm() {
    const form = document.getElementById("productAdminForm");
    if (!form) return;
    form.reset();
    form.id.value = "";
    document.getElementById("productFormTitle").textContent = "Thêm sản phẩm";
}

function addAdminProduct(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const products = loadProducts();
    const id = form.id.value ? Number(form.id.value) : Date.now();
    const product = {
        id,
        name: form.name.value.trim(),
        brand: form.brand ? form.brand.value : "Rosie Skin",
        category: form.category.value,
        price: Number(form.price.value),
        image: form.image.value.trim() || "images/products/Bioderma_Sebium_Pore_Refiner.jpg",
        rating: Number(form.rating.value),
        description: form.description.value.trim(),
        skinType: (form.skinType ? form.skinType.value : "Da thường").split(",").map(item => item.trim()).filter(Boolean),
        concerns: (form.concerns ? form.concerns.value : "Da thiếu ẩm").split(",").map(item => item.trim()).filter(Boolean),
        ingredients: (form.ingredients ? form.ingredients.value : "Glycerin").split(",").map(item => item.trim()).filter(Boolean),
        volume: form.volume ? form.volume.value : "50ml",
        origin: form.origin ? form.origin.value : "Việt Nam",
        usage: form.usage ? form.usage.value : "Dùng theo hướng dẫn trên bao bì."
    };

    if (!product.name || !product.category || !product.price || !product.description) {
        return showAlert("Vui lòng nhập đủ thông tin sản phẩm.", "warning");
    }

    const index = products.findIndex(item => Number(item.id) === id);
    if (index >= 0) products[index] = product;
    else products.unshift(product);
    setStorage(STORAGE_KEYS.products, products);
    renderAdminProducts();
    resetProductForm();
    showAlert(index >= 0 ? "Đã cập nhật sản phẩm." : "Đã thêm sản phẩm.");
}

function editAdminProduct(productId) {
    const product = getProductById(productId);
    const form = document.getElementById("productAdminForm");
    if (!product || !form) return;
    form.id.value = product.id;
    form.name.value = product.name;
    if (form.brand) form.brand.value = product.brand || "";
    form.category.value = product.category;
    form.price.value = product.price;
    form.image.value = product.image;
    form.rating.value = product.rating;
    form.description.value = product.description;
    if (form.skinType) form.skinType.value = (product.skinType || []).join(", ");
    if (form.concerns) form.concerns.value = (product.concerns || []).join(", ");
    if (form.ingredients) form.ingredients.value = (product.ingredients || []).join(", ");
    if (form.volume) form.volume.value = product.volume || "";
    if (form.origin) form.origin.value = product.origin || "";
    if (form.usage) form.usage.value = product.usage || "";
    document.getElementById("productFormTitle").textContent = "Sửa sản phẩm";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteAdminProduct(productId) {
    if (!confirm("Xóa sản phẩm này?")) return;
    setStorage(STORAGE_KEYS.products, loadProducts().filter(product => Number(product.id) !== Number(productId)));
    renderAdminProducts();
    showAlert("Đã xóa sản phẩm.");
}

function renderAdminOrders() {
    const table = document.getElementById("adminOrdersTable");
    if (!table) return;
    const orders = getStorage(STORAGE_KEYS.orders, []);
    table.innerHTML = orders.length ? orders.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.customer.name}</td>
      <td>${order.customer.email}</td>
      <td>${order.customer.phone}</td>
      <td>${order.customer.address}</td>
      <td>${money(order.total)}</td>
      <td>
        <select class="form-select form-select-sm order-status" data-id="${order.id}">
          ${adminStatuses.map(status => `<option ${status === order.status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </td>
      <td>${order.date}</td>
    </tr>`).join("") : `<tr><td colspan="8" class="text-center text-muted">Chưa có đơn hàng.</td></tr>`;
}

function updateOrderStatus(orderId, status) {
  const orders = getStorage(STORAGE_KEYS.orders, []);
  const order = orders.find(item => item.id === orderId);
  if (!order) return;
  order.status = status;
  setStorage(STORAGE_KEYS.orders, orders);
  showAlert("Đã cập nhật trạng thái đơn hàng.");
  renderDashboard();
}

function renderAdminUsers() {
  const table = document.getElementById("adminUsersTable");
  if (!table) return;
  const users = getStorage(STORAGE_KEYS.users, []);
  table.innerHTML = users.length ? users.map(user => `
    <tr>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.role || "Khách hàng"}</td>
      <td><button class="btn btn-sm btn-outline-danger delete-user-btn" data-id="${user.id}"><i class="bi bi-trash"></i></button></td>
    </tr>`).join("") : `<tr><td colspan="4" class="text-center text-muted">Chưa có tài khoản.</td></tr>`;
}

function renderSimpleAdminList(targetId, values, label) {
  const table = document.getElementById(targetId);
  if (!table) return;
  table.innerHTML = values.map((value, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${value}</td>
      <td><span class="badge bg-pink-soft">Đang hiển thị</span></td>
    </tr>`).join("") || `<tr><td colspan="3" class="text-center text-muted">Chưa có ${label}.</td></tr>`;
}

function renderAdminBlogs() {
  const table = document.getElementById("adminBlogsTable");
  if (!table) return;
  table.innerHTML = blogs.map(post => `
    <tr><td>${post.id}</td><td>${post.title}</td><td>${post.tag}</td><td>${post.excerpt}</td></tr>
  `).join("");
}

function deleteAdminUser(userId) {
  setStorage(STORAGE_KEYS.users, getStorage(STORAGE_KEYS.users, []).filter(user => Number(user.id) !== Number(userId)));
  renderAdminUsers();
  showAlert("Đã xóa tài khoản.");
}

document.addEventListener("click", event => {
  const edit = event.target.closest(".edit-product-btn");
  if (edit) editAdminProduct(edit.dataset.id);
  const del = event.target.closest(".delete-product-btn");
  if (del) deleteAdminProduct(del.dataset.id);
  const delUser = event.target.closest(".delete-user-btn");
  if (delUser) deleteAdminUser(delUser.dataset.id);
  const reset = event.target.closest(".reset-product-form");
  if (reset) resetProductForm();
});

document.addEventListener("change", event => {
  const status = event.target.closest(".order-status");
  if (status) updateOrderStatus(status.dataset.id, status.value);
});

document.addEventListener("DOMContentLoaded", () => {
  renderDashboard();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminUsers();
  renderAdminBlogs();
  renderSimpleAdminList("adminBrandsTable", brands, "thương hiệu");
  renderSimpleAdminList("adminSkinTypesTable", skinTypes, "loại da");
  renderSimpleAdminList("adminConcernsTable", concerns, "vấn đề da");
  const productAdminForm = document.getElementById("productAdminForm");
  if (productAdminForm) productAdminForm.addEventListener("submit", addAdminProduct);
});
