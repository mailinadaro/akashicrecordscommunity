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

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 2560px;
      height: 1440px;
      overflow: hidden;
      background: #14051f;
      font-family: "Montserrat", "Segoe UI", Arial, sans-serif;
      color: #ffffff;
      -webkit-font-smoothing: antialiased;
    }

    .canvas {
      position: relative;
      width: 2560px;
      height: 1440px;
      overflow: hidden;
      isolation: isolate;
    }

    /* Fondo cósmico 2K oficial del evento a canvas completo (TV 2560x1440) */
    .bg-art {
      position: absolute;
      inset: 0;
      width: 2560px;
      height: 1440px;
      object-fit: cover;
      object-position: center 47%;
      z-index: -3;
    }

    /* Scrim atmosférico: mantiene vivos los bordes de TV/Desktop y asegura contraste AAA en la banda central */
    .scrim {
      position: absolute;
      inset: 0;
      z-index: -2;
      background:
        radial-gradient(ellipse 66% 35% at 45% 50%, rgba(16, 4, 26, 0.80) 0%, rgba(20, 6, 32, 0.50) 64%, rgba(16, 4, 26, 0.20) 100%),
        linear-gradient(180deg, rgba(16, 4, 26, 0.54) 0%, rgba(16, 4, 26, 0.16) 32%, rgba(16, 4, 26, 0.16) 68%, rgba(16, 4, 26, 0.58) 100%);
    }

    /* Franja sutil dorada editorial arriba y abajo de la banda Desktop (y=508..931) */
    .desktop-hairline-top,
    .desktop-hairline-bottom {
      position: absolute;
      left: 0;
      width: 2560px;
      height: 1px;
      z-index: 1;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(232, 190, 139, 0.14) 18%,
        rgba(232, 190, 139, 0.34) 50%,
        rgba(232, 190, 139, 0.14) 82%,
        transparent 100%
      );
    }
    .desktop-hairline-top { top: 508px; }
    .desktop-hairline-bottom { top: 931px; }

    /* ZONA SEGURA UNIVERSAL YOUTUBE: 1546 x 423 px centrada (x: 507..2053, y: 508..931) */
    .safe-zone {
      position: absolute;
      left: 507px;
      top: 508px;
      width: 1546px;
      height: 423px;
      padding: 24px 48px;
      display: grid;
      grid-template-columns: 960px 490px;
      align-items: center;
      z-index: 2;
    }

    .copy {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 11px;
      padding-right: 16px;
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .logo {
      height: 40px;
      width: auto;
      object-fit: contain;
      filter: brightness(1.24) drop-shadow(0 3px 14px rgba(206, 139, 52, 0.45));
    }

    .brand-sep {
      width: 1px;
      height: 24px;
      background: rgba(232, 190, 139, 0.48);
    }

    .kicker {
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #ecc493;
      text-shadow: 0 2px 14px rgba(10, 2, 18, 0.92);
    }

    .title {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 116px;
      font-weight: 500;
      line-height: 0.92;
      letter-spacing: -0.015em;
      color: #ffffff;
      text-shadow: 0 8px 34px rgba(10, 2, 18, 0.88);
      margin-top: 2px;
    }

    .subtitle {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-style: italic;
      font-weight: 400;
      font-size: 42px;
      line-height: 1.18;
      padding-bottom: 4px;
      color: #f7e3c6;
      text-shadow: 0 4px 20px rgba(10, 2, 18, 0.92);
    }

    .meta-row {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-top: 8px;
    }

    .date-pill {
      display: inline-flex;
      align-items: center;
      padding: 11px 24px;
      border-radius: 6px;
      border: 1px solid rgba(255, 241, 217, 0.58);
      background: linear-gradient(135deg, #f2cea4 0%, #ce8b34 100%);
      color: #160521;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.13em;
      text-transform: uppercase;
      white-space: nowrap;
      box-shadow: 0 10px 28px rgba(206, 139, 52, 0.4);
    }

    .time-text {
      font-size: 18.5px;
      font-weight: 500;
      color: #f6e2c6;
      letter-spacing: 0.02em;
      text-shadow: 0 2px 14px rgba(10, 2, 18, 0.94);
      white-space: nowrap;
    }

    .time-text strong {
      color: #ffffff;
      font-weight: 600;
    }

    /* Retrato de Tamara dentro del borde derecho de la zona segura, fundiéndose suavemente hacia abajo para TV */
    .visual {
      position: relative;
      width: 490px;
      height: 423px;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      overflow: visible;
    }

    .halo {
      position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      width: 470px;
      height: 470px;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgba(240, 202, 152, 0.44) 0%,
        rgba(206, 139, 52, 0.18) 46%,
        transparent 72%
      );
      filter: blur(24px);
      z-index: 0;
    }

    .portrait {
      position: relative;
      z-index: 1;
      width: 416px;
      height: auto;
      margin-top: 2px;
      filter: brightness(0.97) contrast(1.03) drop-shadow(0 16px 36px rgba(12, 3, 20, 0.72));
      -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent 98%);
      mask-image: linear-gradient(to bottom, #000 72%, transparent 98%);
    }

    /* Etiqueta discreta inferior en zona de TV (solo visible en Smart TV, refuerza marca) */
    .tv-url {
      position: absolute;
      left: 0;
      bottom: 84px;
      width: 2560px;
      text-align: center;
      font-size: 20px;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(246, 226, 198, 0.78);
      text-shadow: 0 3px 16px rgba(10, 2, 18, 0.9);
      z-index: 2;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <img class="bg-art" src="${bgUri}" alt="" />
    <div class="scrim"></div>
    <div class="desktop-hairline-top"></div>
    <div class="desktop-hairline-bottom"></div>

    <div class="safe-zone">
      <div class="copy">
        <div class="brand-row">
          <img class="logo" src="${logoUri}" alt="Akashic Records Community" />
          <span class="brand-sep"></span>
          <span class="kicker">Cierre Akáshico de Fin de Año</span>
        </div>

        <h1 class="title">Entre Dos Ciclos</h1>

        <p class="subtitle">Integrar tu 2026 y abrirte con claridad al 2027</p>

        <div class="meta-row">
          <span class="date-pill">12 de Diciembre · Online y Gratis</span>
          <span class="time-text"><strong>10:00 a 12:00 hs</strong> (México) · con Tamara Ciriza</span>
        </div>
      </div>

      <div class="visual">
        <div class="halo"></div>
        <img class="portrait" src="${tamaraUri}" alt="Tamara Ciriza" />
      </div>
    </div>

    <div class="tv-url">web.akashicrecordscommunity.com/entre-dos-ciclos</div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 2560, height: 1440 },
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

const fullOut = path.join(OUT_DIR, "youtube-banner-entre-dos-ciclos-2560x1440.jpg");
await page.screenshot({
  path: fullOut,
  type: "jpeg",
  quality: 92,
  clip: { x: 0, y: 0, width: 2560, height: 1440 },
});

const safePreviewOut = path.join(OUT_DIR, "_preview-safe-zone-1546x423.jpg");
await page.screenshot({
  path: safePreviewOut,
  type: "jpeg",
  quality: 90,
  clip: { x: 507, y: 508, width: 1546, height: 423 },
});

const desktopPreviewOut = path.join(OUT_DIR, "_preview-desktop-2560x423.jpg");
await page.screenshot({
  path: desktopPreviewOut,
  type: "jpeg",
  quality: 90,
  clip: { x: 0, y: 508, width: 2560, height: 423 },
});

await browser.close();

const stat = fs.statSync(fullOut);
console.log("OUTPUT:", fullOut);
console.log("SIZE_KB:", (stat.size / 1024).toFixed(1), "KB (", (stat.size / (1024 * 1024)).toFixed(2), "MB )");
