/* =====================================================================
   FUNCIONAMIENTO DE LA TIENDA
   Menú, catálogo, buscador, detalle de producto, promociones y carrito.
   Para cambiar productos, precios o tu número NO edites este archivo:
   usa la carpeta "datos".
   ===================================================================== */

const Tienda = (() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  /* ---------- Herramientas ---------- */
  const precio = (n) =>
    CONFIG.moneda + (Number.isInteger(n) ? n : Number(n).toFixed(2));

  const enlaceWa = (mensaje) =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  // Precio por mayor que corresponde a una cantidad (o null)
  const tramoMayor = (cantidad) =>
    CONFIG.preciosPorMayor.find(
      (t) => cantidad >= t.desde && (t.hasta === null || cantidad <= t.hasta)
    ) || null;

  // Evita que un texto se interprete como código HTML
  const seguro = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  // Quita tildes y mayúsculas para que el buscador sea flexible
  const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

  const icono = (nombre) => `<svg aria-hidden="true"><use href="#i-${nombre}"/></svg>`;

  let temporizadorAviso;
  function avisar(texto) {
    const caja = $("#avisos");
    // Si hay una ventana abierta, el aviso se muestra dentro de ella
    (document.querySelector("dialog[open]") || document.body).append(caja);
    caja.innerHTML = `<div>${seguro(texto)}</div>`;
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => (caja.innerHTML = ""), 2800);
  }

  const productos = PRODUCTOS.filter((p) => p.visible !== false);
  const buscarProducto = (id) => productos.find((p) => p.id === id);
  const nombreCategoria = (id) =>
    (CATEGORIAS.find((c) => c.id === id) || { nombre: "Otros" }).nombre;

  const mensajeProducto = (p) =>
    `Hola DEGY CUP, quiero pedir la taza "${p.nombre}" (código ${p.id}).\n` +
    `Categoría: ${nombreCategoria(p.categoria)}\n` +
    `Precio publicado: ${precio(p.precio)} ${CONFIG.textoEnvio}` +
    (p.esEjemplo ? "\nVi el diseño de ejemplo en la web y quiero hacerlo con mis datos." : "");

  /* ---------- Datos de la configuración en la página ---------- */
  function aplicarConfiguracion() {
    $$("[data-wa]").forEach((a) => (a.href = enlaceWa(a.dataset.wa)));
    $$("[data-numero]").forEach((e) => (e.textContent = CONFIG.whatsappVisible));
    $$("[data-precio-base]").forEach((e) => (e.textContent = precio(CONFIG.precioBase)));
    $$("[data-texto-envio]").forEach((e) => (e.textContent = CONFIG.textoEnvio));

    const tiktok = $("#enlaceTiktok");
    tiktok.href = `https://www.tiktok.com/@${CONFIG.tiktok}`;
    tiktok.textContent = `@${CONFIG.tiktok}`;

    if (CONFIG.instagram) {
      const ig = $("#enlaceInstagram");
      ig.href = `https://www.instagram.com/${CONFIG.instagram}/`;
      ig.textContent = `@${CONFIG.instagram}`;
      $("#filaInstagram").hidden = false;
    }

    $("#fotoPortada").src = CONFIG.portada;
    $("#notaPortada").hidden = !CONFIG.portadaEsEjemplo;
    $("#anio").textContent = new Date().getFullYear();
  }

  /* ---------- Menú ---------- */
  function iniciarMenu() {
    const boton = $("#abrirMenu");
    const menu = $("#menu");
    const cambiar = (abrir) => {
      menu.classList.toggle("abierto", abrir);
      boton.setAttribute("aria-expanded", abrir);
      boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    };
    boton.addEventListener("click", () => cambiar(!menu.classList.contains("abierto")));
    menu.addEventListener("click", (e) => e.target.closest("a") && cambiar(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && cambiar(false));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".encabezado")) cambiar(false);
    });

    // Resalta en el menú la sección que estás viendo
    const secciones = $$("main > section[id]");
    let pendiente = false;
    const marcar = () => {
      pendiente = false;
      let actual = "inicio";
      secciones.forEach((s) => {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.35) actual = s.id;
      });
      $$("#menu a").forEach((a) =>
        a.classList.toggle("activo", a.hash === `#${actual}`)
      );
    };
    window.addEventListener("scroll", () => {
      if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); }
    }, { passive: true });
    marcar();
  }

  /* ---------- Tarjetas de producto ---------- */
  function tarjeta(p) {
    return `
      <article class="tarjeta" data-id="${seguro(p.id)}">
        <button type="button" class="tarjeta__foto" data-accion="ver" aria-label="Ver detalle de ${seguro(p.nombre)}">
          <img src="${seguro(p.imagenes[0])}" alt="Taza ${seguro(p.nombre)}" loading="lazy" width="900" height="900">
          ${p.esEjemplo ? '<span class="ejemplo">Ejemplo</span>' : ""}
        </button>
        <div class="tarjeta__datos">
          <h3>${seguro(p.nombre)}</h3>
          <p class="tarjeta__precio">${precio(p.precio)} <small>${seguro(CONFIG.textoEnvio)}</small></p>
          <p class="tarjeta__desc">${seguro(p.descripcion)}</p>
          <div class="tarjeta__acciones">
            <a class="boton boton--wa" href="${enlaceWa(mensajeProducto(p))}" target="_blank" rel="noopener" aria-label="Pedir ${seguro(p.nombre)} por WhatsApp">
              ${icono("wa")}<span>Pedir<span class="texto-largo"> por WhatsApp</span></span>
            </a>
            <button type="button" class="icono-boton" data-accion="agregar" aria-label="Agregar ${seguro(p.nombre)} al carrito">${icono("mas")}</button>
          </div>
        </div>
      </article>`;
  }

  // Si una foto no existe (nombre mal escrito), muestra el logo
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && !img.dataset.fallo) {
      img.dataset.fallo = "1";
      console.warn("No se encontró la imagen:", img.getAttribute("src"));
      img.src = "imagenes/logo.svg";
    }
  }, true);

  function clicEnTarjetas(e) {
    const boton = e.target.closest("[data-accion]");
    if (!boton) return;
    const id = boton.closest("[data-id]").dataset.id;
    if (boton.dataset.accion === "ver") abrirDetalle(id);
    if (boton.dataset.accion === "agregar") agregarProducto(id);
  }

  /* ---------- Catálogo: filtros y buscador ---------- */
  let categoriaActiva = "todos";

  function pintarCatalogo() {
    const consulta = normalizar($("#buscador").value);
    const palabras = consulta.split(/\s+/).filter(Boolean);
    const lista = productos.filter((p) => {
      const enCategoria = categoriaActiva === "todos" || p.categoria === categoriaActiva;
      const texto = normalizar(`${p.nombre} ${p.descripcion} ${nombreCategoria(p.categoria)} ${p.id}`);
      return enCategoria && palabras.every((palabra) => texto.includes(palabra));
    });

    $("#listaProductos").innerHTML = lista.map(tarjeta).join("");
    $("#resultado").textContent =
      lista.length === 1 ? "1 diseño" : `${lista.length} diseños`;
    $("#sinResultados").hidden = lista.length > 0;
    $("#pedirBusqueda").href = enlaceWa(
      `Hola DEGY CUP, busco una taza de: ${$("#buscador").value.trim() || nombreCategoria(categoriaActiva)}. ¿Me ayudan con el diseño?`
    );
  }

  function iniciarCatalogo() {
    const filtros = $("#filtros");
    filtros.innerHTML = [{ id: "todos", nombre: "Todos" }, ...CATEGORIAS]
      .map((c) => `<button type="button" data-categoria="${c.id}" aria-pressed="${c.id === "todos"}">${seguro(c.nombre)}</button>`)
      .join("");

    filtros.addEventListener("click", (e) => {
      const boton = e.target.closest("button");
      if (!boton) return;
      categoriaActiva = boton.dataset.categoria;
      $$("#filtros button").forEach((b) => b.setAttribute("aria-pressed", b === boton));
      pintarCatalogo();
    });

    $("#buscador").addEventListener("input", pintarCatalogo);
    $("#limpiarBusqueda").addEventListener("click", () => {
      $("#buscador").value = "";
      filtros.querySelector("button").click();
    });

    $("#listaDestacados").innerHTML = productos.filter((p) => p.destacado).map(tarjeta).join("");
    $("#listaProductos").addEventListener("click", clicEnTarjetas);
    $("#listaDestacados").addEventListener("click", clicEnTarjetas);
    pintarCatalogo();
  }

  /* ---------- Detalle del producto ---------- */
  let productoAbierto = null;

  function mostrarFoto(indice) {
    const p = productoAbierto;
    $("#detalleZoom").classList.remove("zoom");
    const img = $("#detalleImagen");
    delete img.dataset.fallo;
    img.src = p.imagenes[indice];
    img.alt = `Taza ${p.nombre}, foto ${indice + 1}`;
    $$("#miniaturas button").forEach((b, i) => b.setAttribute("aria-pressed", i === indice));
  }

  function abrirDetalle(id) {
    const p = buscarProducto(id);
    if (!p) return;
    productoAbierto = p;
    $("#detalleCategoria").textContent = nombreCategoria(p.categoria);
    $("#detalleNombre").textContent = p.nombre;
    $("#detallePrecio").innerHTML = `${precio(p.precio)} <small>${seguro(CONFIG.textoEnvio)}</small>`;
    $("#detalleDescripcion").textContent = p.descripcion;
    $("#detalleAviso").hidden = !p.esEjemplo;
    $("#detallePedir").href = enlaceWa(mensajeProducto(p));
    $("#detalleConsultar").href = enlaceWa(
      `Hola DEGY CUP, tengo una consulta sobre la taza "${p.nombre}" (código ${p.id}).`
    );
    $("#miniaturas").innerHTML = p.imagenes.length > 1
      ? p.imagenes.map((src, i) => `<button type="button" aria-label="Ver foto ${i + 1}"><img src="${seguro(src)}" alt=""></button>`).join("")
      : "";
    mostrarFoto(0);
    $("#detalle").showModal();
    $("#detalle").scrollTop = 0;
  }

  function iniciarDetalle() {
    $("#miniaturas").addEventListener("click", (e) => {
      const boton = e.target.closest("button");
      if (boton) mostrarFoto([...boton.parentNode.children].indexOf(boton));
    });

    const zoom = $("#detalleZoom");
    const img = $("#detalleImagen");
    const enfocar = (e) => {
      const caja = zoom.getBoundingClientRect();
      const x = ((e.clientX - caja.left) / caja.width) * 100;
      const y = ((e.clientY - caja.top) / caja.height) * 100;
      img.style.transformOrigin = `${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`;
    };
    zoom.addEventListener("click", (e) => {
      if (e.detail) enfocar(e); else img.style.transformOrigin = "center";
      zoom.classList.toggle("zoom");
    });
    zoom.addEventListener("pointermove", (e) => zoom.classList.contains("zoom") && enfocar(e));

    $("#detalleAgregar").addEventListener("click", () => agregarProducto(productoAbierto.id));
    $("#detallePersonalizar").addEventListener("click", () => {
      $("#detalle").close();
      Personalizador.usarModelo(productoAbierto);
    });
  }

  /* ---------- Ventanas: cerrar ---------- */
  function iniciarVentanas() {
    $$("dialog").forEach((ventana) => {
      ventana.addEventListener("click", (e) => {
        const cerrar = e.target.closest("[data-cerrar]");
        if (cerrar) {
          ventana.close();
          if (cerrar.dataset.ir) $(cerrar.dataset.ir).scrollIntoView();
        } else if (e.target === ventana) {
          // Clic en el fondo oscuro
          const c = ventana.getBoundingClientRect();
          const fuera = e.clientX < c.left || e.clientX > c.right || e.clientY < c.top || e.clientY > c.bottom;
          if (fuera) ventana.close();
        }
      });
    });
  }

  /* ---------- Promociones ---------- */
  function pintarPromociones() {
    $("#listaPromos").innerHTML = PROMOCIONES.filter((p) => p.activa)
      .map((p) => `
        <article class="promo promo--${seguro(p.color)}">
          <h3>${seguro(p.titulo)}</h3>
          <p class="promo__precio">${seguro(p.precio)} <small>${seguro(p.nota)}</small></p>
          <p>${seguro(p.descripcion)}</p>
          <a class="boton boton--oscuro" href="${enlaceWa(p.mensaje)}" target="_blank" rel="noopener">${seguro(p.boton)}</a>
        </article>`)
      .join("");

    $("#tablaMayor").innerHTML = CONFIG.preciosPorMayor
      .map((t) => {
        const rango = t.hasta === null ? `${t.desde} o más tazas` : `De ${t.desde} a ${t.hasta} tazas`;
        const mensaje = `Hola DEGY CUP, quiero cotizar tazas por mayor: ${rango.toLowerCase()} (${CONFIG.moneda}${t.precio.toFixed(2)} cada una).`;
        return `<li><a href="${enlaceWa(mensaje)}" target="_blank" rel="noopener" aria-label="Cotizar ${rango}">
          <span>${rango}</span><b>${CONFIG.moneda}${t.precio.toFixed(2)} <small>c/u</small></b></a></li>`;
      })
      .join("");
  }

  /* ---------- Carrito ---------- */
  const CLAVE = "degycup-carrito";
  let carrito = leerCarrito();

  function leerCarrito() {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE)) || [];
      // Descarta productos que ya no existen
      return guardado.filter((i) => i.cantidad > 0 && (i.diseno || buscarProducto(i.id)));
    } catch {
      return [];
    }
  }

  function guardarCarrito() {
    try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch { /* modo privado */ }
    pintarCarrito();
  }

  function agregarProducto(id) {
    const item = carrito.find((i) => i.id === id);
    if (item) item.cantidad = Math.min(999, item.cantidad + 1);
    else carrito.push({ id, cantidad: 1 });
    guardarCarrito();
    avisar("Agregado al carrito");
  }

  function agregarDiseno(diseno, cantidad) {
    carrito.push({ id: `diseno-${Date.now()}`, cantidad, diseno });
    guardarCarrito();
    avisar("Tu diseño está en el carrito");
  }

  // Une cada elemento guardado con su información actual (precio incluido)
  function detalleItem(item) {
    if (item.diseno) {
      return {
        nombre: "Taza personalizada",
        texto: item.diseno.resumen,
        imagen: item.diseno.miniatura,
        precio: CONFIG.precioBase,
      };
    }
    const p = buscarProducto(item.id);
    return { nombre: p.nombre, texto: nombreCategoria(p.categoria), imagen: p.imagenes[0], precio: p.precio };
  }

  function mensajeCarrito(total, unidades) {
    const lineas = carrito.map((item, n) => {
      const d = detalleItem(item);
      let linea = `${n + 1}. ${item.cantidad} x ${d.nombre} (${precio(d.precio)} c/u)`;
      if (item.diseno) linea += `\n${item.diseno.mensaje}`;
      else linea += `\n   Código: ${item.id}`;
      return linea;
    });
    const nombre = $("#clienteNombre").value.trim();
    const ciudad = $("#clienteCiudad").value.trim();
    const conFoto = carrito.some((i) => i.diseno && i.diseno.conFoto);
    return [
      "Hola DEGY CUP, quiero hacer este pedido:",
      "",
      lineas.join("\n\n"),
      "",
      `Tazas: ${unidades}`,
      `Subtotal referencial: ${precio(total)} ${CONFIG.textoEnvio}`,
      tramoMayor(unidades) ? "Quisiera consultar el precio por mayor." : "",
      nombre ? `Nombre: ${nombre}` : "",
      ciudad ? `Ciudad: ${ciudad}` : "",
      conFoto ? "Les envío las fotos en este chat." : "",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n").trim();
  }

  function pintarCarrito() {
    const unidades = carrito.reduce((s, i) => s + i.cantidad, 0);
    const total = carrito.reduce((s, i) => s + i.cantidad * detalleItem(i).precio, 0);

    const contador = $("#contadorCarrito");
    contador.textContent = unidades > 99 ? "99+" : unidades;
    contador.hidden = unidades === 0;
    $("#abrirCarrito").setAttribute("aria-label", `Abrir carrito, ${unidades} tazas`);

    $("#carritoVacio").hidden = unidades > 0;
    $("#carritoPie").hidden = unidades === 0;
    $("#carritoLista").innerHTML = carrito.map((item) => {
      const d = detalleItem(item);
      return `
        <li class="item" data-id="${seguro(item.id)}">
          <img src="${seguro(d.imagen)}" alt="">
          <div>
            <h3>${seguro(d.nombre)}</h3>
            <p>${seguro(d.texto)}</p>
            <div class="cantidad">
              <button type="button" data-cambio="-1" aria-label="Quitar una unidad">−</button>
              <span>${item.cantidad}</span>
              <button type="button" data-cambio="1" aria-label="Agregar una unidad">+</button>
            </div>
          </div>
          <div class="item__lado">
            <strong>${precio(d.precio * item.cantidad)}</strong>
            <button type="button" class="enlace" data-quitar>Eliminar</button>
          </div>
        </li>`;
    }).join("");

    const tramo = tramoMayor(unidades);
    $("#carritoTotal").textContent = precio(total);
    $("#carritoNota").textContent = tramo
      ? `Por ${unidades} tazas puedes acceder al precio por mayor (desde ${precio(tramo.precio)} c/u en tazas sublimadas). Te lo confirmamos por WhatsApp.`
      : "El costo de envío se confirma por WhatsApp.";
    actualizarEnlaceCarrito(total, unidades);
  }

  function actualizarEnlaceCarrito(total, unidades) {
    if (total === undefined) {
      unidades = carrito.reduce((s, i) => s + i.cantidad, 0);
      total = carrito.reduce((s, i) => s + i.cantidad * detalleItem(i).precio, 0);
    }
    $("#enviarCarrito").href = enlaceWa(mensajeCarrito(total, unidades));
  }

  function iniciarCarrito() {
    $("#abrirCarrito").addEventListener("click", () => $("#carrito").showModal());
    $("#carritoLista").addEventListener("click", (e) => {
      const fila = e.target.closest(".item");
      const boton = e.target.closest("button");
      if (!fila || !boton) return;
      const item = carrito.find((i) => i.id === fila.dataset.id);
      if (boton.dataset.cambio) item.cantidad = Math.min(999, item.cantidad + Number(boton.dataset.cambio));
      if (boton.hasAttribute("data-quitar")) item.cantidad = 0;
      carrito = carrito.filter((i) => i.cantidad > 0);
      guardarCarrito();
    });
    $("#vaciarCarrito").addEventListener("click", () => {
      if (confirm("¿Vaciar todo el carrito?")) { carrito = []; guardarCarrito(); }
    });
    ["#clienteNombre", "#clienteCiudad"].forEach((s) =>
      $(s).addEventListener("input", () => actualizarEnlaceCarrito())
    );
    pintarCarrito();
  }

  /* ---------- Inicio ---------- */
  aplicarConfiguracion();
  iniciarMenu();
  iniciarCatalogo();
  pintarPromociones();
  iniciarDetalle();
  iniciarVentanas();
  iniciarCarrito();

  // Lo que usa el personalizador
  return { $, $$, precio, enlaceWa, tramoMayor, seguro, avisar, agregarDiseno };
})();
