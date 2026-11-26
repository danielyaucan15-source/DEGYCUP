/* =====================================================================
   CONFIGURACIÓN GENERAL DE LA TIENDA
   Cambia aquí tus datos. Guarda el archivo y recarga la página.
   Respeta las comillas "..." y las comas al final de cada línea.
   ===================================================================== */

const CONFIG = {
  nombre: "DEGY CUP",
  pais: "Ecuador",

  // WHATSAPP
  // Formato internacional, SIN el signo + y SIN el 0 inicial.
  // Ecuador: 593 + tu número sin el primer cero  (0998222519 -> 593998222519)
  whatsapp: "593998222519",
  // Así se muestra el número en la página:
  whatsappVisible: "0998222519",

  // REDES SOCIALES (solo el usuario, sin @)
  tiktok: "degy_cup",
  // En una de tus publicaciones aparece el Instagram "degycup".
  // Escríbelo entre las comillas si quieres mostrarlo en Contacto.
  instagram: "",

  // PRECIOS
  moneda: "$",
  precioBase: 6, // Precio de una taza personalizada (dólares)
  textoEnvio: "+ envío",

  // PRECIOS POR MAYOR (tazas sublimadas)
  // "hasta: null" significa "en adelante".
  preciosPorMayor: [
    { desde: 6,   hasta: 11,   precio: 4.00 },
    { desde: 12,  hasta: 49,   precio: 3.00 },
    { desde: 50,  hasta: 99,   precio: 2.50 },
    { desde: 100, hasta: null, precio: 2.25 },
  ],

  // FOTO PRINCIPAL DEL BANNER
  portada: "imagenes/portada.webp",
  portadaEsEjemplo: true, // Cambia a false cuando pongas una foto real

  // COLORES DISPONIBLES EN EL PERSONALIZADOR
  coloresTaza: [
    { nombre: "Blanco",   valor: "#ffffff" },
    { nombre: "Turquesa", valor: "#0cc0d8" },
    { nombre: "Negro",    valor: "#1b1f27" },
    { nombre: "Rojo",     valor: "#d9304f" },
    { nombre: "Rosado",   valor: "#ff8fb1" },
    { nombre: "Amarillo", valor: "#ffc93c" },
    { nombre: "Azul",     valor: "#2456c7" },
  ],
  coloresFondo: [
    { nombre: "Blanco",       valor: "#ffffff" },
    { nombre: "Celeste",      valor: "#c9f1f7" },
    { nombre: "Turquesa",     valor: "#0cc0d8" },
    { nombre: "Rosa pastel",  valor: "#ffd6e2" },
    { nombre: "Lila",         valor: "#ded2ff" },
    { nombre: "Amarillo",     valor: "#ffe28a" },
    { nombre: "Coral",        valor: "#ff5a76" },
    { nombre: "Azul noche",   valor: "#0c1d3a" },
    { nombre: "Negro",        valor: "#16181d" },
  ],
  coloresTexto: [
    { nombre: "Azul noche", valor: "#0c1d3a" },
    { nombre: "Blanco",     valor: "#ffffff" },
    { nombre: "Turquesa",   valor: "#067f92" },
    { nombre: "Rojo",       valor: "#c9183f" },
    { nombre: "Rosado",     valor: "#ff4f8b" },
    { nombre: "Morado",     valor: "#6a35c9" },
    { nombre: "Amarillo",   valor: "#ffc93c" },
    { nombre: "Negro",      valor: "#111111" },
  ],
};
