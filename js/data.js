const STORAGE_KEYS = {
    products: "products",
    productsVersion: "productsVersion",
    cart: "cart",
    users: "users",
    orders: "orders",
    wishlist: "wishlist",
    routine: "routine",
    currentUser: "currentUser"
};

const categories = ["Sữa rửa mặt", "Nước tẩy trang", "Dầu tẩy trang", "Toner", "Serum", "Kem dưỡng", "Kem chống nắng", "Mặt nạ"];
const skinTypes = ["Da dầu", "Da khô", "Da hỗn hợp", "Da nhạy cảm", "Da thường"];
const concerns = ["Mụn", "Thâm mụn", "Dầu thừa", "Lỗ chân lông to", "Da thiếu ẩm", "Da xỉn màu", "Lão hóa", "Da nhạy cảm"];
const brands = ["La Roche Posay", "CeraVe", "Bioderma", "Anua", "Skin1004", "The Ordinary", "Cosrx", "Simple"];

const blogs = [
    { id: 1, title: "Retinol là gì?", tag: "Hoạt chất", excerpt: "Cách dùng retinol cho người mới bắt đầu mà vẫn hạn chế kích ứng.", image: "images/products/retinol.jpg" },
    { id: 2, title: "Niacinamide là gì?", tag: "Hoạt chất", excerpt: "Thành phần hỗ trợ giảm dầu, đều màu da và củng cố hàng rào bảo vệ.", image: "images/products/serum.jpg" },
    { id: 3, title: "Cách chăm sóc da dầu", tag: "Loại da", excerpt: "Routine gọn nhẹ giúp làm sạch dầu thừa nhưng không làm da mất nước.", image: "images/products/cleanser.jpg" },
    { id: 4, title: "Routine cho da mụn", tag: "Routine", excerpt: "Các bước cơ bản: làm sạch, treatment đúng mức, dưỡng ẩm và chống nắng.", image: "images/products/da_mun.jpg" },
    { id: 5, title: "Routine cho da nhạy cảm", tag: "Routine", excerpt: "Ưu tiên phục hồi, thành phần dịu nhẹ và thử sản phẩm từng bước.", image: "images/products/da_nhay_cam.jpeg" }
];

function createProduct(id, name, brand, category, price, rating, skinType, concernsList, ingredients, volume, origin, usage, image) {
    return {
        id,
        name,
        brand,
        category,
        price,
        rating,
        skinType,
        concerns: concernsList,
        ingredients,
        volume,
        origin,
        usage,
        image,
        description: `${name} phù hợp cho ${skinType.join(", ").toLowerCase()}, hỗ trợ ${concernsList.join(", ").toLowerCase()}.`
    };
}

