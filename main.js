const productsContainer = document.getElementById("products");
const cartCount = document.querySelector(".cart-count");
let count = 0;

productsContainer.innerHTML = products.map((product) => `
  <article class="card">
    <img src="${product.image}" alt="${product.name}">
    <div class="card-body">
      <h2>${product.name}</h2>
      <p class="category">${product.category}</p>
      <p class="description">${product.description}</p>
      <p class="price">${product.price} FCFA</p>
      <button class="buy-btn" type="button">Ajouter au panier</button>
    </div>
  </article>
`).join("");

productsContainer.addEventListener("click", (event) => {
  const btn = event.target.closest(".buy-btn");
  if (!btn) return;
  count++;
  cartCount.textContent = count;
});