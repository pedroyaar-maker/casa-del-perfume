
function productCard(item) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
      </div>
      <div class="product-content">
        <span class="product-tag">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <a class="product-btn" href="${waLink(item.title)}" target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp</a>
      </div>
    </article>
  `;
}

function renderProducts(selector, products) {
  const grid = document.querySelector(selector);
  if (!grid) return;
  grid.innerHTML = products.map(productCard).join("");
}
