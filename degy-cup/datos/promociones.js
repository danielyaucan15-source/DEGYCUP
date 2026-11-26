/* =====================================================================
   PROMOCIONES Y OFERTAS
   Para ocultar una promoción escribe  activa: false
   Para crear otra, copia un bloque { ... }, y cámbiale los datos.

   color: "amarillo", "turquesa", "coral" o "oscuro"
   Los precios por mayor se editan en  datos/config.js
   ===================================================================== */

const PROMOCIONES = [
  {
    activa: true,
    color: "amarillo",
    titulo: "Oferta permanente",
    precio: "$6",
    nota: "+ envío",
    descripcion: "Taza personalizada con la foto o el diseño que tú quieras.",
    boton: "Pedir esta oferta",
    mensaje: "Hola DEGY CUP, quiero la oferta de taza personalizada a $6 + envío.",
  },
  {
    activa: true,
    color: "coral",
    titulo: "Set para dos",
    precio: "Cotízalo",
    nota: "",
    descripcion: "Dos tazas que combinan, para parejas o mejores amigos.",
    boton: "Cotizar mi set",
    mensaje: "Hola DEGY CUP, quiero cotizar un set de dos tazas que combinen.",
  },
  {
    activa: true,
    color: "turquesa",
    titulo: "Recuerdos para eventos",
    precio: "Desde $2.25",
    nota: "por mayor",
    descripcion: "Cumpleaños, bautizos, grados y empresas. El precio depende de la cantidad.",
    boton: "Cotizar para mi evento",
    mensaje: "Hola DEGY CUP, quiero cotizar tazas por mayor para un evento.",
  },

  // PLANTILLA para un descuento de temporada (está apagada).
  // Cambia los datos y pon activa: true cuando la quieras usar.
  {
    activa: false,
    color: "oscuro",
    titulo: "San Valentín",
    precio: "$0.00",
    nota: "hasta el 14 de febrero",
    descripcion: "Describe aquí tu descuento o paquete.",
    boton: "Aprovechar",
    mensaje: "Hola DEGY CUP, quiero la promoción de San Valentín.",
  },
];
