// js/carrito.js

const lista = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar");

function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = "<p>Tu carrito está vacío 🛒</p>";
    totalElemento.textContent = "";
    return;
  }

  let total = 0;

  carrito.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("producto-carrito");
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h4>${p.nombre}</h4>
      <p>S/ ${p.precio.toFixed(2)}</p>
      <button class="btn-eliminar">Eliminar</button>
    `;

    div.querySelector(".btn-eliminar").addEventListener("click", () => {
      eliminarProducto(index);
    });

    lista.appendChild(div);
    total += p.precio;
  });

  totalElemento.textContent = `Total: S/ ${total.toFixed(2)}`;
}

function eliminarProducto(indice) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(indice, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

btnVaciar.addEventListener("click", () => {
  localStorage.removeItem("carrito");
  mostrarCarrito();
});

mostrarCarrito();
