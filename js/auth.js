function renderAuthModal() {
    if (document.getElementById("authOverlay")) return;
    injectAuthStyles();

    document.body.insertAdjacentHTML("beforeend", `
    <div id="authOverlay" class="auth-overlay" aria-hidden="true">
      <div class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <button class="auth-close" type="button" aria-label="Dong">x</button>
        <p class="text-danger fw-bold mb-1">Rosie Skin</p>
        <h2 id="authTitle" class="h4 mb-3">Tài khoản của bạn</h2>

        <div class="auth-switch mb-4" data-auth-view="guestNav">
          <button class="auth-tab active" type="button" data-auth-tab="login">Đăng nhập</button>
          <button class="auth-tab" type="button" data-auth-tab="register">Đăng ký</button>
        </div>

        <form id="loginForm" class="auth-form" data-auth-view="login" novalidate>
          <div class="mb-3">
            <label class="form-label" for="loginEmail">Email</label>
            <input class="form-control" id="loginEmail" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="mb-3">
            <label class="form-label" for="loginPassword">Mật khẩu</label>
            <input class="form-control" id="loginPassword" name="password" type="password" autocomplete="current-password" required>
          </div>
          <div class="form-check mb-3">
            <input class="form-check-input" id="rememberLogin" name="remember" type="checkbox" checked>
            <label class="form-check-label" for="rememberLogin">Ghi nhớ đăng nhập</label>
          </div>
          <button class="btn btn-pink w-100" type="submit">Đăng nhập</button>
          <button class="btn btn-link text-danger w-100 mt-2" type="button" data-auth-tab="register">Chưa có tài khoản? Đăng ký</button>
        </form>

        <form id="registerForm" class="auth-form d-none" data-auth-view="register" novalidate>
          <div class="mb-3">
            <label class="form-label" for="registerName">Họ tên</label>
            <input class="form-control" id="registerName" name="name" autocomplete="name" minlength="2" required>
          </div>
          <div class="mb-3">
            <label class="form-label" for="registerEmail">Email</label>
            <input class="form-control" id="registerEmail" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="mb-3">
            <label class="form-label" for="registerPhone">Số điện thoại</label>
            <input class="form-control" id="registerPhone" name="phone" inputmode="tel" autocomplete="tel" required>
          </div>
          <div class="mb-3">
            <label class="form-label" for="registerPassword">Mật khẩu</label>
            <input class="form-control" id="registerPassword" name="password" type="password" autocomplete="new-password" minlength="6" required>
          </div>
          <div class="mb-3">
            <label class="form-label" for="registerConfirm">Xác nhận mật khẩu</label>
            <input class="form-control" id="registerConfirm" name="confirm" type="password" autocomplete="new-password" required>
          </div>
          <button class="btn btn-pink w-100" type="submit">Đăng ký</button>
        </form>

        <section id="accountPanel" class="auth-form d-none" data-auth-view="account">
          <div class="account-summary mb-3">
            <p class="text-muted mb-1">Đang đăng nhập</p>
            <h3 class="h5 mb-1" id="accountName">Tài khoản</h3>
            <p class="mb-0" id="accountEmail"></p>
          </div>
          <div class="d-grid gap-2">
            <button class="btn btn-soft" type="button" data-auth-action="orders">Theo dõi đơn hàng</button>
            <button class="btn btn-outline-danger" type="button" data-auth-action="logout">Đăng xuất</button>
          </div>
        </section>

        <section id="ordersPanel" class="auth-form d-none" data-auth-view="orders">
          <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
            <h3 class="h5 mb-0">Theo dõi đơn hàng</h3>
            <button class="btn btn-soft btn-sm" type="button" data-auth-action="account">Tài khoản</button>
          </div>
          <div id="orderTrackingList" class="order-tracking-list"></div>
        </section>
      </div>
    </div>`);
}

