function renderBlogs() {
  const grid = document.getElementById("blogGrid");
  if (!grid) return;
  grid.innerHTML = blogs.map(post => `
    <article class="col">
      <div class="card product-card blog-card h-100">
        <img src="${post.image}" class="card-img-top" alt="${post.title}">
        <div class="card-body">
          <span class="badge bg-pink-soft mb-2">${post.tag}</span>
          <h2 class="h5">${post.title}</h2>
          <p class="text-muted">${post.excerpt}</p>
          <button class="btn btn-soft btn-sm" type="button">Đọc bài</button>
        </div>
      </div>
    </article>`).join("");
}

document.addEventListener("DOMContentLoaded", renderBlogs);
