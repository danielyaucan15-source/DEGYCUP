/* =====================================================================
   PERSONALIZADOR DE TAZAS
   1. Estilos de diseño (puedes agregar más en la lista ESTILOS)
   2. Foto, textos y colores
   3. Mensaje del pedido
   ===================================================================== */

const Personalizador = (() => {
  const { $, $$, precio, enlaceWa, tramoMayor, seguro, avisar, agregarDiseno } = Tienda;

  // Tamaño del diseño plano que luego se envuelve en la taza
  const ANCHO = 1000;
  const ALTO = 800;

  const LETRAS = {
    manuscrita: { nombre: "Manuscrita", familia: "Pacifico", peso: 400 },
    redonda:    { nombre: "Redondeada", familia: "Fredoka",  peso: 700 },
    fuerte:     { nombre: "Gruesa y alta", familia: "Anton", peso: 400 },
  };

  const estado = {
    foto: null, archivo: null, zoom: 1, posX: 0, posY: 0,
    estilo: "foto", letra: "manuscrita",
    fondo: CONFIG.coloresFondo[1] || CONFIG.coloresFondo[0],
    colorTexto: CONFIG.coloresTexto[0],
    colorTaza: CONFIG.coloresTaza[0],
    giro: 0, modelo: null,
  };

  const campo = (id) => $(`#${id}`).value.trim();
  const cantidad = () => Math.min(999, Math.max(1, parseInt($("#cantidad").value, 10) || 1));

  /* ================= HERRAMIENTAS DE DIBUJO ================= */
  function luminosidad(hex) {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const contraste = (a, b) => {
    const [x, y] = [luminosidad(a), luminosidad(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };

  // Color para líneas decorativas: si se pierde en el fondo, usa uno visible
  const trazoVisible = (s) =>
    contraste(s.colorTexto.valor, s.fondo.valor) < 1.5
      ? (luminosidad(s.fondo.valor) > 0.35 ? "#0c1d3a" : "#ffffff")
      : s.colorTexto.valor;

  // Escribe un texto centrado que se achica hasta caber en el ancho
  function escribir(ctx, texto, x, y, tam, anchoMax, color, sobre, letra = estado.letra) {
    if (!texto) return;
    const { familia, peso } = LETRAS[letra];
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    do {
      ctx.font = `${peso} ${tam}px ${familia}, sans-serif`;
      tam -= 2;
    } while (ctx.measureText(texto).width > anchoMax && tam > 18);
    // Si el color casi no se distingue del fondo, agrega un borde
    if (contraste(color, sobre) < 3) {
      ctx.lineJoin = "round";
      ctx.lineWidth = tam * 0.2;
      ctx.strokeStyle = luminosidad(color) > 0.35 ? "#0c1d3a" : "#ffffff";
      ctx.strokeText(texto, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(texto, x, y);
    ctx.restore();
  }

  function corazon(ctx, x, y, tam) {
    const s = tam / 100;
    ctx.moveTo(x, y + 42 * s);
    ctx.bezierCurveTo(x - 78 * s, y - 4 * s, x - 50 * s, y - 66 * s, x, y - 28 * s);
    ctx.bezierCurveTo(x + 50 * s, y - 66 * s, x + 78 * s, y - 4 * s, x, y + 42 * s);
  }

  // Dibuja la foto del cliente rellenando un área (o un marcador "Tu foto")
  function fotoEn(ctx, s, x, y, w, h, trazar) {
    ctx.save();
    ctx.beginPath();
    if (trazar) trazar(ctx); else ctx.rect(x, y, w, h);
    ctx.clip();
    if (s.foto) {
      const escala = Math.max(w / s.foto.width, h / s.foto.height) * s.zoom;
      const fw = s.foto.width * escala;
      const fh = s.foto.height * escala;
      const dx = x + (w - fw) / 2 + (s.posX * (fw - w)) / 2;
      const dy = y + (h - fh) / 2 + (s.posY * (fh - h)) / 2;
      ctx.drawImage(s.foto, dx, dy, fw, fh);
    } else {
      ctx.fillStyle = "#cfe9ef";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#7d9eaa";
      const m = Math.min(w, h);
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.37, m * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h * 0.82, m * 0.3, m * 0.24, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      escribir(ctx, "Tu foto", x + w / 2, y + h * 0.7, m * 0.1, w * 0.6, "#ffffff", "#0c1d3a", "redonda");
    }
    ctx.restore();
  }

  /* ================= ESTILOS DE DISEÑO =================
     Cada estilo dibuja en un lienzo de 1000 x 800.
     c = contexto de dibujo, s = datos elegidos por el cliente      */
  const ESTILOS = {
    foto: {
      nombre: "Foto grande",
      dibujar(c, s) {
        c.fillStyle = "#ffffff";
        c.beginPath(); c.roundRect(150, 34, 700, 554, 34); c.fill();
        fotoEn(c, s, 168, 52, 664, 518, (p) => p.roundRect(168, 52, 664, 518, 22));
        escribir(c, s.texto, 500, 664, 120, 720, s.colorTexto.valor, s.fondo.valor);
        escribir(c, s.frase, 500, 750, 52, 700, s.colorTexto.valor, s.fondo.valor, "redonda");
      },
    },
    polaroid: {
      nombre: "Polaroid",
      dibujar(c, s) {
        c.fillStyle = "rgba(255,255,255,.28)";
        for (let x = -200; x < ANCHO; x += 160) {
          c.beginPath(); c.moveTo(x, ALTO); c.lineTo(x + 300, 0);
          c.lineTo(x + 370, 0); c.lineTo(x + 70, ALTO); c.fill();
        }
        c.save();
        c.translate(500, 372); c.rotate(-0.045);
        c.shadowColor = "rgba(0,0,0,.28)"; c.shadowBlur = 30; c.shadowOffsetY = 10;
        c.fillStyle = "#ffffff"; c.fillRect(-285, -335, 570, 660);
        c.shadowColor = "transparent";
        fotoEn(c, s, -255, -305, 510, 480);
        const tinta = contraste(s.colorTexto.valor, "#ffffff") < 3 ? "#0c1d3a" : s.colorTexto.valor;
        escribir(c, s.texto, 0, 250, 96, 500, tinta, "#ffffff");
        c.fillStyle = "rgba(255,201,60,.85)"; c.fillRect(-90, -362, 180, 56);
        c.restore();
        escribir(c, s.frase, 500, 756, 52, 700, s.colorTexto.valor, s.fondo.valor, "redonda");
      },
    },
    amor: {
      nombre: "Corazón",
      dibujar(c, s) {
        c.fillStyle = "rgba(255,90,118,.45)";
        [[120, 130, 80], [880, 190, 110], [150, 560, 60], [860, 540, 70], [230, 330, 40], [790, 60, 50]]
          .forEach(([x, y, t]) => { c.beginPath(); corazon(c, x, y, t); c.fill(); });
        c.beginPath(); corazon(c, 500, 318, 580);
        c.lineWidth = 30; c.strokeStyle = "#ffffff"; c.stroke();
        fotoEn(c, s, 130, 20, 740, 545, (p) => corazon(p, 500, 318, 580));
        escribir(c, s.texto, 500, 660, 112, 720, s.colorTexto.valor, s.fondo.valor);
        escribir(c, s.frase, 500, 750, 50, 700, s.colorTexto.valor, s.fondo.valor, "redonda");
      },
    },
    manga: {
      nombre: "Anime / manga",
      dibujar(c, s) {
        c.save(); c.translate(500, 340); c.fillStyle = trazoVisible(s); c.globalAlpha = 0.55;
        for (let i = 0; i < 80; i++) {
          c.rotate((Math.PI * 2) / 80);
          c.beginPath(); c.moveTo(270 + (i % 7) * 24, 0); c.lineTo(900, -9); c.lineTo(900, 9); c.fill();
        }
        c.restore();
        const panel = (p) => {
          p.moveTo(220, 70); p.lineTo(830, 36); p.lineTo(780, 585); p.lineTo(170, 555); p.closePath();
        };
        c.beginPath(); panel(c); c.lineJoin = "round";
        c.lineWidth = 40; c.strokeStyle = "#0c1d3a"; c.stroke();
        c.lineWidth = 20; c.strokeStyle = "#ffffff"; c.stroke();
        fotoEn(c, s, 170, 36, 660, 549, panel);
        c.save(); c.translate(500, 650); c.rotate(-0.035);
        escribir(c, s.texto, 0, 0, 130, 720, s.colorTexto.valor, s.fondo.valor);
        c.restore();
        escribir(c, s.frase, 500, 755, 50, 700, s.colorTexto.valor, s.fondo.valor, "redonda");
      },
    },
    minimal: {
      nombre: "Elegante",
      dibujar(c, s) {
        c.beginPath(); c.arc(500, 300, 262, 0, Math.PI * 2);
        c.lineWidth = 5; c.strokeStyle = trazoVisible(s); c.stroke();
        fotoEn(c, s, 260, 60, 480, 480, (p) => p.arc(500, 300, 240, 0, Math.PI * 2));
        escribir(c, s.texto, 500, 642, 104, 700, s.colorTexto.valor, s.fondo.valor);
        if (s.frase) {
          c.fillStyle = trazoVisible(s); c.fillRect(440, 708, 120, 4);
          escribir(c, s.frase, 500, 752, 44, 660, s.colorTexto.valor, s.fondo.valor, "redonda");
        }
      },
    },
    deportivo: {
      nombre: "Deportivo",
      usaNumero: true,
      dibujar(c, s) {
        c.fillStyle = "rgba(255,255,255,.22)";
        for (let x = -100; x < ANCHO + 200; x += 170) {
          c.beginPath(); c.moveTo(x - 220, ALTO); c.lineTo(x, 0); c.lineTo(x + 70, 0); c.lineTo(x - 150, ALTO); c.fill();
        }
        const camiseta = (x, y, e) => {
          c.save(); c.translate(x, y); c.scale(e, e); c.beginPath();
          [[-125, -300], [-60, -320], [0, -270], [60, -320], [125, -300], [300, -190], [235, -55],
           [165, -95], [165, 300], [-165, 300], [-165, -95], [-235, -55], [-300, -190]]
            .forEach(([a, b]) => c.lineTo(a, b));
          c.closePath();
          c.shadowColor = "rgba(0,0,0,.28)"; c.shadowBlur = 28;
          c.fillStyle = "#17408f"; c.fill();
          c.shadowColor = "transparent"; c.lineWidth = 12; c.strokeStyle = "#ffffff"; c.stroke();
          escribir(c, s.texto.toUpperCase(), 0, -150, 76, 290, "#ffffff", "#17408f", "fuerte");
          escribir(c, s.numero || "10", 0, 75, 270, 290, "#ffc93c", "#17408f", "fuerte");
          c.restore();
        };
        if (s.foto) {
          c.fillStyle = "#ffffff"; c.fillRect(135, 55, 420, 590);
          fotoEn(c, s, 150, 70, 390, 560);
          camiseta(710, 350, 0.72);
        } else {
          camiseta(500, 355, 1);
        }
        escribir(c, s.frase, 500, 735, 70, 720, s.colorTexto.valor, s.fondo.valor);
      },
    },
  };

  function dibujarArte(canvas, datos, idEstilo) {
    const c = canvas.getContext("2d");
    c.save();
    c.setTransform(canvas.width / ANCHO, 0, 0, canvas.height / ALTO, 0, 0);
    c.fillStyle = datos.fondo.valor;
    c.fillRect(0, 0, ANCHO, ALTO);
    ESTILOS[idEstilo].dibujar(c, datos);
    c.restore();
  }

  /* ================= VISTA PREVIA ================= */
  const lienzo = $("#lienzoTaza");
  const arte = document.createElement("canvas");
  arte.width = ANCHO;
  arte.height = ALTO;
  let pendiente = false;

  const datosDibujo = () => ({
    ...estado,
    texto: campo("texto") || "Tu nombre",
    frase: campo("frase"),
    numero: campo("numero"),
  });

  function pintarVista() {
    pendiente = false;
    dibujarArte(arte, datosDibujo(), estado.estilo);
    const c = lienzo.getContext("2d");
    const fondo = c.createRadialGradient(400, 330, 50, 500, 470, 700);
    fondo.addColorStop(0, "#ffffff");
    fondo.addColorStop(1, "#d5f1f6");
    c.fillStyle = fondo;
    c.fillRect(0, 0, lienzo.width, lienzo.height);
    Taza.dibujar(c, arte, { x: -159, y: -200, tam: 1260, color: estado.colorTaza.valor, giro: estado.giro });
  }

  function pintarMiniaturas() {
    $$("#listaEstilos button").forEach((boton) => {
      const datos = { ...datosDibujo(), texto: campo("texto") || "Nombre", frase: "" };
      dibujarArte(boton.querySelector("canvas"), datos, boton.dataset.estilo);
    });
  }

  let temporizador;
  function actualizar() {
    if (!pendiente) { pendiente = true; requestAnimationFrame(pintarVista); }
    clearTimeout(temporizador);
    temporizador = setTimeout(pintarMiniaturas, 150);
    actualizarPedido();
  }

  /* ================= MENSAJE DEL PEDIDO ================= */
  function datosPedido() {
    const lineas = [
      `Estilo: ${ESTILOS[estado.estilo].nombre}`,
      estado.modelo ? `Diseño de referencia: ${estado.modelo.nombre} (${estado.modelo.id})` : "",
      `Texto principal: ${campo("texto") || "sin texto"}`,
      campo("frase") ? `Segunda línea: ${campo("frase")}` : "",
      ESTILOS[estado.estilo].usaNumero ? `Número: ${campo("numero") || "10"}` : "",
      `Tipo de letra: ${LETRAS[estado.letra].nombre}`,
      `Color de fondo: ${estado.fondo.nombre}`,
      `Color de texto: ${estado.colorTexto.nombre}`,
      `Asa e interior: ${estado.colorTaza.nombre}`,
      estado.archivo ? `Foto: sí, la envío en este chat (${estado.archivo.name})` : "Foto: no he adjuntado ninguna",
      campo("ocasion") ? `Ocasión: ${campo("ocasion")}` : "",
      campo("notas") ? `Indicaciones: ${campo("notas")}` : "",
    ].filter(Boolean);
    return lineas.map((l) => `- ${l}`).join("\n");
  }

  function textoPrecio() {
    const n = cantidad();
    const base = `Precio referencial: ${n} x ${precio(CONFIG.precioBase)} = ${precio(n * CONFIG.precioBase)} ${CONFIG.textoEnvio}`;
    const tramo = tramoMayor(n);
    return tramo
      ? `${base}. Consultar precio por mayor (desde ${precio(tramo.precio)} c/u en tazas sublimadas).`
      : base;
  }

  const mensajeCompleto = () =>
    `Hola DEGY CUP, quiero pedir una taza personalizada.\n\n${datosPedido()}\n\n` +
    `Cantidad: ${cantidad()}\n${textoPrecio()}`;

  function actualizarPedido() {
    const mensaje = mensajeCompleto();
    $("#mensajePedido").textContent = mensaje;
    $("#enviarDiseno").href = enlaceWa(mensaje);
    $("#precioPedido").textContent = textoPrecio();
    $("#avisoFoto").hidden = !estado.archivo;
    $("#campoNumero").hidden = !ESTILOS[estado.estilo].usaNumero;
  }

  /* ================= CONTROLES ================= */
  function elegirEstilo(id) {
    estado.estilo = ESTILOS[id] ? id : "foto";
    $$("#listaEstilos button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.estilo === estado.estilo));
    actualizar();
  }

  function crearEstilos() {
    $("#listaEstilos").innerHTML = Object.entries(ESTILOS)
      .map(([id, e]) => `
        <button type="button" data-estilo="${id}" aria-pressed="${id === estado.estilo}">
          <canvas width="250" height="200" aria-hidden="true"></canvas>${seguro(e.nombre)}
        </button>`)
      .join("");
    $("#listaEstilos").addEventListener("click", (e) => {
      const boton = e.target.closest("button");
      if (boton) elegirEstilo(boton.dataset.estilo);
    });
  }

  function crearColores(idCaja, lista, clave, idNombre) {
    const caja = $(`#${idCaja}`);
    caja.innerHTML = lista
      .map((c, i) => `<button type="button" data-i="${i}" style="background:${c.valor}" aria-label="${seguro(c.nombre)}" title="${seguro(c.nombre)}" aria-pressed="${c === estado[clave]}"></button>`)
      .join("");
    $(`#${idNombre}`).textContent = estado[clave].nombre;
    caja.addEventListener("click", (e) => {
      const boton = e.target.closest("button");
      if (!boton) return;
      estado[clave] = lista[boton.dataset.i];
      [...caja.children].forEach((b) => b.setAttribute("aria-pressed", b === boton));
      $(`#${idNombre}`).textContent = estado[clave].nombre;
      actualizar();
    });
  }

  /* ---------- Foto ---------- */
  function errorFoto(texto) { $("#errorFoto").textContent = texto; }

  function cargarFoto(archivo) {
    if (!archivo) return;
    errorFoto("");
    if (!archivo.type.startsWith("image/")) return errorFoto("Ese archivo no es una imagen. Elige una foto JPG o PNG.");
    if (archivo.size > 25 * 1024 * 1024) return errorFoto("La imagen pesa más de 25 MB. Elige una más liviana.");

    const url = URL.createObjectURL(archivo);
    const imagen = new Image();
    imagen.onload = () => {
      // Reduce fotos muy grandes para que la página no se ponga lenta
      const escala = Math.min(1, 1600 / Math.max(imagen.width, imagen.height));
      const copia = document.createElement("canvas");
      copia.width = Math.max(1, Math.round(imagen.width * escala));
      copia.height = Math.max(1, Math.round(imagen.height * escala));
      copia.getContext("2d").drawImage(imagen, 0, 0, copia.width, copia.height);
      URL.revokeObjectURL(url);

      Object.assign(estado, { foto: copia, archivo, zoom: 1, posX: 0, posY: 0 });
      $("#zoom").value = 1; $("#posX").value = 0; $("#posY").value = 0;
      $("#ajustesFoto").hidden = false;
      $("#textoSubir").textContent = `Cambiar foto (${archivo.name})`;
      actualizar();
    };
    imagen.onerror = () => {
      URL.revokeObjectURL(url);
      errorFoto("No pudimos abrir esa imagen. Prueba con una foto JPG o PNG, o con una captura de pantalla.");
    };
    imagen.src = url;
  }

  function quitarFoto() {
    Object.assign(estado, { foto: null, archivo: null });
    $("#entradaFoto").value = "";
    $("#ajustesFoto").hidden = true;
    $("#textoSubir").textContent = "Subir foto desde tu dispositivo";
    actualizar();
  }

  /* ---------- Descargar, compartir, copiar y carrito ---------- */
  function imagenVista() {
    pintarVista();
    return new Promise((resolver) => lienzo.toBlob(resolver, "image/png"));
  }

  async function descargar() {
    const blob = await imagenVista();
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "degy-cup-mi-taza.png";
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 4000);
    avisar("Descargando. Si no aparece, toma una captura");
  }

  async function compartir() {
    const blob = await imagenVista();
    const archivos = [new File([blob], "degy-cup-mi-taza.png", { type: "image/png" })];
    if (estado.archivo) archivos.push(estado.archivo);
    try {
      await navigator.share({ files: archivos, text: `${mensajeCompleto()}\n\nWhatsApp: ${CONFIG.whatsappVisible}` });
    } catch (error) {
      if (error.name !== "AbortError") avisar("No se pudo compartir. Adjunta la foto en el chat");
    }
  }

  async function copiar() {
    const mensaje = mensajeCompleto();
    try {
      await navigator.clipboard.writeText(mensaje);
    } catch {
      const caja = document.createElement("textarea");
      caja.value = mensaje;
      document.body.append(caja);
      caja.select();
      const copiado = document.execCommand("copy");
      caja.remove();
      if (!copiado) return avisar("No se pudo copiar. Abre el mensaje y cópialo");
    }
    avisar("Mensaje copiado");
  }

  function alCarrito() {
    const mini = document.createElement("canvas");
    mini.width = 160;
    mini.height = 150;
    pintarVista();
    mini.getContext("2d").drawImage(lienzo, 0, 0, mini.width, mini.height);
    agregarDiseno({
      resumen: [ESTILOS[estado.estilo].nombre, campo("texto"), estado.fondo.nombre].filter(Boolean).join(", "),
      mensaje: datosPedido(),
      miniatura: mini.toDataURL("image/jpeg", 0.8),
      conFoto: Boolean(estado.archivo),
    }, cantidad());
  }

  // Se llama desde el botón "Personalizar este estilo" del catálogo
  function usarModelo(producto) {
    estado.modelo = producto;
    elegirEstilo(producto.estilo);
    $("#personaliza").scrollIntoView();
    avisar(`Estilo listo, basado en "${producto.nombre}"`);
  }

  function iniciar() {
    crearEstilos();
    crearColores("colorFondo", CONFIG.coloresFondo, "fondo", "nombreFondo");
    crearColores("colorTexto", CONFIG.coloresTexto, "colorTexto", "nombreTexto");
    crearColores("colorTaza", CONFIG.coloresTaza, "colorTaza", "nombreTaza");

    const form = $("#formTaza");
    form.addEventListener("submit", (e) => e.preventDefault());
    ["texto", "frase", "notas", "cantidad", "ocasion"].forEach((id) =>
      $(`#${id}`).addEventListener("input", actualizar)
    );
    $("#numero").addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "");
      actualizar();
    });
    $("#cantidad").addEventListener("change", (e) => { e.target.value = cantidad(); });
    $("#letra").addEventListener("change", (e) => { estado.letra = e.target.value; actualizar(); });
    estado.letra = $("#letra").value;

    $("#entradaFoto").addEventListener("change", (e) => cargarFoto(e.target.files[0]));
    ["zoom", "posX", "posY"].forEach((id) =>
      $(`#${id}`).addEventListener("input", (e) => { estado[id] = Number(e.target.value); actualizar(); })
    );
    $("#quitarFoto").addEventListener("click", quitarFoto);

    const zona = $("#zonaSubir");
    zona.addEventListener("dragover", (e) => { e.preventDefault(); zona.classList.add("arrastrando"); });
    zona.addEventListener("dragleave", () => zona.classList.remove("arrastrando"));
    zona.addEventListener("drop", (e) => {
      e.preventDefault();
      zona.classList.remove("arrastrando");
      cargarFoto(e.dataTransfer.files[0]);
    });

    $(".editor__giro").addEventListener("click", (e) => {
      const boton = e.target.closest("button");
      if (!boton) return;
      estado.giro = Number(boton.dataset.giro);
      $$(".editor__giro button").forEach((b) => {
        b.classList.toggle("activo", b === boton);
        b.setAttribute("aria-pressed", b === boton);
      });
      actualizar();
    });

    $("#descargarVista").addEventListener("click", descargar);
    $("#compartirDiseno").addEventListener("click", compartir);
    $("#copiarMensaje").addEventListener("click", copiar);
    $("#agregarDiseno").addEventListener("click", alCarrito);

    // El botón de compartir solo aparece si el celular lo permite
    try {
      const prueba = new File(["x"], "x.png", { type: "image/png" });
      $("#compartirDiseno").hidden = !navigator.canShare?.({ files: [prueba] });
    } catch { /* navegador sin esta función */ }

    actualizar();
    // Vuelve a dibujar cuando las tipografías terminan de cargar
    Promise.all(Object.values(LETRAS).map((l) => document.fonts.load(`${l.peso} 40px ${l.familia}`)))
      .then(actualizar);
  }

  iniciar();
  return { usarModelo };
})();
