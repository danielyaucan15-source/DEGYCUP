# DEGY CUP: tienda virtual de tazas personalizadas

Tienda hecha con HTML, CSS y JavaScript. No necesita instalar programas de desarrollo, ni servicios de pago.

## 1. Abrir el proyecto en Visual Studio Code

1. Descarga **Visual Studio Code** (gratis) desde https://code.visualstudio.com e instálalo.
2. Descomprime `degy-cup.zip` (clic derecho > **Extraer todo**). No trabajes dentro del ZIP.
3. Abre VS Code > menú **File > Open Folder** (Archivo > Abrir carpeta).
4. Elige la carpeta `degy-cup`, la que contiene `index.html`.
5. Si pregunta si confías en los autores, responde que sí.

## 2. Ver la página en tu computadora

**Forma fácil:** haz doble clic en `index.html`. Se abre en tu navegador.

**Forma recomendada (se actualiza sola al guardar):**

1. En VS Code abre **Extensions** (`Ctrl + Shift + X`).
2. Busca **Live Server** (autor: Ritwick Dey) e instálala.
3. Clic derecho sobre `index.html` > **Open with Live Server**.
4. Edita un archivo, guarda con `Ctrl + S` y mira el cambio en el navegador.

Para ver cómo se ve en celular: en Chrome presiona `F12` y luego `Ctrl + Shift + M`.

En Mac usa `Cmd` en lugar de `Ctrl`.

## 3. Qué hay en cada archivo

| Archivo o carpeta | Para qué sirve | ¿Lo editas? |
|---|---|---|
| `datos/config.js` | WhatsApp, TikTok, precio base, precios por mayor, colores del personalizador | **Sí** |
| `datos/productos.js` | Productos, precios, fotos y categorías | **Sí** |
| `datos/promociones.js` | Ofertas | **Sí** |
| `index.html` | Textos de la página | Sí |
| `style.css` | Colores y apariencia | Sí |
| `imagenes/` | Logo, banner y fotos | Sí |
| `script.js` | Menú, catálogo, buscador, carrito | Normalmente no |
| `personalizador.js` | Personalizador | Solo para crear estilos |
| `taza.js` | Dibuja la taza de la vista previa | No |
| `fuentes.css` | Tipografías | No |

**Antes de editar, haz una copia de la carpeta.** Si algo se daña, vuelves a la copia.

## 4. Cambiar los colores

Abre `style.css`. Al inicio está el bloque `:root`:

```css
:root {
  --turquesa: #0cc0d8;        /* color principal de la marca */
  --tinta: #0c1d3a;           /* textos y botones oscuros */
  --amarillo: #ffc93c;        /* sello de precio y ofertas */
  --coral: #ff5a76;           /* detalles y contador */
  ...
}
```

Cambia el código del color (en VS Code, pasa el mouse sobre el cuadrito de color para abrir el selector).

Los colores que el **cliente** puede elegir para su taza están en `datos/config.js` (`coloresTaza`, `coloresFondo`, `coloresTexto`).

## 5. Agregar un producto

1. Copia tu foto a `imagenes/productos/`. Usa nombres simples: `taza-goku-1.jpg` (sin espacios ni tildes).
2. Abre `datos/productos.js`.
3. Pega este bloque justo antes del `];` que está al final:

```js
  {
    id: "anime-03",
    nombre: "Nombre de tu taza",
    categoria: "anime",
    precio: 6,
    descripcion: "Descripción corta.",
    imagenes: ["imagenes/productos/taza-goku-1.jpg"],
    esEjemplo: false,
    destacado: true,
    visible: true,
    estilo: "foto",
  },
```

4. Guarda y recarga la página. El producto ya tiene botón de WhatsApp, carrito, buscador y filtro.

Reglas:

- El `id` no se repite.
- `categoria` puede ser: `anime`, `kpop`, `parejas`, `cumpleanos`, `amistad`, `peliculas`, `deportes` o `personalizado`.
- No borres comillas ni comas.
- Para varias fotos: `imagenes: ["imagenes/productos/a.jpg", "imagenes/productos/b.jpg"],`
- Para ocultar un producto sin borrarlo: `visible: false`.

**Categoría nueva:** agrega una línea en la lista `CATEGORIAS`, por ejemplo `{ id: "mascotas", nombre: "Mascotas" },`

## 6. Cambiar fotografías

Las imágenes incluidas son **ilustraciones de ejemplo**, no fotos de tus productos.