const sampleProducts = [
    createProduct(1, "La Roche Posay Effaclar Gel", "La Roche Posay", "Sữa rửa mặt", 335000, 4.9, ["Da dầu", "Da hỗn hợp"], ["Mụn", "Dầu thừa"], ["Zinc PCA", "Thermal Water"], "400ml", "Pháp", "Dùng sáng và tối, massage 30 giây rồi rửa sạch.", "images/products/Srm_La_roche_Posay_Effeclar_Gel.png"),
    createProduct(2, "CeraVe Hydrating Cleanser", "CeraVe", "Sữa rửa mặt", 315000, 4.8, ["Da khô", "Da nhạy cảm"], ["Da thiếu ẩm", "Da nhạy cảm"], ["Ceramide", "Hyaluronic Acid"], "236ml", "Mỹ", "Dùng trên da ẩm, rửa lại bằng nước.", "images/products/CeraVe_Hydrating_Cleanser.jpg"),
    createProduct(3, "Simple Refreshing Facial Wash", "Simple", "Sữa rửa mặt", 145000, 4.6, ["Da thường", "Da nhạy cảm"], ["Da nhạy cảm"], ["Pro-vitamin B5", "Vitamin E"], "150ml", "Anh", "Dùng 1-2 lần mỗi ngày.", "images/products/Simple_Refreshing_Facial_Wash.jpg"),
    createProduct(4, "Bioderma Sensibio H2O", "Bioderma", "Nước tẩy trang", 395000, 4.9, ["Da nhạy cảm", "Da thường"], ["Da nhạy cảm"], ["Micelle", "Cucumber Extract"], "500ml", "Pháp", "Thấm bông cotton và lau nhẹ mặt, mắt, môi.", "images/products/Bioderma_Sensibio_H2O.jpg"),
    createProduct(5, "La Roche Posay Micellar Ultra", "La Roche Posay", "Nước tẩy trang", 365000, 4.7, ["Da dầu", "Da nhạy cảm"], ["Dầu thừa", "Da nhạy cảm"], ["Glycerin", "Thermal Water"], "400ml", "Pháp", "Dùng bước đầu tiên trong routine buổi tối.", "images/products/Micellar.png"),
    createProduct(6, "Anua Heartleaf Pore Control Oil", "Anua", "Dầu tẩy trang", 420000, 4.8, ["Da dầu", "Da hỗn hợp"], ["Mụn", "Lỗ chân lông to"], ["Heartleaf", "Jojoba Oil"], "200ml", "Hàn Quốc", "Massage trên da khô, nhũ hóa với nước rồi rửa sạch.", "images/products/Anua_Heartleaf_Pore_Control_Oil.jpg"),
    createProduct(7, "Skin1004 Madagascar Cleansing Oil", "Skin1004", "Dầu tẩy trang", 410000, 4.7, ["Da thường", "Da nhạy cảm"], ["Da nhạy cảm", "Dầu thừa"], ["Centella Asiatica", "Sunflower Oil"], "200ml", "Hàn Quốc", "Dùng buổi tối trước sữa rửa mặt.", "images/products/skin1004_oil.jpg"),
    createProduct(8, "Anua Heartleaf 77 Toner", "Anua", "Toner", 390000, 4.9, ["Da dầu", "Da nhạy cảm"], ["Mụn", "Da nhạy cảm"], ["Heartleaf 77%", "Betaine"], "250ml", "Hàn Quốc", "Vỗ nhẹ sau rửa mặt hoặc dùng lotion mask.", "images/products/Anua_Heartleaf_77_Toner.png"),
    createProduct(9, "Cosrx AHA/BHA Clarifying Toner", "Cosrx", "Toner", 289000, 4.6, ["Da dầu", "Da hỗn hợp"], ["Mụn", "Lỗ chân lông to"], ["AHA", "BHA"], "150ml", "Hàn Quốc", "Xịt hoặc thấm bông 2-3 lần/tuần vào buổi tối.", "images/products/Cosrx_AHA_BHA_Clarifying_Toner.jpg"),
    createProduct(10, "The Ordinary Niacinamide 10% + Zinc", "The Ordinary", "Serum", 295000, 4.8, ["Da dầu", "Da hỗn hợp"], ["Dầu thừa", "Lỗ chân lông to", "Thâm mụn"], ["Niacinamide", "Zinc PCA"], "30ml", "Canada", "Dùng sau toner, trước kem dưỡng.", "images/products/serum.jpg"),
    createProduct(11, "The Ordinary Hyaluronic Acid 2% + B5", "The Ordinary", "Serum", 310000, 4.7, ["Da khô", "Da thường"], ["Da thiếu ẩm", "Lão hóa"], ["Hyaluronic Acid", "Vitamin B5"], "30ml", "Canada", "Dùng trên nền da hơi ẩm sáng và tối.", "images/products/serum.jpg"),
    createProduct(12, "Skin1004 Centella Ampoule", "Skin1004", "Serum", 360000, 4.8, ["Da nhạy cảm", "Da dầu"], ["Mụn", "Da nhạy cảm"], ["Centella Asiatica"], "55ml", "Hàn Quốc", "Dùng 2-3 giọt sau toner.", "images/products/skin1004_sersum_centella.jpg"),
    createProduct(13, "Cosrx Advanced Snail 96 Essence", "Cosrx", "Serum", 330000, 4.7, ["Da khô", "Da hỗn hợp"], ["Da thiếu ẩm", "Thâm mụn"], ["Snail Mucin", "Betaine"], "100ml", "Hàn Quốc", "Thoa sau toner, vỗ nhẹ đến khi thấm.", "images/products/serum.jpg"),
    createProduct(14, "CeraVe Moisturizing Cream", "CeraVe", "Kem dưỡng", 420000, 4.9, ["Da khô", "Da nhạy cảm"], ["Da thiếu ẩm", "Da nhạy cảm"], ["Ceramide", "Hyaluronic Acid"], "340g", "Mỹ", "Dùng cuối routine sáng/tối.", "images/products/cream.jpg"),
    createProduct(15, "La Roche Posay Cicaplast Baume B5", "La Roche Posay", "Kem dưỡng", 345000, 4.9, ["Da nhạy cảm", "Da khô"], ["Da nhạy cảm", "Da thiếu ẩm"], ["Panthenol", "Madecassoside"], "40ml", "Pháp", "Thoa vùng da khô, yếu hoặc kích ứng.", "images/products/cream.jpg"),
    createProduct(16, "Simple Hydrating Light Moisturiser", "Simple", "Kem dưỡng", 165000, 4.5, ["Da thường", "Da hỗn hợp"], ["Da thiếu ẩm"], ["Glycerin", "Vitamin B5"], "125ml", "Anh", "Dùng sáng và tối sau serum.", "images/products/cream.jpg"),
    createProduct(17, "La Roche Posay Anthelios UVMune", "La Roche Posay", "Kem chống nắng", 475000, 4.8, ["Da dầu", "Da nhạy cảm"], ["Dầu thừa", "Da nhạy cảm"], ["Mexoryl 400", "Netlock"], "50ml", "Pháp", "Dùng lượng 2 ngón tay mỗi sáng, thoa lại sau 2-3 giờ.", "images/products/cream.jpg"),
    createProduct(18, "Skin1004 Hyalu-Cica Sun Serum", "Skin1004", "Kem chống nắng", 390000, 4.7, ["Da khô", "Da nhạy cảm"], ["Da thiếu ẩm", "Da nhạy cảm"], ["Centella", "Hyaluronic Acid"], "50ml", "Hàn Quốc", "Dùng bước cuối routine buổi sáng.", "images/products/cream.jpg"),
    createProduct(19, "Bioderma Sebium Pore Refiner", "Bioderma", "Kem dưỡng", 395000, 4.4, ["Da dầu", "Da hỗn hợp"], ["Dầu thừa", "Lỗ chân lông to"], ["Salicylic Acid", "Silica"], "30ml", "Pháp", "Thoa vùng chữ T hoặc toàn mặt trước chống nắng.", "images/products/cream.jpg"),
    createProduct(20, "Mediheal Tea Tree Sheet Mask", "Cosrx", "Mặt nạ", 35000, 4.5, ["Da dầu", "Da nhạy cảm"], ["Mụn", "Dầu thừa"], ["Tea Tree", "Centella"], "25ml", "Hàn Quốc", "Đắp 10-15 phút, không rửa lại.", "images/products/mediheal_tea_tree_mask.jpg")
];