function injectAuthStyles() {
    if (document.getElementById("authRuntimeStyles")) return;

    const style = document.createElement("style");
    style.id = "authRuntimeStyles";
    style.textContent = `
    #authOverlay {
      position: fixed !important;
      inset: 0 !important;
      z-index: 99999 !important;
      display: none !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 16px !important;
      background: rgba(47, 47, 54, .48) !important;
    }
    #authOverlay.is-open { display: flex !important; }
    #authOverlay .auth-dialog {
      position: relative !important;
      width: min(100%, 480px) !important;
      max-height: calc(100vh - 32px) !important;
      overflow-y: auto !important;
      padding: 24px !important;
      color: #333 !important;
      background: #fffafb !important;
      border: 1px solid #f8d7e5 !important;
      border-radius: 12px !important;
      box-shadow: 0 22px 70px rgba(31, 31, 42, .22) !important;
    }
    #authOverlay .auth-close {
      position: absolute !important;
      top: 12px !important;
      right: 12px !important;
      width: 36px !important;
      height: 36px !important;
      border: 0 !important;
      border-radius: 50% !important;
      color: #e85d93 !important;
      background: #ffe4ef !important;
      font-size: 18px !important;
      line-height: 1 !important;
      cursor: pointer !important;
    }
    #authOverlay .auth-switch {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 4px !important;
      padding: 4px !important;
      margin-bottom: 16px !important;
      background: #ffe4ef !important;
      border-radius: 999px !important;
    }
    #authOverlay .auth-tab {
      min-height: 42px !important;
      border: 0 !important;
      border-radius: 999px !important;
      color: #333 !important;
      background: transparent !important;
      font-weight: 800 !important;
      cursor: pointer !important;
    }
    #authOverlay .auth-tab.active {
      color: #fff !important;
      background: #f58bb4 !important;
    }
    #authOverlay .auth-form { display: block !important; }
    #authOverlay .auth-form.d-none,
    #authOverlay .auth-switch.d-none { display: none !important; }
    #authOverlay label {
      display: block !important;
      margin-bottom: 6px !important;
      color: #333 !important;
      font-weight: 600 !important;
    }
    #authOverlay input.form-control {
      display: block !important;
      width: 100% !important;
      min-height: 44px !important;
      padding: 8px 12px !important;
      color: #333 !important;
      background: #fff !important;
      border: 1px solid #ffd0e2 !important;
      border-radius: 12px !important;
      opacity: 1 !important;
      visibility: visible !important;
    }
    #authOverlay .btn {
      min-height: 42px !important;
      cursor: pointer !important;
    }
    #authOverlay .account-summary,
    #authOverlay .order-card {
      padding: 14px !important;
      background: #fff !important;
      border: 1px solid #f8d7e5 !important;
      border-radius: 10px !important;
    }
    #authOverlay .order-tracking-list {
      display: grid !important;
      gap: 12px !important;
    }
    #authOverlay .order-card-head {
      display: flex !important;
      align-items: flex-start !important;
      justify-content: space-between !important;
      gap: 12px !important;
      margin-bottom: 10px !important;
    }
    #authOverlay .order-status {
      display: inline-flex !important;
      align-items: center !important;
      padding: 4px 10px !important;
      border-radius: 999px !important;
      color: #e85d93 !important;
      background: #ffe4ef !important;
      font-weight: 800 !important;
      white-space: nowrap !important;
    }
    #authOverlay .order-items {
      margin: 0 !important;
      padding-left: 18px !important;
      color: #6f6f7a !important;
    }
  `;
    document.head.appendChild(style);
}

function getUsers() {
    return getStorage(STORAGE_KEYS.users, []);
}

function saveUsers(users) {
    setStorage(STORAGE_KEYS.users, users);
}

function getSavedCurrentUser() {
    const raw = localStorage.getItem(STORAGE_KEYS.currentUser) || sessionStorage.getItem(STORAGE_KEYS.currentUser);
    if (!raw) return null;

    try {
        return JSON.parse(raw);
    } catch (error) {
        localStorage.removeItem(STORAGE_KEYS.currentUser);
        sessionStorage.removeItem(STORAGE_KEYS.currentUser);
        return null;
    }
}

function saveCurrentUser(user, remember = true) {
    const publicUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role || "Khach hang"
    };
    sessionStorage.removeItem(STORAGE_KEYS.currentUser);
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(publicUser));
}

