/* =====================================================================
   DIBUJO DE LA TAZA (vista previa)
   Toma un diseño plano (un "canvas") y lo envuelve sobre una taza.
   Normalmente NO necesitas editar este archivo.
   ===================================================================== */

const Taza = (() => {
  // Medidas de la taza sobre un lienzo de 1000 x 1000
  const R = 235;            // radio
  const ARRIBA = 250;       // borde superior
  const ABAJO = 770;        // borde inferior
  const CURVA = 46;         // perspectiva
  const MARGEN = 20;        // espacio blanco arriba y abajo del diseño
  const ANGULO = 2.62;      // cuánto envuelve el diseño (radianes)

  // Aclara (cantidad > 0) u oscurece (cantidad < 0) un color #rrggbb
  function tono(hex, cantidad) {
    const n = parseInt(hex.slice(1), 16);
    const canal = (v) =>
      Math.round(cantidad > 0 ? v + (255 - v) * cantidad : v * (1 + cantidad));
    return `rgb(${canal(n >> 16)}, ${canal((n >> 8) & 255)}, ${canal(n & 255)})`;
  }

  function sombra(ctx, cx) {
    ctx.save();
    ctx.translate(cx + 20, ABAJO + 36);
    ctx.scale(1, 0.18);
    const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 360);
    g.addColorStop(0, "rgba(6, 30, 50, .38)");
    g.addColorStop(1, "rgba(6, 30, 50, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 360, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function asa(ctx, cx, lado, color) {
    const x = cx + lado * (R - 14);
    const trazo = (ancho, estilo, dx = 0, dy = 0) => {
      ctx.beginPath();
      ctx.moveTo(x + dx, 355 + dy);
      ctx.bezierCurveTo(
        x + lado * 205 + dx, 315 + dy,
        x + lado * 200 + dx, 645 + dy,
        x + dx, 662 + dy
      );
      ctx.lineWidth = ancho;
      ctx.strokeStyle = estilo;
      ctx.lineCap = "round";
      ctx.stroke();
    };
    trazo(62, tono(color, -0.24));
    trazo(46, tono(color, -0.07), -lado * 2, -2);
    trazo(14, "rgba(255,255,255,.55)", -lado * 6, -9);
  }

  function siluetaCuerpo(ctx, cx) {
    ctx.beginPath();
    ctx.ellipse(cx, ARRIBA, R, CURVA, 0, Math.PI, Math.PI * 2);
    ctx.lineTo(cx + R, ABAJO - 16);
    ctx.quadraticCurveTo(cx + R - 2, ABAJO + 2, cx + R - 22, ABAJO + 8);
    ctx.ellipse(cx, ABAJO + 4, R - 22, CURVA, 0, 0.04, Math.PI - 0.04);
    ctx.quadraticCurveTo(cx - R + 2, ABAJO + 2, cx - R, ABAJO - 16);
    ctx.closePath();
  }

  // Envuelve el diseño cortándolo en franjas verticales muy finas
  function envolver(ctx, cx, arte, giro) {
    const alto = ABAJO - ARRIBA - MARGEN * 2;
    const paso = 1;
    for (let i = 0; i < R * 2; i += paso) {
      const a = Math.asin(Math.max(-1, Math.min(1, (i - R) / R)));
      const b = Math.asin(Math.max(-1, Math.min(1, (i + paso - R) / R)));
      const u1 = (a + giro) / ANGULO + 0.5;
      const u2 = (b + giro) / ANGULO + 0.5;
      if (u2 <= 0 || u1 >= 1) continue;
      const sx = Math.max(0, u1) * arte.width;
      const sw = Math.max(1, Math.min(arte.width - sx, (u2 - u1) * arte.width));
      const y = ARRIBA + CURVA * Math.cos((a + b) / 2) + MARGEN;
      ctx.drawImage(arte, sx, 0, sw, arte.height, cx - R + i, y, paso + 0.7, alto);
    }
  }

  function luces(ctx, cx) {
    const g = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
    g.addColorStop(0.0, "rgba(8,24,48,.34)");
    g.addColorStop(0.1, "rgba(8,24,48,.10)");
    g.addColorStop(0.2, "rgba(255,255,255,0)");
    g.addColorStop(0.27, "rgba(255,255,255,.30)");
    g.addColorStop(0.33, "rgba(255,255,255,.05)");
    g.addColorStop(0.42, "rgba(255,255,255,0)");
    g.addColorStop(0.72, "rgba(8,24,48,.03)");
    g.addColorStop(0.9, "rgba(8,24,48,.17)");
    g.addColorStop(1.0, "rgba(8,24,48,.36)");
    ctx.fillStyle = g;
    ctx.fillRect(cx - R, ARRIBA - CURVA, R * 2, ABAJO - ARRIBA + CURVA * 3);
  }

  function borde(ctx, cx, interior) {
    // Aro superior
    ctx.beginPath();
    ctx.ellipse(cx, ARRIBA, R, CURVA, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f4f7f8";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(8,24,48,.22)";
    ctx.stroke();
    // Interior
    const g = ctx.createLinearGradient(cx - R, ARRIBA - CURVA, cx + R, ARRIBA + CURVA);
    g.addColorStop(0, tono(interior, -0.12));
    g.addColorStop(0.45, tono(interior, -0.30));
    g.addColorStop(1, tono(interior, -0.04));
    ctx.beginPath();
    ctx.ellipse(cx, ARRIBA + 2, R - 15, CURVA - 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }

  /**
   * Dibuja una taza.
   * ctx      contexto del canvas de destino
   * arte     canvas con el diseño plano (recomendado 1000 x 800)
   * opciones { x, y, tam, asa: "derecha"|"izquierda", color, giro, inclinacion }
   */
  function dibujar(ctx, arte, opciones = {}) {
    const {
      x = 0, y = 0, tam = 1000,
      asa: ladoAsa = "derecha", color = "#ffffff",
      giro = 0, inclinacion = 0,
    } = opciones;
    const lado = ladoAsa === "derecha" ? 1 : -1;
    const cx = 500 - lado * 45;

    ctx.save();
    ctx.translate(x + tam / 2, y + tam / 2);
    ctx.rotate(inclinacion);
    ctx.scale(tam / 1000, tam / 1000);
    ctx.translate(-500, -500);

    sombra(ctx, cx);
    asa(ctx, cx, lado, color);

    ctx.save();
    siluetaCuerpo(ctx, cx);
    ctx.fillStyle = "#fbfcfd";
    ctx.fill();
    ctx.clip();
    envolver(ctx, cx, arte, giro);
    luces(ctx, cx);
    ctx.restore();

    borde(ctx, cx, color);
    ctx.restore();
  }

  return { dibujar, tono };
})();
