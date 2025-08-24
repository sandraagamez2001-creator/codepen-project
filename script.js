const productos = {
  munecas: [
    { nombre: "Barbie", precio: 45000, img: "https://i.imgur.com/LV1ImfT.png" },
    { nombre: "Figura de acción", precio: 30000, img: "https://i.imgur.com/6dS6Fop.png" },
    { nombre: "Muñeca de trapo", precio: 20000, img: "https://i.imgur.com/4z1Upl0.png" }
  ],
  juegos: [
    { nombre: "Monopolio", precio: 60000, img: "https://i.imgur.com/ABDJAbk.png" },
    { nombre: "UNO", precio: 25000, img: "https://i.imgur.com/2XPeLpv.png" },
    { nombre: "Jenga", precio: 35000, img: "https://i.imgur.com/z5Vv6zy.png" }
  ],
  vehiculos: [
    { nombre: "Hot Wheels", precio: 15000, img: "https://i.imgur.com/pKuKQ6V.png" },
    { nombre: "Tren eléctrico", precio: 80000, img: "https://i.imgur.com/WVZyTBY.png" },
    { nombre: "Avión de juguete", precio: 50000, img: "https://i.imgur.com/7QfoQZn.png" }
  ]
};

let carrito = [];

function mostrarCategoria(categoria) {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  productos[categoria].forEach((prod, index) => {
    contenedor.innerHTML += `
      <div class="producto">
        <img src="${prod.img}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>Precio: $${prod.precio}</p>
        <button onclick="agregarAlCarrito('${categoria}', ${index})">Agregar 🛒</button>
      </div>
    `;
  });
  document.getElementById("carrito").classList.add("oculto");
}

function agregarAlCarrito(categoria, index) {
  carrito.push(productos[categoria][index]);
  actualizarCarrito();
}

function actualizarCarrito() {
  document.getElementById("contador").textContent = carrito.length;
}

function mostrarCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  let total = 0;
  carrito.forEach((prod) => {
    lista.innerHTML += `<li>${prod.nombre} - $${prod.precio}</li>`;
    total += prod.precio;
  });
  document.getElementById("total").textContent = total;
  document.getElementById("carrito").classList.remove("oculto");
}

function vaciarCarrito() {
  carrito = [];
  actualizarCarrito();
  mostrarCarrito();
}