function openAuthModal() {
    renderAuthModal();
    const user = getSavedCurrentUser();
    if (user) {
        renderAccountPanel(user);
        showAuthView("account");
    } else {
        showAuthView("login");
    }

    const overlay = document.getElementById("authOverlay");
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    setTimeout(() => {
        const firstInput = document.querySelector("#authOverlay .auth-form:not(.d-none) input");
        if (firstInput) firstInput.focus();
    }, 0);
}

function closeAuthModal() {
    const overlay = document.getElementById("authOverlay");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
}

function showAuthView(view) {
    document.querySelectorAll("[data-auth-tab]").forEach(button => {
        button.classList.toggle("active", button.dataset.authTab === view);
    });
    document.querySelectorAll("[data-auth-view]").forEach(element => {
        if (element.dataset.authView === "guestNav") {
            element.classList.toggle("d-none", !["login", "register"].includes(view));
            return;
        }
        element.classList.toggle("d-none", element.dataset.authView !== view);
    });
}

async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle) return password;

    const data = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function normalizePhone(phone) {
    return String(phone || "").trim().replace(/[\s.-]+/g, "");
}

function isValidPhone(phone) {
    const compact = normalizePhone(phone);
    return /^(0\d{9}|\+84\d{9}|84\d{9})$/.test(compact);
}

function setFormValidated(form, isValid) {
    form.classList.add("was-validated");
    return isValid;
}

function getField(form, selector) {
    return form.querySelector(selector);
}

async function registerUser(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const nameInput = getField(form, "#registerName");
    const emailInput = getField(form, "#registerEmail");
    const phoneInput = getField(form, "#registerPhone");
    const passwordInput = getField(form, "#registerPassword");
    const confirmInput = getField(form, "#registerConfirm");
    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const phone = normalizePhone(phoneInput.value);
    const password = passwordInput.value;
    const confirm = confirmInput.value;
    const users = getUsers();

    confirmInput.setCustomValidity(password === confirm ? "" : "Mat khau xac nhan chua trung khop.");
    phoneInput.setCustomValidity(isValidPhone(phone) ? "" : "So dien thoai chua hop le.");
    if (!name) return showAlert("Vui long nhap ho ten.", "warning");
    if (!validateEmail(email)) return showAlert("Email khong hop le.", "warning");
    if (!isValidPhone(phone)) return showAlert("So dien thoai khong hop le. Vi du: 0912345678.", "warning");
    if (password.length < 6) return showAlert("Mat khau can toi thieu 6 ky tu.", "warning");
    if (password !== confirm) return showAlert("Mat khau xac nhan chua trung khop.", "warning");
    if (!setFormValidated(form, form.checkValidity())) return showAlert("Vui long kiem tra lai thong tin dang ky.", "warning");
    if (users.some(user => user.email === email)) return showAlert("Email da duoc dang ky.", "danger");

    const user = {
        id: Date.now(),
        name,
        email,
        phone,
        passwordHash: await hashPassword(password),
        role: "Khach hang",
        createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers(users);
    saveCurrentUser(user, true);
    updateAuthState();
    renderAccountPanel(user);
    showAuthView("account");
    form.reset();
    form.classList.remove("was-validated");
    showAlert("Dang ky thanh cong. Tai khoan da duoc luu.");
}

async function loginUser(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const emailInput = getField(form, "#loginEmail");
    const passwordInput = getField(form, "#loginPassword");
    const rememberInput = getField(form, "#rememberLogin");
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!validateEmail(email)) return showAlert("Email khong hop le.", "warning");
    if (!password) return showAlert("Vui long nhap mat khau.", "warning");
    if (!setFormValidated(form, form.checkValidity())) return showAlert("Vui long kiem tra lai thong tin dang nhap.", "warning");

    const passwordHash = await hashPassword(password);
    const user = getUsers().find(item =>
        item.email === email && (item.passwordHash === passwordHash || item.password === password)
    );

    if (!user) return showAlert("Email hoac mat khau chua dung.", "danger");

    if (!user.passwordHash) {
        const users = getUsers().map(item =>
            item.email === email ? {...item, passwordHash, password: undefined } : item
        );
        saveUsers(users);
    }

    saveCurrentUser(user, rememberInput ? rememberInput.checked : true);
    updateAuthState();
    renderAccountPanel(user);
    showAuthView("account");
    form.reset();
    form.classList.remove("was-validated");
    showAlert(`Xin chao ${user.name}!`);
}

