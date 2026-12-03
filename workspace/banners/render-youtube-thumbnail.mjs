import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "workspace", "banners");
fs.mkdirSync(OUT_DIR, { recursive: true });

function toDataUri(relPath, mime) {
  const buf = fs.readFileSync(path.join(ROOT, relPath));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const bgUri = toDataUri(
  "public/entre ciclos/Screenshot_2026-11-20_175636.png_b58ab2ce_2K.jpg",
  "image/jpeg"
);
const tamaraUri = toDataUri("public/tamara/tamara_cutout_adapted.png", "image/png");
const logoUri = toDataUri("public/logos/logo1-trimmed.png", "image/png");

// Official Lucide BellRing icon markup from node_modules/lucide-react
const bellRingSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M22 8c0-2.3-.8-4.3-2-6"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path><path d="M4 2C2.8 3.7 2 5.7 2 8"></path></svg>`;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Montserrat:wght@500;600;700;800&display=swap"
    rel="stylesheet"
  />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1280px;
      height: 720px;
      overflow: hidden;
      background: #14051f;
      font-family: "Montserrat", "Segoe UI", Arial, sans-serif;
      color: #ffffff;
      -webkit-font-smoothing: antialiased;
    }

    .thumb {
      position: relative;
      width: 1280px;
      height: 720px;
      overflow: hidden;
      isolation: isolate;
    }

    /* Fondo cósmico 2K oficial del evento */
    .bg-art {
      position: absolute;
      inset: 0;
      width: 1280px;
      height: 720px;
      object-fit: cover;
      object-position: center 62%;
      z-index: -3;
    }

    /* Scrim direccional de alto contraste para lectura instantánea incluso en feeds móviles pequeños */
    .scrim {
      position: absolute;
      inset: 0;
      z-index: -2;
      background:
        linear-gradient(
          98deg,
          rgba(16, 4, 26, 0.94) 0%,
          rgba(22, 6, 35, 0.84) 48%,
          rgba(22, 6, 35, 0.34) 76%,
          rgba(16, 4, 26, 0.28) 100%
        ),
        linear-gradient(
          180deg,
          rgba(16, 4, 26, 0.42) 0%,
          transparent 36%,
          rgba(16, 4, 26, 0.56) 100%
        );
    }

    /* Marco sutil interior dorado para destacar en feeds oscuros y claros de YouTube */
    .frame-glow {
      position: absolute;
      inset: 14px;
      border-radius: 14px;
      border: 1px solid rgba(232, 190, 139, 0.24);
      pointer-events: none;
      z-index: 4;
    }

    /* Columna izquierda: empaquetado de alto impacto para CTR + Notificarme */
    .left {
      position: absolute;
      left: 62px;
      top: 52px;
      bottom: 50px;
      width: 690px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      z-index: 3;
    }

    .top-bar {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .live-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 20px;
      border-radius: 999px;
      background: rgba(20, 5, 32, 0.88);
      border: 1.5px solid rgba(240, 202, 152, 0.6);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #ffffff;
      white-space: nowrap;
    }

    /* Punto semántico de transmisión en vivo */
    .live-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #e12d39;
      box-shadow: 0 0 0 4px rgba(225, 45, 57, 0.28);
      flex-shrink: 0;
    }

    .time-chip {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #f4d3a8;
      text-shadow: 0 3px 14px rgba(10, 2, 18, 0.95);
      white-space: nowrap;
    }

    .headline-group {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 6px;
    }

    .kicker {
      font-size: 21px;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #eab97f;
      text-shadow: 0 3px 16px rgba(10, 2, 18, 0.95);
    }

    .title {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 124px;
      font-weight: 600;
      line-height: 0.88;
      letter-spacing: -0.02em;
      color: #ffffff;
      text-shadow:
        0 8px 34px rgba(10, 2, 18, 0.92),
        0 2px 6px rgba(10, 2, 18, 0.85);
    }

    .subtitle {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-style: italic;
      font-weight: 500;
      font-size: 40px;
      line-height: 1.16;
      padding-bottom: 4px;
      color: #faead2;
      text-shadow: 0 4px 18px rgba(10, 2, 18, 0.95);
      max-width: 640px;
    }

    /* Bloque inferior izquierdo: CTA directo de notificaciones (100% libre del badge de YouTube abajo a la derecha) */
    .cta-stack {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }

    .notify-pill {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      padding: 16px 30px;
      border-radius: 10px;
      border: 2px solid rgba(255, 244, 224, 0.72);
      background: linear-gradient(135deg, #f5d3a8 0%, #ce8b34 100%);
      color: #160521;
      font-size: 23px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      white-space: nowrap;
      box-shadow:
        0 14px 36px rgba(206, 139, 52, 0.48),
        0 4px 14px rgba(0, 0, 0, 0.45);
    }

    .brand-foot {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .logo {
      height: 28px;
      width: auto;
      object-fit: contain;
      filter: brightness(1.25) drop-shadow(0 2px 10px rgba(206, 139, 52, 0.45));
    }

    .free-tag {
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(250, 234, 210, 0.9);
      text-shadow: 0 2px 10px rgba(10, 2, 18, 0.95);
    }

    .free-sep {
      width: 1px;
      height: 16px;
      background: rgba(232, 190, 139, 0.45);
    }

    /* Columna derecha: retrato grande y luminoso de Tamara con mirada directa */
    .portrait-wrap {
      position: absolute;
      right: 14px;
      bottom: 0;
      width: 560px;
      height: 700px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 2;
      pointer-events: none;
    }

    .halo {
      position: absolute;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      width: 520px;
      height: 520px;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgba(245, 206, 152, 0.52) 0%,
        rgba(206, 139, 52, 0.22) 45%,
        transparent 72%
      );
      filter: blur(26px);
      z-index: 0;
    }

    .portrait {
      position: relative;
      z-index: 1;
      height: 675px;
      width: auto;
      object-fit: contain;
      object-position: bottom center;
      filter: brightness(0.98) contrast(1.04) drop-shadow(0 18px 42px rgba(10, 2, 18, 0.72));
    }
  </style>
</head>
<body>
  <div class="thumb">
    <img class="bg-art" src="${bgUri}" alt="" />
    <div class="scrim"></div>
    <div class="frame-glow"></div>

    <div class="left">
      <div class="top-bar">
        <span class="live-badge">
          <span class="live-dot"></span>
          <span>EN VIVO · 12 DIC</span>
        </span>
        <span class="time-chip">10:00 HS MÉXICO</span>
      </div>

      <div class="headline-group">
        <p class="kicker">Cierre Akáshico de Fin de Año</p>
        <h1 class="title">Entre Dos<br />Ciclos</h1>
        <p class="subtitle">Integrar tu 2026 y abrirte al 2027</p>
      </div>

      <div class="cta-stack">
        <div class="notify-pill">
          ${bellRingSvg}
          <span>Activa la campanita</span>
        </div>

        <div class="brand-foot">
          <img class="logo" src="${logoUri}" alt="Akashic Records Community" />
          <span class="free-sep"></span>
          <span class="free-tag">Online y Gratuito</span>
        </div>
      </div>
    </div>

    <div class="portrait-wrap">
      <div class="halo"></div>
      <img class="portrait" src="${tamaraUri}" alt="Tamara Ciriza" />
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: 1,
});

await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(async () => {
  await document.fonts.ready;
});

const loadedFonts = await page.evaluate(() =>
  Array.from(document.fonts)
    .filter((f) => f.status === "loaded")
    .map((f) => `${f.family} (${f.weight} ${f.style})`)
);
console.log("LOADED_FONTS:", [...new Set(loadedFonts)].join(", "));

const outPath = path.join(OUT_DIR, "youtube-thumbnail-live-entre-dos-ciclos-1280x720.jpg");
await page.screenshot({
  path: outPath,
  type: "jpeg",
  quality: 94,
  clip: { x: 0, y: 0, width: 1280, height: 720 },
});

await browser.close();

const stat = fs.statSync(outPath);
console.log("OUTPUT:", outPath);
console.log("SIZE_KB:", (stat.size / 1024).toFixed(1), "KB (", (stat.size / (1024 * 1024)).toFixed(2), "MB )");
