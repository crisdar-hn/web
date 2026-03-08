const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const p = productos.find((x) => x.id == id);

const div = document.getElementById("detalle-producto");

div.innerHTML = `

<img src="${p.imagen}">

<h1>${p.nombre}</h1>

<p class="precio">L ${p.precio}</p>

<p>${p.descripcion}</p>

<a class="btn-whatsapp"
href="https://wa.me/50497724850?text=Hola quiero hacer un pedido del articulo: ${p.nombre}"
target="_blank">

Pedir por WhatsApp

</a>

`;