function normalizeProduct(product) {
    const fallback = sampleProducts.find(item => Number(item.id) === Number(product && product.id)) || sampleProducts[0];
    return {
        ...fallback,
        ...product,
        brand: product && product.brand ? product.brand : fallback.brand || "Rosie Skin",
        category: product && product.category ? product.category : fallback.category || "Serum",
        rating: Number(product && product.rating ? product.rating : fallback.rating || 4.8),
        price: Number(product && product.price ? product.price : fallback.price || 0),
        skinType: product && Array.isArray(product.skinType) ? product.skinType : fallback.skinType,
        concerns: product && Array.isArray(product.concerns) ? product.concerns : fallback.concerns,
        ingredients: product && Array.isArray(product.ingredients) ? product.ingredients : fallback.ingredients,
        image: product && product.image ? product.image : fallback.image || "images/products/cream.svg"
    };
}

function getStorage(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.warn(`Không đọc được LocalStorage key ${key}`, error);
        return fallback;
    }
}

function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function productsSignature() {
    return JSON.stringify(sampleProducts.map(product => ({
        id: product.id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        price: product.price,
        image: product.image,
        rating: product.rating,
        skinType: product.skinType,
        concerns: product.concerns,
        ingredients: product.ingredients,
        volume: product.volume,
        origin: product.origin,
        usage: product.usage
    })));
}

