import fs from "node:fs";
import path from "node:path";

/**
 * Akashic Records Community — Brand Asset & Theme Catalog
 * Centralizes verified local assets from `public/` and `workspace/stories/assets/`
 * plus official palette tokens from `src/styles/tokens.css` and
 * `workspace/context/estiloCarruseles.md`.
 */

export const BRAND_ASSETS = {
  // Surfaces & cosmic backgrounds
  pergamino: "public/texturas/2.png",
  "pergamino-alt": "public/texturas/3.png",
  "cosmos-2k": "public/entre ciclos/Screenshot_2026-11-20_175636.png_b58ab2ce_2K.jpg",

  // Official transparent logos
  "logo-light": "public/logos/logo2.png", // Gold + dark text (for parchment/light bg)
  "logo-dark": "public/logos/logo1-trimmed.png", // Gold + white text (for cosmic/dark bg)

  // Tamara portraits
  "tamara-cutout": "public/tamara/tamara_cutout_adapted.png",
  "tamara-transparent": "public/tamara/tamara_transparent.png",

  // Transparent vintage gold engravings
  vela: "public/grabados antiguos/vela.png",
  libro: "public/grabados antiguos/libro.png",
  astrolabio: "public/grabados antiguos/vector astrolabio.png",
  flores: "public/grabados antiguos/vector flores.png",
  "mano-pluma": "public/grabados antiguos/vector mano y pluma.png",
  "fases-lunares":
    "public/grabados antiguos/Negro y Beige Vintage Galaxia Oscuro Sin Texto Fondo de Pantalla para Teléfono (1).png",

  // Curated editorial photo pool (reusable across 7-day campaign)
  "photo-vela": "workspace/stories/assets/dia-01-s1-vela.jpg",
  "photo-cuaderno": "workspace/stories/assets/dia-01-s3-cuaderno.jpg",
};

export const BRAND_PALETTES = {
  // Palette A (estiloCarruseles.md): Luminosa / Umbral — Cierres de ciclo y encuentros
  luminosa: {
    paperBase: "#F3E8D8",
    paperSecondary: "#E9DAC4",
    ink: "#3B1F2B",
    inkBody: "#4E3934",
    inkMuted: "#765C56",
    plumDeep: "#331E45",
    plumNocturnal: "#221329",
    plumCosmic: "#160521",
    goldBright: "#CE8B34",
    goldSolar: "#D69634",
    goldLight: "#DFB084",
    goldCream: "#F7E3C6",
    cream: "#FAF3E8",
    washRose: "rgba(226, 164, 173, 0.56)",
    washGold: "rgba(223, 176, 132, 0.52)",
    washMauve: "rgba(184, 155, 184, 0.44)",
    accentLine: "rgba(148, 101, 51, 0.36)",
  },

  // Palette B (estiloCarruseles.md): Botánica / Novedades
  botanica: {
    paperBase: "#F5EFE6",
    paperSecondary: "#EBE0CE",
    ink: "#1E3D31",
    inkBody: "#3E4A41",
    inkMuted: "#6B675E",
    plumDeep: "#1E3D31",
    plumNocturnal: "#193228",
    plumCosmic: "#13241D",
    goldBright: "#C87E1E",
    goldSolar: "#D69634",
    goldLight: "#DFB084",
    goldCream: "#F5E9D6",
    cream: "#FAF6EE",
    washRose: "rgba(232, 163, 148, 0.52)",
    washGold: "rgba(214, 150, 52, 0.36)",
    washMauve: "rgba(140, 90, 112, 0.34)",
    accentLine: "rgba(200, 126, 30, 0.38)",
  },

  // Palette C (estiloCarruseles.md): Sombra / Profundidad
  sombra: {
    paperBase: "#F1E9DD",
    paperSecondary: "#E5D7C4",
    ink: "#3B1F2B",
    inkBody: "#4A312F",
    inkMuted: "#785D59",
    plumDeep: "#331E45",
    plumNocturnal: "#221329",
    plumCosmic: "#160521",
    goldBright: "#C89B54",
    goldSolar: "#D69634",
    goldLight: "#DFB084",
    goldCream: "#F5E9D6",
    cream: "#FAF3E8",
    washRose: "rgba(168, 40, 37, 0.22)",
    washGold: "rgba(200, 155, 84, 0.44)",
    washMauve: "rgba(142, 31, 34, 0.20)",
    accentLine: "rgba(148, 101, 51, 0.40)",
  },
};

const uriCache = new Map();

export function resolveAssetUri(rootDir, keyOrPath) {
  if (!keyOrPath) return "";
  const relPath = BRAND_ASSETS[keyOrPath] || keyOrPath;
  const fullPath = path.isAbsolute(relPath) ? relPath : path.join(rootDir, relPath);

  if (uriCache.has(fullPath)) return uriCache.get(fullPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Brand asset not found: ${fullPath} (key: "${keyOrPath}")`);
  }

  const ext = path.extname(fullPath).toLowerCase();
  const mime =
    ext === ".png"
      ? "image/png"
      : ext === ".webp"
        ? "image/webp"
        : ext === ".svg"
          ? "image/svg+xml"
          : "image/jpeg";
  const dataUri = `data:${mime};base64,${fs.readFileSync(fullPath).toString("base64")}`;
  uriCache.set(fullPath, dataUri);
  return dataUri;
}
