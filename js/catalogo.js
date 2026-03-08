const contenedor = document.getElementById("productos");
const buscar = document.getElementById("buscar");
const categoria = document.getElementById("categoria");
const orden = document.getElementById("orden");

function render(lista) {
  contenedor.innerHTML = "";

  lista.forEach((p) => {
    contenedor.innerHTML += `

<div class="producto-card">

<img src="${p.imagen}" alt="${p.nombre}">

<h3>${p.nombre}</h3>

<p class="precio">L ${p.precio}</p>

<a class="btn-whatsapp"
href="https://wa.me/50497724850?text=Hola quiero hacer un pedido del articulo: ${p.nombre}"
target="_blank">

Pedir por WhatsApp

</a>

<a class="btn-detalle"
href="producto.html?id=${p.id}">
Ver producto
</a>

</div>

`;
  });
}

function filtrar() {
  let lista = [...productos];

  const texto = buscar.value.toLowerCase();

  lista = lista.filter((p) => p.nombre.toLowerCase().includes(texto));

  if (categoria.value != "todos")
    lista = lista.filter((p) => p.categoria == categoria.value);

  if (orden.value == "menor") lista.sort((a, b) => a.precio - b.precio);

  if (orden.value == "mayor") lista.sort((a, b) => b.precio - a.precio);

  render(lista);
}

buscar.addEventListener("input", filtrar);
categoria.addEventListener("change", filtrar);
orden.addEventListener("change", filtrar);

render(productos);