function loadProducts() {
    const saved = getStorage(STORAGE_KEYS.products, null);
    const currentVersion = productsSignature();
    const savedVersion = localStorage.getItem(STORAGE_KEYS.productsVersion);
    const hasValidSchema = Array.isArray(saved) && saved.length >= 20 && saved.every(product => (
        product &&
        categories.includes(product.category) &&
        Array.isArray(product.skinType) &&
        Array.isArray(product.concerns) &&
        Array.isArray(product.ingredients)
    ));

    if (!hasValidSchema || savedVersion !== currentVersion) {
        setStorage(STORAGE_KEYS.products, sampleProducts);
        localStorage.setItem(STORAGE_KEYS.productsVersion, currentVersion);
        return sampleProducts;
    }

    const normalized = saved.map(normalizeProduct);
    setStorage(STORAGE_KEYS.products, normalized);
    localStorage.setItem(STORAGE_KEYS.productsVersion, currentVersion);
    return normalized;
}

function getProductById(productId) {
    return loadProducts().find(product => Number(product.id) === Number(productId));
}

function formatCurrency(value) {
    return Number(value || 0).toLocaleString("vi-VN", { style: "currency", currency: "VND" });
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function validatePhone(phone) {
    return /^(0|\+84)[0-9]{9,10}$/.test(String(phone).replace(/\s/g, ""));
}

function getCart() {
    return getStorage(STORAGE_KEYS.cart, []);
}

function saveCart(cart) {
    setStorage(STORAGE_KEYS.cart, cart);
    updateCartBadge();
}

function getWishlist() {
    return getStorage(STORAGE_KEYS.wishlist, []);
}

function saveWishlist(wishlist) {
    setStorage(STORAGE_KEYS.wishlist, wishlist);
    updateWishlistBadge();
}

function updateCartBadge() {
    const total = getCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    document.querySelectorAll(".cart-count").forEach(item => {
        item.textContent = total;
        item.classList.toggle("d-none", total === 0);
    });
}

function updateWishlistBadge() {
    const total = getWishlist().length;
    document.querySelectorAll(".wishlist-count").forEach(item => {
        item.textContent = total;
        item.classList.toggle("d-none", total === 0);
    });
}

function showAlert(message, type = "success") {
    let holder = document.querySelector(".toast-holder");
    if (!holder) {
        holder = document.createElement("div");
        holder.className = "toast-holder";
        document.body.appendChild(holder);
    }
    const alert = document.createElement("div");
    alert.className = `alert alert-${type} shadow-sm mb-2`;
    alert.textContent = message;
    holder.appendChild(alert);
    setTimeout(() => alert.remove(), 2600);
}

function normalizeProductImage(product, prefix = "") {
    const image = product && product.image ? product.image : "images/products/cream.svg";
    return image.startsWith("http") ? image : `${prefix}${image}`;
}

function getPublicHeaderMarkup() {
    return `
    <header class="site-header">
      <div class="top-strip py-3">
        <div class="container d-flex align-items-center gap-3">
          <a class="brand-logo" href="index.html">
            <img src="images/logo.svg" alt="Rosie Skin logo">
            <span>Rosie Skin</span>
          </a>
          <form id="headerSearchForm" class="header-search d-none d-md-flex flex-grow-1 mx-auto">
            <input class="form-control" type="search" placeholder="Tìm theo da dầu, mụn, niacinamide...">
            <button class="btn btn-pink px-4" type="submit"><i class="bi bi-search"></i></button>
          </form>
          <button class="icon-btn account-trigger" type="button" title="Tài khoản">
            <i class="bi bi-person"></i><span class="auth-label auth-name ms-1"></span>
          </button>
          <a class="icon-btn" href="wishlist.html" title="Wishlist">
            <i class="bi bi-heart"></i><span class="badge cart-badge wishlist-count d-none">0</span>
          </a>
          <a class="icon-btn" href="cart.html" title="Giỏ hàng">
            <i class="bi bi-bag"></i><span class="badge cart-badge cart-count d-none">0</span>
          </a>
          <button class="navbar-toggler d-lg-none border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu" aria-label="Mở menu">
            <i class="bi bi-list fs-2"></i>
          </button>
        </div>
      </div>
      <nav class="navbar navbar-expand-lg main-nav p-0">
        <div class="container">
          <div class="collapse navbar-collapse" id="mainMenu">
            <ul class="navbar-nav">
              <li class="nav-item"><a class="nav-link" href="index.html">Trang chủ</a></li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="products.html" data-bs-toggle="dropdown">Sản phẩm</a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="products.html?category=Sữa rửa mặt">Sữa rửa mặt</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Nước tẩy trang">Nước tẩy trang</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Dầu tẩy trang">Dầu tẩy trang</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Toner">Toner</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Serum">Serum</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Kem dưỡng">Kem dưỡng</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Kem chống nắng">Kem chống nắng</a></li>
                  <li><a class="dropdown-item" href="products.html?category=Mặt nạ">Mặt nạ</a></li>
                </ul>
              </li>
              <li class="nav-item"><a class="nav-link" href="routine-builder.html">Routine Skincare</a></li>
              <li class="nav-item"><a class="nav-link" href="skin-quiz.html">Tư vấn da</a></li>
              <li class="nav-item"><a class="nav-link" href="blog.html">Kiến thức làm đẹp</a></li>
              <li class="nav-item"><a class="nav-link" href="products.html">Khuyến mãi</a></li>
              <li class="nav-item"><a class="nav-link" href="contact.html">Liên hệ</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>`;
}

function renderSharedHeader() {
    if (window.location.pathname.includes("/admin/")) return;
    const currentHeader = document.querySelector("header");
    if (!currentHeader) {
        document.body.insertAdjacentHTML("afterbegin", getPublicHeaderMarkup());
        return;
    }
    currentHeader.outerHTML = getPublicHeaderMarkup();
}

function markActiveNavLink() {
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav .nav-link").forEach(link => {
        const href = link.getAttribute("href") || "";
        const target = href.split("?")[0].split("#")[0];
        link.classList.toggle("active", target === page || (page === "" && target === "index.html"));
    });
}

