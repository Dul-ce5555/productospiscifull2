// Variables globales para guardar los datos y los filtros activos
let todosLosProductos = [];
let filtroCategoriaActual = "todos";
let textoBusquedaActual = "";

// 1. Traer los datos del JSON
fetch("productos.json")
  .then(respuesta => respuesta.json())
  .then(productos => {
    todosLosProductos = productos; // Guardamos una copia de los productos originales
    mostrarProductos(todosLosProductos); // Los mostramos por primera vez
    inicializarEventos(); // Activamos los buscadores y botones
  })
  .catch(error => console.error("Error cargando los productos:", error));

// 2. Función encargada de "dibujar" las tarjetas en el HTML
function mostrarProductos(listaDeProductos) {
  const contenedor = document.getElementById("productos-contenedor");
  contenedor.innerHTML = ""; // Limpiamos el contenedor

  // Si no hay productos que coincidan con la búsqueda
  if (listaDeProductos.length === 0) {
    contenedor.innerHTML = `<p class="no-resultados">No se encontraron productos que coincidan.</p>`;
    return;
  }

  // Recorremos la lista filtrada y creamos las tarjetas
  listaDeProductos.forEach(producto => {
    let imagenProducto = producto.imagen || "sin-imagen.jpg";
    
    // CORRECCIÓN DE RUTA: 
    // Si en tu JSON las imágenes solo tienen el nombre (ej: "piscina.jpg"), 
    // aquí le añadimos la carpeta 'img/'. 
    // Si por error en el JSON ya dice "img/piscina.jpg", el 'if' evita duplicarlo.
    if (!imagenProducto.startsWith("img/")) {
        imagenProducto = `img/${imagenProducto}`;
    }
    
    // Creamos el mensaje personalizado para WhatsApp (reemplaza los espacios por %20)
    const mensajeWhatsApp = encodeURIComponent(`¡Hola PisciFull! Me interesa consultar por el producto: ${producto.nombre}`);
    
    contenedor.innerHTML += `
      <div class="producto">
        <img src="${imagenProducto}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        
        <a href="https://wa.me/595991529288?text=${mensajeWhatsApp}" target="_blank" class="btn-consultar">
          Consultar <i class="fa-brands fa-whatsapp"></i>
        </a>
      </div>
    `;
  });
}
// 3. Función para filtrar la lista según lo que el usuario quiere ver
function filtrarProductos() {
  const productosFiltrados = todosLosProductos.filter(producto => {
    // Validar por categoría
    const coincideCategoria = filtroCategoriaActual === "todos" || producto.categoria === filtroCategoriaActual;
    
    // Validar por buscador (nombre o código) en minúsculas para evitar problemas de mayúsculas
    const coincideBusqueda = producto.nombre.toLowerCase().includes(textoBusquedaActual);

    // El producto pasa el filtro solo si cumple AMBAS condiciones
    return coincideCategoria && coincideBusqueda;
  });

  // Dibujamos solo los que pasaron el filtro
  mostrarProductos(productosFiltrados);
}

// 4. Escuchar lo que hace el usuario (escribir o hacer clic)
function inicializarEventos() {
  const buscador = document.getElementById("buscador");
  const botonesFiltro = document.querySelectorAll(".btn-filtro");

  // Escuchar el buscador cuando el usuario escribe (evento 'input')
  buscador.addEventListener("input", (e) => {
    textoBusquedaActual = e.target.value.toLowerCase().trim();
    filtrarProductos(); // Volvemos a filtrar y dibujar
  });

  // Escuchar los clics en los botones de categoría
  botonesFiltro.forEach(boton => {
    boton.addEventListener("click", (e) => {
      // Cambiar la clase 'activo' visualmente de un botón a otro
      botonesFiltro.forEach(b => b.classList.remove("activo"));
      boton.classList.add("activo");

      // Obtener la categoría del botón presionado (desde el atributo data-categoria)
      filtroCategoriaActual = boton.dataset.categoria;
      filtrarProductos(); // Volvemos a filtrar y dibujar
    });
  });
}