function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    sessionStorage.removeItem(STORAGE_KEYS.currentUser);
    updateAuthState();
    closeAuthModal();
    showAlert("Ban da dang xuat.");
}

function updateAuthState() {
    const user = getSavedCurrentUser();
    document.querySelectorAll(".auth-label").forEach(label => {
        label.textContent = user ? user.name : "";
    });
    document.querySelectorAll(".account-trigger").forEach(button => {
        button.title = user ? "Tai khoan" : "Dang nhap";
        button.classList.toggle("has-user", Boolean(user));
    });
}

function renderAccountPanel(user = getSavedCurrentUser()) {
    if (!user) return;
    const name = document.getElementById("accountName");
    const email = document.getElementById("accountEmail");
    if (name) name.textContent = user.name || "Tai khoan";
    if (email) email.textContent = user.email || "";
}

function getOrdersForCurrentUser() {
    const user = getSavedCurrentUser();
    if (!user || !user.email) return [];
    const email = user.email.toLowerCase();
    return getStorage(STORAGE_KEYS.orders, []).filter(order => {
        const accountEmail = String(order.accountEmail || "").toLowerCase();
        const customerEmail = String(order.customer && order.customer.email || "").toLowerCase();
        return accountEmail === email || customerEmail === email;
    });
}

function renderOrderTracking() {
    const root = document.getElementById("orderTrackingList");
    if (!root) return;
    const orders = getOrdersForCurrentUser();
    if (!orders.length) {
        root.innerHTML = `<div class="alert alert-info mb-0">Chua co don hang nao gan voi email tai khoan nay.</div>`;
        return;
    }

    root.innerHTML = orders.map(order => {
                const items = Array.isArray(order.items) ? order.items : [];
                const itemMarkup = items.length ?
                    `<ul class="order-items">${items.map(item => {
          const productName = item.product && item.product.name ? item.product.name : `San pham #${item.id}`;
          return `<li>${productName} x ${item.quantity || 1}</li>`;
        }).join("")}</ul>`
      : `<p class="text-muted mb-0">Khong co chi tiet san pham.</p>`;

    return `
      <article class="order-card">
        <div class="order-card-head">
          <div>
            <strong>${order.id || "Don hang"}</strong>
            <div class="small text-muted">${order.date || ""}</div>
          </div>
          <span class="order-status">${order.status || "Dang xu ly"}</span>
        </div>
        ${itemMarkup}
        <div class="d-flex justify-content-between align-items-center mt-3">
          <span class="text-muted">Tong tien</span>
          <strong class="price">${formatCurrency(order.total || 0)}</strong>
        </div>
      </article>`;
  }).join("");
}

function bindAuthEvents() {
  document.addEventListener("click", event => {
    const accountButton = event.target.closest(".account-trigger");
    if (accountButton) {
      event.preventDefault();
      return openAuthModal();
    }

    const closeButton = event.target.closest(".auth-close");
    if (closeButton || event.target.id === "authOverlay") {
      event.preventDefault();
      return closeAuthModal();
    }

    const tabButton = event.target.closest("[data-auth-tab]");
    if (tabButton) {
      event.preventDefault();
      return showAuthView(tabButton.dataset.authTab);
    }

    const actionButton = event.target.closest("[data-auth-action]");
    if (actionButton) {
      event.preventDefault();
      const action = actionButton.dataset.authAction;
      if (action === "logout") return logoutUser();
      if (action === "orders") {
        renderOrderTracking();
        return showAuthView("orders");
      }
      if (action === "account") {
        renderAccountPanel();
        return showAuthView("account");
      }
    }
  });

  document.addEventListener("submit", event => {
    if (event.defaultPrevented) return;
    if (event.target.id === "loginForm") return loginUser(event);
    if (event.target.id === "registerForm") return registerUser(event);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAuthModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderAuthModal();
  bindAuthEvents();
  updateAuthState();
});
