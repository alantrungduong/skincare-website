const routineSteps = [
  ["Tẩy trang", ["Nước tẩy trang", "Dầu tẩy trang"]],
  ["Rửa mặt", ["Sữa rửa mặt"]],
  ["Toner", ["Toner"]],
  ["Serum", ["Serum"]],
  ["Kem dưỡng", ["Kem dưỡng"]],
  ["Kem chống nắng", ["Kem chống nắng"]]
];

function renderRoutineBuilder() {
  const form = document.getElementById("routineForm");
  if (!form) return;

  const products = loadProducts();
  const saved = getStorage(STORAGE_KEYS.routine, {});

  form.innerHTML = routineSteps.map(([step, categoriesForStep], index) => {
    const options = products.filter(product => categoriesForStep.includes(product.category));
    return `<div class="col-md-6">
      <label class="form-label fw-bold">Bước ${index + 1}: ${step}</label>
      <select class="form-select" name="${step}">
        <option value="">Chọn sản phẩm</option>
        ${options.map(product => `<option value="${product.id}" ${String(saved[step]) === String(product.id) ? "selected" : ""}>${product.name}</option>`).join("")}
      </select>
    </div>`;
  }).join("") + `<div class="col-12"><button class="btn btn-pink">Lưu routine</button></div>`;

  renderRoutineResult(saved);
}

function renderRoutineResult(routine) {
  const result = document.getElementById("routineResult");
  if (!result) return;

  const entries = routineSteps
    .map(([step]) => [step, getProductById(routine[step])])
    .filter(([, product]) => product);

  result.innerHTML = entries.length
    ? entries.map(([step, product]) => `<article class="routine-step"><span>${step}</span><strong>${product.name}</strong><small>${product.usage}</small></article>`).join("")
    : `<div class="alert alert-info">Hãy chọn sản phẩm cho từng bước để xây dựng routine của bạn.</div>`;
}

function initRoutineBuilder() {
  const form = document.getElementById("routineForm");
  if (!form) return;

  renderRoutineBuilder();
  form.addEventListener("submit", event => {
    event.preventDefault();
    const routine = {};
    new FormData(form).forEach((value, key) => {
      if (value) routine[key] = Number(value);
    });
    setStorage(STORAGE_KEYS.routine, routine);
    renderRoutineResult(routine);
    showAlert("Đã lưu routine vào LocalStorage.");
  });
}

document.addEventListener("DOMContentLoaded", initRoutineBuilder);