function bindSharedHeaderSearch() {
    const form = document.getElementById("headerSearchForm");
    if (!form || form.dataset.bound === "true") return;
    form.dataset.bound = "true";
    form.addEventListener("submit", event => {
        event.preventDefault();
        const input = form.querySelector("input");
        const keyword = input ? input.value.trim() : "";
        window.location.href = `products.html?search=${encodeURIComponent(keyword)}`;
    });
}

function addFloatingBackButton() {
    const isAdmin = window.location.pathname.includes("/admin/");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    if (isAdmin && currentPage === "dashboard.html") return;
    if (!isAdmin && currentPage === "index.html") return;
    if (document.querySelector(".floating-back, .admin-back-link")) return;
    const homeUrl = isAdmin ? "dashboard.html" : "index.html";
    const button = document.createElement("button");
    button.className = isAdmin ? "admin-back-link" : "floating-back";
    button.type = "button";
    button.title = "Quay lại";
    button.innerHTML = `<i class="bi bi-arrow-left"></i>`;
    button.addEventListener("click", () => {
        if (window.history.length > 1) window.history.back();
        else window.location.href = homeUrl;
    });
    if (isAdmin) {
        const adminHeader = document.querySelector(".admin-header");
        if (adminHeader) {
            adminHeader.prepend(button);
            adminHeader.classList.add("has-back-link");
            return;
        }
    }
    document.body.appendChild(button);
}

document.addEventListener("DOMContentLoaded", () => {
    renderSharedHeader();
    markActiveNavLink();
    bindSharedHeaderSearch();
    loadProducts();
    updateCartBadge();
    updateWishlistBadge();
    addFloatingBackButton();
});
