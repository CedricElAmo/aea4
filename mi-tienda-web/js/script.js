// =============================
// 1️⃣ LISTA DE PRODUCTOS
// =============================
const productsData = [
  { id: 1, name: "Macetero Terrazo", price: 45, image: "images/macetero1.webp" },
  { id: 2, name: "Macetero Cerámico", price: 60, image: "images/macetero2.png" },
  { id: 3, name: "Mesa de Terrazo", price: 180, image: "images/mesa1.jpg" },
  { id: 4, name: "Tabla de picar de Mármol", price: 75, image: "images/tabla1.jpeg" },
  { id: 5, name: "Porta vasos de granito", price: 25, image: "images/portavasos1.png" }
];

// =============================
// 2️⃣ FUNCIONES DEL CARRITO
// =============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  const product = productsData.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} se agregó al carrito`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartView();
}

function updateCartView() {
  // (Solo se ejecuta en carrito.html)
  const container = document.getElementById("cart-items");
  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="info">
        <h4>${item.name}</h4>
        <p>S/ ${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <button onclick="removeFromCart(${item.id})">X</button>
    </div>
  `).join("");

  document.getElementById("total").textContent =
    "Total: S/ " + cart.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2);
}

document.addEventListener("DOMContentLoaded", updateCartView);

// =============================
// 3️⃣ FILTROS DE PRODUCTOS (PRODUCTOS.HTML)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".filtro-btn");
  const container = document.getElementById("productos");

  if (!container) return;

  function mostrarProductos(categoria) {
    let productosFiltrados = productsData;

    if (categoria && categoria !== "todos") {
      const filtro = {
        mesas: ["Mesa"],
        tablas: ["Tabla"],
        macetas: ["Macetero"],
        portavasos: ["Porta"]
      };
      productosFiltrados = productsData.filter(p =>
        filtro[categoria].some(keyword => p.name.includes(keyword))
      );
    }

    container.innerHTML = productosFiltrados.map(p => `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <div class="price">S/ ${p.price.toFixed(2)}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    `).join("");
  }

  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      mostrarProductos(btn.dataset.categoria);
    });
  });

  mostrarProductos("todos");
});
