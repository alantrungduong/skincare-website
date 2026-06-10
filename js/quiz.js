function fillQuizOptions() {
  const form = document.getElementById("skinQuizForm");
  if (!form) return;

  form.skin.innerHTML = skinTypes.map(type => `<option value="${type}">${type}</option>`).join("");
  form.concern.innerHTML = concerns.map(concern => `<option value="${concern}">${concern}</option>`).join("");
}

function renderQuizResults(products) {
  const grid = document.getElementById("quizResults");
  if (!grid) return;

  grid.innerHTML = products.length
    ? products.map(product => productCard(product)).join("")
    : `<div class="col-12"><div class="alert alert-warning">Chưa có sản phẩm khớp hoàn toàn. Hãy thử chọn vấn đề da khác.</div></div>`;
}

function getQuizRecommendations(skin, concern) {
  const products = loadProducts();
  const exactMatches = products.filter(product =>
    product.skinType.includes(skin) && product.concerns.includes(concern)
  );

  if (exactMatches.length) return exactMatches.slice(0, 8);

  return products.filter(product =>
    product.skinType.includes(skin) || product.concerns.includes(concern)
  ).slice(0, 8);
}

function initSkinQuiz() {
  const form = document.getElementById("skinQuizForm");
  if (!form) return;

  fillQuizOptions();
  renderQuizResults(loadProducts().slice(0, 8));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const skin = form.skin.value;
    const concern = form.concern.value;
    renderQuizResults(getQuizRecommendations(skin, concern));
    showAlert("Đã gợi ý sản phẩm theo câu trả lời của bạn.");
  });
}

document.addEventListener("DOMContentLoaded", initSkinQuiz);
