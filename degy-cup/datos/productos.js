/* =====================================================================
   PRODUCTOS DE LA TIENDA
   Este es el archivo que más vas a editar.

   PARA AGREGAR UN PRODUCTO:
   1. Copia un bloque completo, desde  {  hasta  },
   2. Pégalo antes del  ];  final.
   3. Cambia sus datos. El "id" NO se puede repetir.

   QUÉ SIGNIFICA CADA DATO:
   id          Código único, sin espacios ni tildes. Ej: "anime-03"
   nombre      Nombre que ve el cliente
   categoria   Debe ser el "id" de una categoría de la lista CATEGORIAS
   precio      Solo el número. Ej: 6  o  7.50
   descripcion Texto corto del producto
   imagenes    Lista de fotos. La primera es la principal
   esEjemplo   true  = muestra la etiqueta "Ejemplo" (imagen referencial)
               false = es una foto real de tu producto
   destacado   true  = aparece en "Diseños destacados" del inicio
   visible     false = lo ocultas sin borrarlo
   estilo      Estilo que se abre en el personalizador:
               "foto", "polaroid", "amor", "manga", "minimal" o "deportivo"
   ===================================================================== */

const CATEGORIAS = [
  { id: "anime",        nombre: "Anime" },
  { id: "kpop",         nombre: "K-pop" },
  { id: "parejas",      nombre: "Parejas" },
  { id: "cumpleanos",   nombre: "Cumpleaños" },
  { id: "amistad",      nombre: "Amor y amistad" },
  { id: "peliculas",    nombre: "Películas y series" },
  { id: "deportes",     nombre: "Fútbol y deportes" },
  { id: "personalizado", nombre: "Diseños personalizados" },
];

// Esta función crea las 3 rutas de las imágenes de ejemplo.
// Para tus fotos reales NO la necesitas: escribe las rutas a mano, así:
// imagenes: ["imagenes/productos/mi-foto-1.jpg", "imagenes/productos/mi-foto-2.jpg"],
function fotosEjemplo(nombre) {
  return [1, 2, 3].map((n) => `imagenes/productos/${nombre}-${n}.webp`);
}

const PRODUCTOS = [
  /* ---------- ANIME ---------- */
  {
    id: "anime-01",
    nombre: "Atardecer sakura",
    categoria: "anime",
    precio: 6,
    descripcion: "Estilo japonés con sol, montaña y pétalos. Podemos hacerlo con tu personaje favorito.",
    imagenes: fotosEjemplo("anime-sakura"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "manga",
  },
  {
    id: "anime-02",
    nombre: "Página de manga",
    categoria: "anime",
    precio: 6,
    descripcion: "Viñetas, líneas de velocidad y tu frase. Envíanos las imágenes de tu anime.",
    imagenes: fotosEjemplo("anime-manga"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "manga",
  },

  /* ---------- K-POP ---------- */
  {
    id: "kpop-01",
    nombre: "Neón fan",
    categoria: "kpop",
    precio: 6,
    descripcion: "Colores neón para tu grupo o tu bias. Tú eliges las fotos.",
    imagenes: fotosEjemplo("kpop-neon"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "polaroid",
  },
  {
    id: "kpop-02",
    nombre: "Photocards",
    categoria: "kpop",
    precio: 6,
    descripcion: "Tus fotos favoritas acomodadas como photocards alrededor de la taza.",
    imagenes: fotosEjemplo("kpop-photocards"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "polaroid",
  },

  /* ---------- PAREJAS ---------- */
  {
    id: "parejas-01",
    nombre: "Nuestras iniciales",
    categoria: "parejas",
    precio: 6,
    descripcion: "Dos iniciales, un corazón y la fecha que quieran recordar.",
    imagenes: fotosEjemplo("parejas-iniciales"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "amor",
  },
  {
    id: "parejas-02",
    nombre: "Pollitos enamorados",
    categoria: "parejas",
    precio: 6,
    descripcion: "Una ilustración tierna con tu mensaje para tu persona favorita.",
    imagenes: fotosEjemplo("parejas-pollitos"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "amor",
  },

  /* ---------- CUMPLEAÑOS ---------- */
  {
    id: "cumple-01",
    nombre: "Pastel de cumpleaños",
    categoria: "cumpleanos",
    precio: 6,
    descripcion: "Pastel, velas y confeti con el nombre de quien cumple años.",
    imagenes: fotosEjemplo("cumple-pastel"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "foto",
  },
  {
    id: "cumple-02",
    nombre: "Globos con nombre",
    categoria: "cumpleanos",
    precio: 6,
    descripcion: "Globos de colores y un nombre grande. Alegre para cualquier edad.",
    imagenes: fotosEjemplo("cumple-globos"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "foto",
  },

  /* ---------- AMOR Y AMISTAD ---------- */
  {
    id: "amistad-01",
    nombre: "Amigas por siempre",
    categoria: "amistad",
    precio: 6,
    descripcion: "Para tu mejor amiga o amigo. Agrega sus nombres o una foto juntos.",
    imagenes: fotosEjemplo("amistad-siempre"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "polaroid",
  },
  {
    id: "amistad-02",
    nombre: "Mi persona favorita",
    categoria: "amistad",
    precio: 6,
    descripcion: "Corazones y una frase bonita. Ideal para San Valentín y aniversarios.",
    imagenes: fotosEjemplo("amistad-favorita"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "amor",
  },

  /* ---------- PELÍCULAS Y SERIES ---------- */
  {
    id: "peliculas-01",
    nombre: "Noche de cine",
    categoria: "peliculas",
    precio: 6,
    descripcion: "Canguil y claqueta. Pídela con la película que más te gusta.",
    imagenes: fotosEjemplo("peliculas-cine"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "foto",
  },
  {
    id: "peliculas-02",
    nombre: "Un capítulo más",
    categoria: "peliculas",
    precio: 6,
    descripcion: "Para quienes maratonean series. Se adapta a tu serie favorita.",
    imagenes: fotosEjemplo("peliculas-serie"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "minimal",
  },

  /* ---------- FÚTBOL Y DEPORTES ---------- */
  {
    id: "deportes-01",
    nombre: "Camiseta con tu número",
    categoria: "deportes",
    precio: 6,
    descripcion: "Camiseta con nombre y número, en los colores de tu equipo.",
    imagenes: fotosEjemplo("deportes-camiseta"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "deportivo",
  },
  {
    id: "deportes-02",
    nombre: "Golazo",
    categoria: "deportes",
    precio: 6,
    descripcion: "Balón y explosión de color para fanáticos del fútbol.",
    imagenes: fotosEjemplo("deportes-gol"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "deportivo",
  },

  /* ---------- DISEÑOS PERSONALIZADOS ---------- */
  {
    id: "personalizado-01",
    nombre: "Collage de fotos",
    categoria: "personalizado",
    precio: 6,
    descripcion: "Varias fotos en una sola taza: familia, amigos o mascotas.",
    imagenes: fotosEjemplo("personalizado-collage"),
    esEjemplo: true,
    destacado: true,
    visible: true,
    estilo: "polaroid",
  },
  {
    id: "personalizado-02",
    nombre: "Foto y nombre",
    categoria: "personalizado",
    precio: 6,
    descripcion: "Tu foto en grande con un nombre. El regalo que nunca falla.",
    imagenes: fotosEjemplo("personalizado-foto"),
    esEjemplo: true,
    destacado: false,
    visible: true,
    estilo: "foto",
  },
];