**Producto:** copia tu foto a `imagenes/productos/`, cambia la ruta en `imagenes: [...]` y pon `esEjemplo: false` (así desaparece la etiqueta "Ejemplo"). En los productos de ejemplo, reemplaza toda la línea `fotosEjemplo("...")` por tu lista.

**Banner principal:** copia tu foto a `imagenes/` y en `datos/config.js` cambia:

```js
portada: "imagenes/mi-banner.jpg",
portadaEsEjemplo: false,
```

Después cambia en `index.html` el texto `alt="..."` de la imagen `fotoPortada` para que describa tu foto.

**Logo:** el incluido (`imagenes/logo.svg`) es una recreación hecha a partir de tu captura. Para usar el original, guárdalo con el nombre `logo.png` en `imagenes/` y reemplaza `imagenes/logo.svg` por `imagenes/logo.png` en `index.html` y `script.js` (`Ctrl + Shift + H` reemplaza en todos los archivos).

Consejos para tus fotos: cuadradas, de unos 1000 x 1000 píxeles, en JPG o WebP, de menos de 300 KB, con luz natural y fondo limpio. El sitio https://squoosh.app reduce el peso gratis.

Las mayúsculas importan al publicar: `Foto.JPG` y `foto.jpg` son archivos distintos.

## 7. Cambiar textos y precios

**Textos:** en `index.html`, busca con `Ctrl + F` la frase que quieres cambiar y edita solo el texto que está entre las etiquetas, por ejemplo `<h2>Diseños destacados</h2>`. La ubicación "Ecuador" y la descripción del pie de página también están ahí.

**Precios** (si cambia el precio de la taza, revisa los tres lugares):

| Qué | Dónde |
|---|---|
| Sello del banner y personalizador | `datos/config.js` > `precioBase` |
| Cada producto | `datos/productos.js` > `precio` |
| Tarjetas de ofertas | `datos/promociones.js` > `precio` y `mensaje` |
| Tabla por mayor | `datos/config.js` > `preciosPorMayor` |

Escribe los decimales con punto: `7.50`. Si cambias el precio por mayor más bajo, actualiza también el texto "Desde $2.25" en `promociones.js`.

## 8. Cambiar el número de WhatsApp

En `datos/config.js`:

```js
whatsapp: "593998222519",     // 593 + número sin el primer 0
whatsappVisible: "0998222519" // como se muestra
```

Todos los botones se actualizan solos. El número aparece además como respaldo en `index.html` (contacto y aviso sin JavaScript): búscalo con `Ctrl + F`.

## 9. Publicar para que entren desde TikTok

Abrir el archivo en tu computadora solo lo ves tú. Para tener un enlace público hay opciones con plan gratuito (sus condiciones pueden cambiar):

- **Netlify Drop:** entra a https://app.netlify.com/drop y arrastra la carpeta `degy-cup`. Crea una cuenta gratuita para conservar el sitio.
- **GitHub Pages:** sube el contenido de la carpeta a un repositorio y activa **Settings > Pages**.
- **Cloudflare Pages:** permite subir la carpeta directamente.

Luego pon el enlace en tu perfil de TikTok (si tu cuenta tiene disponible esa opción) o compártelo por mensaje. Cada vez que edites algo, vuelve a subir la carpeta.

## 10. Lo que conviene saber

- **No hay pagos en línea.** El pedido se cierra por WhatsApp; tú confirmas precio, envío y pago.
- **Las fotos no se envían solas.** WhatsApp no permite adjuntarlas desde un enlace: el cliente las manda en el chat. En algunos celulares aparece el botón "Compartir foto y diseño".
- **El navegador de TikTok** puede bloquear descargas o la apertura de WhatsApp. Si pasa, el cliente debe tocar los tres puntos y elegir "Abrir en el navegador".
- El carrito se guarda solo en el dispositivo del cliente.
- **Diseños con personajes, artistas o equipos:** pertenecen a sus dueños. Revisa qué permisos necesitas antes de venderlos o publicar sus imágenes.

## 11. Si algo deja de funcionar

| Problema | Solución |
|---|---|
| No aparecen productos | Falta una coma o comilla en `datos/`. En VS Code aparece subrayado en rojo. En el navegador, `F12` > **Console** muestra la línea |
| Se ve el logo en lugar de una foto | La ruta o el nombre del archivo no coincide |
| El cambio no se ve | Guarda (`Ctrl + S`) y recarga con `Ctrl + F5` |
| El carrito muestra datos viejos | Usa "Vaciar carrito" |
