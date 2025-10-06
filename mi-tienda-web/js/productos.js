// js/productos.js

// Lista de productos
const productos = [
  { nombre: "Mesa Industrial", precio: 350, imagen: "images/mesa1jpg.jpg", categoria: "mesas" },
  { nombre: "Mesa Blanca Moderna", precio: 420, imagen: "images/mesa2webp.webp", categoria: "mesas" },
  { nombre: "Tabla de Picar Mármol", precio: 75, imagen: "images/tabla1jpeg.jpeg", categoria: "tablas" },
  { nombre: "Tabla de Picar Terrazzo", precio: 65, imagen: "images/tabla2.png", categoria: "tablas" },
  { nombre: "Macetero Cerámico", precio: 60, imagen: "images/macetero1webp.webp", categoria: "maceteros" },
  { nombre: "Macetero Terrazzo", precio: 80, imagen: "images/macetero2png.png", categoria: "maceteros" },
  { nombre: "Porta Vasos Redondo", precio: 35, imagen: "images/portavasos1PNG.PNG", categoria: "portavasos" },
  { nombre: "Porta Vasos Cuadrado", precio: 30, imagen: "images/portavasos2PNG.PNG", categoria: "portavasos" },
];

// Detectar categoría desde la URL
const params = new URLSearchParams(window.location.search);
const categoria = params.get("categoria");

const contenedor = document.getElementById("contenedor-productos");
const titulo = document.getElementById("titulo-categoria");

// Mostrar productos
function mostrarProductos(filtro = null) {
  contenedor.innerHTML = "";

  const filtrados = filtro
    ? productos.filter((p) => p.categoria === filtro)
    : productos;

  if (filtrados.length === 0) {
    titulo.textContent = "No hay productos en esta categoría.";
    return;
  }

  if (filtro) {
    titulo.textContent =
      filtro.charAt(0).toUpperCase() + filtro.slice(1) + " disponibles";
  } else {
    titulo.textContent = "Todos los Productos";
  }

  filtrados.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("producto-card");
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>S/ ${p.precio.toFixed(2)}</p>
      <button class="btn-agregar">Agregar al carrito</button>
    `;

    // Acción del botón agregar
    div.querySelector(".btn-agregar").addEventListener("click", () => {
      agregarAlCarrito(p);
    });

    contenedor.appendChild(div);
  });
}

// Guardar productos en el carrito (localStorage)
function agregarAlCarrito(producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(`✅ ${producto.nombre} fue agregado al carrito.`);
}

mostrarProductos(categoria);
