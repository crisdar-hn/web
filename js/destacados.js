// destacados.js - Muestra los primeros 4 productos en index.html
const contenedorDestacados = document.getElementById("destacados-grid");

if (contenedorDestacados) {
  // Tomamos los primeros 4 productos (puedes cambiarlo después)
  const destacados = productos.slice(0, 4);

  function renderDestacados(lista) {
    contenedorDestacados.innerHTML = "";
    lista.forEach((p) => {
      contenedorDestacados.innerHTML += `
        <div class="producto-card">
          <img src="${p.imagen}" alt="${p.nombre}">
          <h3>${p.nombre}</h3>
          <p class="precio">L ${p.precio}</p>
          <a class="btn-whatsapp" href="https://wa.me/50497724850?text=Hola quiero hacer un pedido del articulo: ${p.nombre}" target="_blank">
            Pedir por WhatsApp
          </a>
          <a class="btn-detalle" href="producto.html?id=${p.id}">Ver producto</a>
        </div>
      `;
    });
  }

  renderDestacados(destacados);
}
