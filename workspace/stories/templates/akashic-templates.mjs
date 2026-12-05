import { resolveAssetUri } from "../brand-catalog.mjs";

/**
 * Akashic Records Community — 6 Reusable Story Archetypes (1080 × 1920 px)
 * Dual Aesthetic System:
 *   - 70% Canva Collage Parchment (`parchment-editorial`, `parchment-torn-photo`,
 *     `parchment-checklist`, `parchment-cta`)
 *   - 30% Cosmic Entre Dos Ciclos (`cosmic-event-hero`, `cosmic-tamara-cta`)
 *
 * Safe Zones enforced across all 6 archetypes:
 *   Top: 250 px | Bottom: 280 px | Sides: 80 px
 */

export function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Highlight a substring inside text with an organic watercolor brushstroke span
function applyWatercolorHighlight(text, highlightPhrase, tone = "rose") {
  const safe = escapeHtml(text);
  if (!highlightPhrase) return safe;
  const safePhrase = escapeHtml(highlightPhrase);
  const idx = safe.toLowerCase().indexOf(safePhrase.toLowerCase());
  if (idx === -1) return safe;
  const before = safe.slice(0, idx);
  const match = safe.slice(idx, idx + safePhrase.length);
  const after = safe.slice(idx + safePhrase.length);
  return `${before}<span class="wc-mark wc-${tone}">${match}</span>${after}`;
}

const GRAIN_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">
    <filter id="g">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#g)" opacity="0.42" />
  </svg>`
)}`;

const EIGHT_POINT_STAR = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M12 0.8L13.7 8.9L21.2 12L13.7 15.1L12 23.2L10.3 15.1L2.8 12L10.3 8.9L12 0.8Z" fill="currentColor"/>
</svg>`;

const MOON_PHASES_INLINE = `<svg width="176" height="22" viewBox="0 0 176 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M19 3.5C14.8 3.5 11.4 6.9 11.4 11C11.4 15.1 14.8 18.5 19 18.5C16.2 17.2 14.5 14.3 14.5 11C14.5 7.7 16.2 4.8 19 3.5Z" fill="currentColor" opacity="0.86"/>
  <path d="M52 3.5A7.5 7.5 0 1 0 52 18.5Z" fill="currentColor" opacity="0.88"/>
  <circle cx="52" cy="11" r="7.5" stroke="currentColor" stroke-width="1.15" opacity="0.72"/>
  <circle cx="88" cy="11" r="8" fill="currentColor"/>
  <path d="M124 3.5A7.5 7.5 0 1 1 124 18.5Z" fill="currentColor" opacity="0.88"/>
  <circle cx="124" cy="11" r="7.5" stroke="currentColor" stroke-width="1.15" opacity="0.72"/>
  <path d="M157 3.5C161.2 3.5 164.6 6.9 164.6 11C164.6 15.1 161.2 18.5 157 18.5C159.8 17.2 161.5 14.3 161.5 11C161.5 7.7 159.8 4.8 157 3.5Z" fill="currentColor" opacity="0.86"/>
</svg>`;

// Organic torn-paper clipPath polygons (in percentage coordinates via objectBoundingBox)
const TORN_CLIP_DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <clipPath id="torn-card-a" clipPathUnits="objectBoundingBox">
      <polygon points="
        0.012,0.018 0.06,0.008 0.14,0.015 0.23,0.005 0.34,0.014 0.46,0.006 0.58,0.016 0.71,0.007 0.83,0.015 0.93,0.008 0.988,0.017
        0.994,0.12 0.984,0.24 0.995,0.38 0.985,0.52 0.993,0.66 0.984,0.80 0.992,0.92 0.984,0.986
        0.91,0.994 0.80,0.983 0.69,0.995 0.57,0.984 0.45,0.993 0.33,0.982 0.21,0.994 0.11,0.985 0.018,0.991
        0.008,0.88 0.017,0.74 0.006,0.60 0.016,0.46 0.007,0.31 0.016,0.16
      " />
    </clipPath>
    <clipPath id="torn-card-b" clipPathUnits="objectBoundingBox">
      <polygon points="
        0.016,0.012 0.10,0.020 0.20,0.007 0.32,0.017 0.44,0.008 0.56,0.018 0.68,0.006 0.81,0.017 0.92,0.009 0.986,0.020
        0.992,0.16 0.983,0.31 0.994,0.47 0.984,0.62 0.993,0.78 0.985,0.93 0.980,0.988
        0.88,0.982 0.76,0.994 0.63,0.983 0.50,0.995 0.38,0.984 0.25,0.993 0.13,0.982 0.015,0.990
        0.007,0.84 0.018,0.68 0.008,0.52 0.016,0.36 0.006,0.20
      " />
    </clipPath>
  </defs>
</svg>`;

function renderGuidesOverlay(showGuides) {
  if (!showGuides) return "";
  return `
    <div class="ig-guides">
      <div class="ig-guide-top"><span>ZONA PROTEGIDA IG SUPERIOR (250 px)</span></div>
      <div class="ig-guide-bottom"><span>ZONA PROTEGIDA IG INFERIOR (280 px)</span></div>
      <div class="ig-guide-left"></div>
      <div class="ig-guide-right"></div>
    </div>
  `;
}

function commonCss(palette) {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1080px;
      height: 1920px;
      overflow: hidden;
      font-family: "Montserrat", "Segoe UI", Arial, sans-serif;
      color: ${palette.ink};
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }

    .canvas {
      position: relative;
      width: 1080px;
      height: 1920px;
      overflow: hidden;
      isolation: isolate;
    }

    .parchment-bg {
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
      object-fit: cover;
      opacity: 0.72;
      z-index: 0;
    }

    .paper-tint {
      position: absolute;
      inset: 0;
      z-index: 1;
      background:
        radial-gradient(ellipse 85% 55% at 15% 18%, rgba(226, 164, 173, 0.20) 0%, transparent 62%),
        radial-gradient(ellipse 75% 50% at 88% 82%, rgba(223, 176, 132, 0.22) 0%, transparent 64%),
        radial-gradient(ellipse 70% 45% at 85% 15%, rgba(184, 155, 184, 0.14) 0%, transparent 58%),
        linear-gradient(180deg, rgba(243, 232, 216, 0.56) 0%, rgba(243, 232, 216, 0.42) 50%, rgba(233, 218, 196, 0.62) 100%);
    }

    .paper-grain {
      position: absolute;
      inset: 0;
      background-image: url("${GRAIN_SVG}");
      background-size: 220px 220px;
      opacity: 0.14;
      mix-blend-mode: multiply;
      pointer-events: none;
      z-index: 3;
    }

    /* Signature Akashic organic watercolor brushstroke highlight */
    .wc-mark {
      position: relative;
      display: inline;
      padding: 2px 14px 4px 14px;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      border-radius: 36% 18% 42% 20% / 58% 44% 56% 42%;
    }
    .wc-rose {
      background: linear-gradient(
        102deg,
        transparent 0%,
        ${palette.washRose} 7%,
        rgba(226, 164, 173, 0.68) 52%,
        ${palette.washRose} 92%,
        transparent 100%
      );
    }
    .wc-gold {
      background: linear-gradient(
        100deg,
        transparent 0%,
        ${palette.washGold} 8%,
        rgba(223, 176, 132, 0.66) 54%,
        ${palette.washGold} 92%,
        transparent 100%
      );
    }
    .wc-mauve {
      background: linear-gradient(
        100deg,
        transparent 0%,
        ${palette.washMauve} 8%,
        rgba(184, 155, 184, 0.58) 52%,
        ${palette.washMauve} 92%,
        transparent 100%
      );
    }

    .brand-logo-foot {
      position: absolute;
      left: 88px;
      right: 88px;
      bottom: 304px;
      z-index: 8;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }
    .brand-logo-foot .foot-line {
      width: 48px;
      height: 1px;
      background: currentColor;
      opacity: 0.36;
    }
    .brand-logo-foot img {
      height: 44px;
      width: auto;
      object-fit: contain;
    }

    /* Optional Instagram Safe-Zone Debug Guides */
    .ig-guides { position: absolute; inset: 0; z-index: 99; pointer-events: none; }
    .ig-guide-top {
      position: absolute; top: 0; left: 0; right: 0; height: 250px;
      background: rgba(220, 38, 38, 0.18);
      border-bottom: 2px dashed rgba(220, 38, 38, 0.85);
      display: flex; align-items: flex-end; justify-content: center; padding-bottom: 10px;
      color: #fff; font-size: 16px; font-weight: 700; letter-spacing: 0.12em;
      text-shadow: 0 1px 4px rgba(0,0,0,0.8);
    }
    .ig-guide-bottom {
      position: absolute; bottom: 0; left: 0; right: 0; height: 280px;
      background: rgba(220, 38, 38, 0.18);
      border-top: 2px dashed rgba(220, 38, 38, 0.85);
      display: flex; align-items: flex-start; justify-content: center; padding-top: 10px;
      color: #fff; font-size: 16px; font-weight: 700; letter-spacing: 0.12em;
      text-shadow: 0 1px 4px rgba(0,0,0,0.8);
    }
    .ig-guide-left {
      position: absolute; top: 0; bottom: 0; left: 0; width: 80px;
      border-right: 1px dashed rgba(220, 38, 38, 0.65);
    }
    .ig-guide-right {
      position: absolute; top: 0; bottom: 0; right: 0; width: 80px;
      border-left: 1px dashed rgba(220, 38, 38, 0.65);
    }
  `;
}

// ============================================================================
// ARCHETYPE 1: parchment-torn-photo (Canva Collage — Photo with Torn Paper Edge)
// ============================================================================
function renderParchmentTornPhoto({ story, palette, rootDir, showGuides }) {
  const parchmentUri = resolveAssetUri(rootDir, "pergamino");
  const photoUri = resolveAssetUri(rootDir, story.image);
  const logoUri = resolveAssetUri(rootDir, "logo-light");
  const engravingUri = story.engraving ? resolveAssetUri(rootDir, story.engraving) : "";
  const clipId = story.layout === "asymmetric" ? "torn-card-b" : "torn-card-a";
  const tilt = story.layout === "asymmetric" ? "rotate(1.1deg)" : "rotate(-0.9deg)";
  const photoPos = story.imagePosition || "center 40%";
  const washTone = story.highlightTone || "rose";
  const headlineHtml = applyWatercolorHighlight(story.headline, story.highlight, washTone);

  return {
    styles: `
      .canvas { background: ${palette.paperBase}; }
      .outer-border {
        position: absolute;
        top: 256px; left: 60px; right: 60px; bottom: 286px;
        border: 1px solid ${palette.accentLine};
        z-index: 2;
        pointer-events: none;
      }
      .engraving-accent {
        position: absolute;
        ${
          story.layout === "asymmetric"
            ? "top: 230px; right: 34px; width: 280px; transform: rotate(12deg);"
            : "top: 250px; left: 26px; width: 290px; transform: rotate(-10deg);"
        }
        opacity: 0.34;
        mix-blend-mode: multiply;
        z-index: 3;
        pointer-events: none;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 284px 92px 376px 92px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        text-align: center;
      }
      .top-kicker {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }
      .moons { color: ${palette.goldBright}; }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.25em;
        text-transform: uppercase;
        color: ${palette.plumDeep};
        opacity: 0.82;
      }
      .collage-stage {
        position: relative;
        width: 820px;
        height: 690px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 14px 0;
      }
      .torn-backing {
        position: absolute;
        inset: 14px -10px -12px 14px;
        background: ${palette.paperSecondary};
        clip-path: url(#${clipId});
        transform: ${story.layout === "asymmetric" ? "rotate(-1.8deg)" : "rotate(1.8deg)"};
        box-shadow: 0 18px 34px rgba(59, 31, 43, 0.14);
        z-index: 1;
      }
      .torn-photo-wrap {
        position: relative;
        width: 800px;
        height: 672px;
        transform: ${tilt};
        filter: drop-shadow(0 20px 32px rgba(59, 31, 43, 0.18));
        z-index: 2;
      }
      .torn-photo-inner {
        width: 100%;
        height: 100%;
        clip-path: url(#${clipId});
        overflow: hidden;
        background: ${palette.paperSecondary};
      }
      .torn-photo-inner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: ${photoPos};
      }
      .gold-corner-star {
        position: absolute;
        ${story.layout === "asymmetric" ? "bottom: -14px; left: 26px;" : "top: -12px; right: 26px;"}
        color: ${palette.goldBright};
        z-index: 4;
        transform: scale(1.3);
      }
      .copy-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 22px;
        max-width: 850px;
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 66px;
        font-weight: 600;
        line-height: 1.12;
        letter-spacing: -0.015em;
        color: ${palette.ink};
        text-wrap: balance;
      }
      .subline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-weight: 500;
        font-size: 42px;
        line-height: 1.28;
        color: ${palette.inkBody};
        max-width: 760px;
        text-wrap: balance;
      }
      .meta-strip {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        padding: 15px 30px;
        border: 1px solid ${palette.accentLine};
        background: rgba(250, 243, 232, 0.72);
        font-family: "Montserrat", sans-serif;
        font-size: 21px;
        font-weight: 600;
        letter-spacing: 0.11em;
        text-transform: uppercase;
        color: ${palette.plumDeep};
      }
      .meta-dot {
        color: ${palette.goldBright};
      }
      .brand-logo-foot {
        color: ${palette.goldBright};
      }
    `,
    body: `
      ${TORN_CLIP_DEFS}
      <div class="canvas">
        <img class="parchment-bg" src="${parchmentUri}" alt="" />
        <div class="paper-tint"></div>
        <div class="outer-border"></div>
        ${engravingUri ? `<img class="engraving-accent" src="${engravingUri}" alt="" />` : ""}
        <div class="paper-grain"></div>

        <div class="safe-area">
          <div class="top-kicker">
            <div class="moons">${MOON_PHASES_INLINE}</div>
            <div class="kicker">${escapeHtml(story.kicker || "ENTRE DOS CICLOS")}</div>
          </div>

          <div class="collage-stage">
            <div class="torn-backing"></div>
            <div class="torn-photo-wrap">
              <div class="torn-photo-inner">
                <img src="${photoUri}" alt="" />
              </div>
            </div>
            <div class="gold-corner-star">${EIGHT_POINT_STAR}</div>
          </div>

          <div class="copy-block">
            <h1 class="headline">${headlineHtml}</h1>
            ${story.subline ? `<p class="subline">${escapeHtml(story.subline)}</p>` : ""}
            ${
              story.meta
                ? `<div class="meta-strip"><span class="meta-dot">✦</span><span>${escapeHtml(story.meta)}</span></div>`
                : ""
            }
          </div>
        </div>

        <div class="brand-logo-foot">
          <span class="foot-line"></span>
          <img src="${logoUri}" alt="Akashic Records Community" />
          <span class="foot-line"></span>
        </div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

// ============================================================================
// ARCHETYPE 2: parchment-editorial (Canva Minimal Parchment + Watercolor + Engraving)
// ============================================================================
function renderParchmentEditorial({ story, palette, rootDir, showGuides }) {
  const parchmentUri = resolveAssetUri(rootDir, "pergamino");
  const logoUri = resolveAssetUri(rootDir, "logo-light");
  const engravingUri = story.engraving ? resolveAssetUri(rootDir, story.engraving) : "";
  const washTone = story.highlightTone || "rose";
  const paragraphsHtml = (story.paragraphs || [])
    .map((p) => `<p class="body-copy">${escapeHtml(p)}</p>`)
    .join("\n");

  return {
    styles: `
      .canvas { background: ${palette.paperBase}; }
      .frame-outer {
        position: absolute;
        top: 262px; left: 68px; right: 68px; bottom: 292px;
        border: 1.5px solid rgba(206, 139, 52, 0.48);
        z-index: 2;
        pointer-events: none;
      }
      .frame-inner {
        position: absolute;
        top: 276px; left: 82px; right: 82px; bottom: 306px;
        border: 1px solid rgba(59, 31, 43, 0.16);
        z-index: 2;
        pointer-events: none;
      }
      .watermark-flowers {
        position: absolute;
        bottom: 292px;
        right: 54px;
        width: 280px;
        opacity: 0.16;
        mix-blend-mode: multiply;
        z-index: 2;
        pointer-events: none;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 318px 128px 395px 128px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .engraving-top-wrap {
        width: 170px;
        height: 150px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 18px;
      }
      .engraving-top {
        width: 100%;
        height: 100%;
        object-fit: contain;
        transform: scale(2.15);
        mix-blend-mode: multiply;
        opacity: 0.92;
      }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: ${palette.goldBright};
        margin-bottom: 30px;
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 72px;
        font-weight: 600;
        line-height: 1.08;
        letter-spacing: -0.015em;
        color: ${palette.ink};
        max-width: 780px;
        text-wrap: balance;
        margin-bottom: 34px;
      }
      .star-divider {
        display: flex;
        align-items: center;
        gap: 18px;
        color: ${palette.goldBright};
        margin-bottom: 38px;
      }
      .star-divider span {
        width: 58px;
        height: 1px;
        background: rgba(206, 139, 52, 0.55);
      }
      .body-copy {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 42px;
        font-weight: 400;
        line-height: 1.42;
        color: ${palette.inkBody};
        max-width: 740px;
        text-wrap: balance;
        margin-bottom: 28px;
      }
      .emphasis-wrap {
        margin-top: 14px;
        max-width: 740px;
      }
      .emphasis {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-weight: 600;
        font-size: 48px;
        line-height: 1.34;
        color: ${palette.ink};
        text-wrap: balance;
      }
      .brand-logo-foot {
        bottom: 332px;
        color: ${palette.goldBright};
      }
    `,
    body: `
      <div class="canvas">
        <img class="parchment-bg" src="${parchmentUri}" alt="" />
        <div class="paper-tint"></div>
        <div class="frame-outer"></div>
        <div class="frame-inner"></div>
        <img class="watermark-flowers" src="${resolveAssetUri(rootDir, "flores")}" alt="" />
        <div class="paper-grain"></div>

        <div class="safe-area">
          ${engravingUri ? `<div class="engraving-top-wrap"><img class="engraving-top" src="${engravingUri}" alt="" /></div>` : `<div style="color:${palette.goldBright};margin-bottom:24px">${MOON_PHASES_INLINE}</div>`}
          <div class="kicker">${escapeHtml(story.kicker)}</div>
          <h1 class="headline">${escapeHtml(story.headline)}</h1>
          <div class="star-divider">
            <span></span>${EIGHT_POINT_STAR}<span></span>
          </div>
          ${paragraphsHtml}
          ${
            story.emphasis
              ? `<div class="emphasis-wrap"><p class="emphasis"><span class="wc-mark wc-${washTone}">${escapeHtml(story.emphasis)}</span></p></div>`
              : ""
          }
        </div>

        <div class="brand-logo-foot">
          <span class="foot-line"></span>
          <img src="${logoUri}" alt="Akashic Records Community" />
          <span class="foot-line"></span>
        </div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

// ============================================================================
// ARCHETYPE 3: parchment-checklist (Canva Educational 3-Point List)
// ============================================================================
function renderParchmentChecklist({ story, palette, rootDir, showGuides }) {
  const parchmentUri = resolveAssetUri(rootDir, "pergamino");
  const logoUri = resolveAssetUri(rootDir, "logo-light");
  const engravingUri = story.engraving ? resolveAssetUri(rootDir, story.engraving) : "";
  const washTone = story.highlightTone || "gold";
  const headlineHtml = applyWatercolorHighlight(story.headline, story.highlight, washTone);

  const itemsHtml = (story.items || [])
    .map(
      (item, i) => `
      <div class="check-item">
        <div class="check-num">0${i + 1}</div>
        <div class="check-body">
          <div class="check-title">${escapeHtml(item.title)}</div>
          ${item.text ? `<div class="check-text">${escapeHtml(item.text)}</div>` : ""}
        </div>
      </div>`
    )
    .join("\n");

  return {
    styles: `
      .canvas { background: ${palette.paperBase}; }
      .outer-border {
        position: absolute;
        top: 262px; left: 68px; right: 68px; bottom: 292px;
        border: 1px solid ${palette.accentLine};
        z-index: 2;
      }
      .bg-engraving {
        position: absolute;
        top: 290px;
        right: 48px;
        width: 260px;
        opacity: 0.16;
        mix-blend-mode: multiply;
        z-index: 2;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 325px 118px 390px 118px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        text-align: left;
      }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: ${palette.goldBright};
        margin-bottom: 24px;
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 70px;
        font-weight: 600;
        line-height: 1.08;
        color: ${palette.ink};
        margin-bottom: 52px;
        text-wrap: balance;
      }
      .items {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 34px;
      }
      .check-item {
        display: grid;
        grid-template-columns: 74px 1fr;
        gap: 22px;
        align-items: start;
        padding-bottom: 30px;
        border-bottom: 1px solid rgba(148, 101, 51, 0.24);
      }
      .check-item:last-child { border-bottom: none; padding-bottom: 0; }
      .check-num {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-size: 54px;
        font-weight: 600;
        line-height: 0.9;
        color: ${palette.goldBright};
      }
      .check-title {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 42px;
        font-weight: 600;
        line-height: 1.18;
        color: ${palette.ink};
        margin-bottom: 8px;
      }
      .check-text {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 34px;
        line-height: 1.35;
        color: ${palette.inkBody};
      }
      .brand-logo-foot { bottom: 330px; color: ${palette.goldBright}; }
    `,
    body: `
      <div class="canvas">
        <img class="parchment-bg" src="${parchmentUri}" alt="" />
        <div class="paper-tint"></div>
        <div class="outer-border"></div>
        ${engravingUri ? `<img class="bg-engraving" src="${engravingUri}" alt="" />` : ""}
        <div class="paper-grain"></div>

        <div class="safe-area">
          <div class="kicker">${escapeHtml(story.kicker || "ENTRE DOS CICLOS")}</div>
          <h1 class="headline">${headlineHtml}</h1>
          <div class="items">${itemsHtml}</div>
        </div>

        <div class="brand-logo-foot">
          <span class="foot-line"></span>
          <img src="${logoUri}" alt="Akashic Records Community" />
          <span class="foot-line"></span>
        </div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

// ============================================================================
// ARCHETYPE 4: cosmic-event-hero (Entre Dos Ciclos 2K Cosmic Countdown / Reminder)
// ============================================================================
function renderCosmicEventHero({ story, palette, rootDir, showGuides }) {
  const cosmosUri = resolveAssetUri(rootDir, "cosmos-2k");
  const logoUri = resolveAssetUri(rootDir, "logo-dark");

  return {
    styles: `
      .canvas { background: ${palette.plumCosmic}; color: #FFFFFF; }
      .bg-cosmos {
        position: absolute;
        inset: 0;
        width: 1080px;
        height: 1920px;
        object-fit: cover;
        object-position: center 48%;
        z-index: 0;
      }
      .scrim-cosmos {
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          radial-gradient(ellipse 84% 48% at 50% 48%, rgba(22, 5, 33, 0.76) 0%, rgba(22, 5, 33, 0.44) 64%, rgba(16, 4, 24, 0.68) 100%),
          linear-gradient(180deg, rgba(16, 4, 24, 0.72) 0%, rgba(16, 4, 24, 0.25) 28%, rgba(16, 4, 24, 0.34) 70%, rgba(16, 4, 24, 0.82) 100%);
      }
      .gold-frame {
        position: absolute;
        top: 262px; left: 62px; right: 62px; bottom: 292px;
        border: 1px solid rgba(232, 190, 139, 0.34);
        z-index: 2;
        pointer-events: none;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 330px 104px 395px 104px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .moons { color: ${palette.goldLight}; margin-bottom: 24px; }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 19px;
        font-weight: 600;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: #ECC493;
        margin-bottom: 34px;
        text-shadow: 0 2px 14px rgba(10, 2, 18, 0.92);
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 96px;
        font-weight: 500;
        line-height: 0.98;
        letter-spacing: -0.015em;
        color: #FFFFFF;
        text-wrap: balance;
        text-shadow: 0 8px 34px rgba(10, 2, 18, 0.88);
        margin-bottom: 30px;
      }
      .subline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-size: 46px;
        line-height: 1.24;
        color: ${palette.goldCream};
        max-width: 780px;
        text-wrap: balance;
        text-shadow: 0 4px 20px rgba(10, 2, 18, 0.9);
        margin-bottom: 52px;
      }
      .date-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 20px 44px;
        border-radius: 6px;
        border: 1px solid rgba(255, 241, 217, 0.62);
        background: linear-gradient(135deg, #F2CEA4 0%, #CE8B34 100%);
        color: #160521;
        font-family: "Montserrat", sans-serif;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        box-shadow: 0 14px 36px rgba(206, 139, 52, 0.42);
        margin-bottom: 28px;
      }
      .schedule {
        font-family: "Montserrat", sans-serif;
        font-size: 23px;
        font-weight: 500;
        letter-spacing: 0.06em;
        color: ${palette.goldCream};
        text-shadow: 0 2px 14px rgba(10, 2, 18, 0.92);
      }
      .brand-logo-foot {
        bottom: 326px;
        color: ${palette.goldLight};
      }
      .brand-logo-foot img {
        height: 46px;
        filter: brightness(1.2) drop-shadow(0 4px 16px rgba(206, 139, 52, 0.45));
      }
    `,
    body: `
      <div class="canvas">
        <img class="bg-cosmos" src="${cosmosUri}" alt="" />
        <div class="scrim-cosmos"></div>
        <div class="gold-frame"></div>

        <div class="safe-area">
          <div class="moons">${MOON_PHASES_INLINE}</div>
          <div class="kicker">${escapeHtml(story.kicker || "ENCUENTRO ONLINE GRATUITO")}</div>
          <h1 class="headline">${escapeHtml(story.headline)}</h1>
          ${story.subline ? `<p class="subline">${escapeHtml(story.subline)}</p>` : ""}
          ${story.dateBadge ? `<div class="date-pill">${escapeHtml(story.dateBadge)}</div>` : ""}
          ${story.meta ? `<p class="schedule">${escapeHtml(story.meta)}</p>` : ""}
        </div>

        <div class="brand-logo-foot">
          <span class="foot-line"></span>
          <img src="${logoUri}" alt="Akashic Records Community" />
          <span class="foot-line"></span>
        </div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

// ============================================================================
// ARCHETYPE 5: cosmic-tamara-cta (Entre Dos Ciclos 2K + Tamara Halo + Solar Gold CTA)
// ============================================================================
function renderCosmicTamaraCta({ story, palette, rootDir, showGuides }) {
  const cosmosUri = resolveAssetUri(rootDir, "cosmos-2k");
  const logoUri = resolveAssetUri(rootDir, "logo-dark");
  const showTamara = story.showTamara !== false;
  const tamaraUri = showTamara ? resolveAssetUri(rootDir, "tamara-cutout") : "";

  return {
    styles: `
      .canvas { background: ${palette.plumCosmic}; color: #FFFFFF; }
      .bg-cosmos {
        position: absolute;
        inset: 0;
        width: 1080px;
        height: 1920px;
        object-fit: cover;
        object-position: center 46%;
        z-index: 0;
      }
      .scrim-cosmos {
        position: absolute;
        inset: 0;
        z-index: 1;
        background:
          radial-gradient(ellipse 86% 42% at 50% 62%, rgba(22, 5, 34, 0.72) 0%, rgba(22, 5, 34, 0.42) 56%, rgba(16, 4, 26, 0.52) 100%),
          linear-gradient(180deg, rgba(16, 4, 26, 0.62) 0%, rgba(22, 6, 36, 0.24) 28%, rgba(20, 5, 32, 0.48) 64%, rgba(14, 3, 24, 0.84) 100%);
      }
      .gold-frame {
        position: absolute;
        top: 258px; left: 60px; right: 60px; bottom: 288px;
        border: 1px solid rgba(232, 190, 139, 0.34);
        z-index: 2;
        pointer-events: none;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 294px 96px 368px 96px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        text-align: center;
      }
      .top-brand {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .top-logo {
        height: 44px;
        width: auto;
        object-fit: contain;
        filter: brightness(1.22) drop-shadow(0 4px 16px rgba(206, 139, 52, 0.48));
      }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: #ECC493;
        text-shadow: 0 2px 12px rgba(10, 2, 18, 0.92);
      }
      .portrait-stage {
        position: relative;
        width: 420px;
        height: 390px;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        margin: -4px 0 -24px 0;
      }
      .portrait-halo {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        width: 360px;
        height: 360px;
        border-radius: 50%;
        background: radial-gradient(
          circle,
          rgba(242, 206, 164, 0.42) 0%,
          rgba(206, 139, 52, 0.20) 48%,
          transparent 72%
        );
        filter: blur(18px);
        z-index: 0;
      }
      .portrait-ring {
        position: absolute;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        width: 332px;
        height: 332px;
        border-radius: 50%;
        border: 1px solid rgba(242, 206, 164, 0.42);
        z-index: 0;
      }
      .portrait-img {
        position: relative;
        z-index: 1;
        width: 338px;
        height: auto;
        margin-top: 4px;
        filter: brightness(0.98) contrast(1.03) drop-shadow(0 16px 32px rgba(10, 2, 18, 0.72));
        -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent 98%);
        mask-image: linear-gradient(to bottom, #000 72%, transparent 98%);
      }
      .copy-zone {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 84px;
        font-weight: 500;
        line-height: 0.99;
        letter-spacing: -0.015em;
        color: #FFFFFF;
        max-width: 820px;
        text-wrap: balance;
        text-shadow: 0 8px 30px rgba(10, 2, 18, 0.88);
      }
      .question {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-size: 44px;
        line-height: 1.24;
        color: ${palette.goldCream};
        max-width: 680px;
        text-wrap: balance;
        text-shadow: 0 4px 18px rgba(10, 2, 18, 0.9);
      }
      .cta-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 30px;
        margin-top: 8px;
      }
      .cta-button-wrap {
        padding: 9px;
        border: 1px solid rgba(242, 206, 164, 0.46);
        border-radius: 8px;
      }
      .cta-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
        min-width: 600px;
        padding: 28px 52px;
        border-radius: 5px;
        background: linear-gradient(135deg, #F4D3AB 0%, #D99B48 52%, #C47F29 100%);
        color: #1A0626;
        font-family: "Montserrat", sans-serif;
        font-size: 25px;
        font-weight: 700;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        box-shadow: 0 18px 44px rgba(206, 139, 52, 0.36);
      }
      .cta-arrow {
        font-family: "Cormorant Garamond", serif;
        font-size: 34px;
        line-height: 1;
        transform: translateY(-2px);
      }
      .dm-fallback {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-size: 40px;
        line-height: 1.38;
        color: #F6E6D0;
        max-width: 720px;
        text-wrap: balance;
        text-shadow: 0 3px 16px rgba(10, 2, 18, 0.9);
      }
      .dm-keyword {
        display: inline-block;
        font-family: "Montserrat", sans-serif;
        font-style: normal;
        font-weight: 700;
        font-size: 28px;
        letter-spacing: 0.22em;
        color: #F6D5A9;
        padding: 2px 14px 3px 16px;
        margin: 0 6px;
        border-bottom: 2px solid #CE8B34;
      }
      .event-foot {
        position: absolute;
        left: 88px;
        right: 88px;
        bottom: 312px;
        z-index: 8;
        text-align: center;
        font-family: "Montserrat", sans-serif;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: 0.20em;
        text-transform: uppercase;
        color: rgba(247, 227, 198, 0.78);
      }
    `,
    body: `
      <div class="canvas">
        <img class="bg-cosmos" src="${cosmosUri}" alt="" />
        <div class="scrim-cosmos"></div>
        <div class="gold-frame"></div>

        <div class="safe-area">
          <div class="top-brand">
            <img class="top-logo" src="${logoUri}" alt="Akashic Records Community" />
            <div class="kicker">${escapeHtml(story.kicker || "ENTRE DOS CICLOS · 12 DE DICIEMBRE")}</div>
          </div>

          ${
            showTamara
              ? `<div class="portrait-stage">
                  <div class="portrait-halo"></div>
                  <div class="portrait-ring"></div>
                  <img class="portrait-img" src="${tamaraUri}" alt="Tamara Ciriza" />
                </div>`
              : ""
          }

          <div class="copy-zone">
            <h1 class="headline">${escapeHtml(story.headline)}</h1>
            ${story.question ? `<p class="question">${escapeHtml(story.question)}</p>` : ""}
          </div>

          <div class="cta-block">
            <div class="cta-button-wrap">
              <div class="cta-button">
                <span>${escapeHtml(story.buttonText || "LINK EN MI BIO")}</span>
                <span class="cta-arrow">→</span>
              </div>
            </div>

            <p class="dm-fallback">
              ${escapeHtml(story.dmPrefix || "O responde esta historia con la palabra")}
              <span class="dm-keyword">${escapeHtml(story.dmKeyword || "CICLOS")}</span>
              ${escapeHtml(story.dmSuffix || "y te envío el acceso.")}
            </p>
          </div>
        </div>

        <div class="event-foot">12 DE DICIEMBRE · 10:00 H MÉXICO / 13:00 H ARGENTINA · ONLINE Y GRATIS</div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

// ============================================================================
// ARCHETYPE 6: parchment-cta (Canva Light Parchment CTA — Alternates with Dark CTA)
// ============================================================================
function renderParchmentCta({ story, palette, rootDir, showGuides }) {
  const parchmentUri = resolveAssetUri(rootDir, "pergamino");
  const logoUri = resolveAssetUri(rootDir, "logo-light");
  const washTone = story.highlightTone || "gold";

  return {
    styles: `
      .canvas { background: ${palette.paperBase}; }
      .frame-outer {
        position: absolute;
        top: 262px; left: 68px; right: 68px; bottom: 292px;
        border: 1.5px solid rgba(206, 139, 52, 0.45);
        z-index: 2;
      }
      .safe-area {
        position: relative;
        z-index: 6;
        width: 1080px;
        height: 1920px;
        padding: 340px 120px 410px 120px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .moons { color: ${palette.goldBright}; margin-bottom: 24px; }
      .kicker {
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.26em;
        text-transform: uppercase;
        color: ${palette.goldBright};
        margin-bottom: 42px;
      }
      .headline {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 88px;
        font-weight: 600;
        line-height: 1.02;
        color: ${palette.ink};
        max-width: 780px;
        text-wrap: balance;
        margin-bottom: 34px;
      }
      .question {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-size: 46px;
        line-height: 1.32;
        color: ${palette.inkBody};
        max-width: 660px;
        text-wrap: balance;
      }
      .vertical-thread {
        width: 1px;
        height: 70px;
        background: linear-gradient(180deg, rgba(206, 139, 52, 0.2) 0%, rgba(206, 139, 52, 0.72) 100%);
        margin: 44px 0;
      }
      .cta-button-wrap {
        padding: 9px;
        border: 1px solid rgba(51, 30, 69, 0.34);
        margin-bottom: 40px;
      }
      .cta-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
        min-width: 600px;
        padding: 30px 52px;
        background: linear-gradient(135deg, ${palette.plumDeep} 0%, ${palette.plumNocturnal} 100%);
        color: ${palette.goldCream};
        font-family: "Montserrat", sans-serif;
        font-size: 24px;
        font-weight: 600;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        box-shadow: 0 18px 40px rgba(34, 19, 41, 0.22);
      }
      .dm-fallback {
        font-family: "Cormorant Garamond", Georgia, serif;
        font-style: italic;
        font-size: 42px;
        line-height: 1.4;
        color: ${palette.inkBody};
        max-width: 720px;
        text-wrap: balance;
      }
      .dm-keyword {
        font-family: "Montserrat", sans-serif;
        font-style: normal;
        font-weight: 700;
        font-size: 30px;
        letter-spacing: 0.20em;
        color: ${palette.plumDeep};
      }
      .brand-logo-foot { bottom: 332px; color: ${palette.goldBright}; }
    `,
    body: `
      <div class="canvas">
        <img class="parchment-bg" src="${parchmentUri}" alt="" />
        <div class="paper-tint"></div>
        <div class="frame-outer"></div>
        <div class="paper-grain"></div>

        <div class="safe-area">
          <div class="moons">${MOON_PHASES_INLINE}</div>
          <div class="kicker">${escapeHtml(story.kicker || "ENTRE DOS CICLOS")}</div>
          <h1 class="headline">${escapeHtml(story.headline)}</h1>
          ${story.question ? `<p class="question">${escapeHtml(story.question)}</p>` : ""}
          <div class="vertical-thread"></div>
          <div class="cta-button-wrap">
            <div class="cta-button">
              <span>${escapeHtml(story.buttonText || "LINK EN MI BIO")}</span>
              <span>→</span>
            </div>
          </div>
          <p class="dm-fallback">
            ${escapeHtml(story.dmPrefix || "O responde esta historia con la palabra")}
            <span class="wc-mark wc-${washTone} dm-keyword">${escapeHtml(story.dmKeyword || "CICLOS")}</span>
            ${escapeHtml(story.dmSuffix || "y te envío el acceso.")}
          </p>
        </div>

        <div class="brand-logo-foot">
          <span class="foot-line"></span>
          <img src="${logoUri}" alt="Akashic Records Community" />
          <span class="foot-line"></span>
        </div>
        ${renderGuidesOverlay(showGuides)}
      </div>
    `,
  };
}

export function buildAkashicStoryHtml({ story, palette, rootDir, showGuides }) {
  let rendered;
  const ctx = { story, palette, rootDir, showGuides };

  switch (story.template) {
    case "parchment-torn-photo":
      rendered = renderParchmentTornPhoto(ctx);
      break;
    case "parchment-editorial":
      rendered = renderParchmentEditorial(ctx);
      break;
    case "parchment-checklist":
      rendered = renderParchmentChecklist(ctx);
      break;
    case "cosmic-event-hero":
      rendered = renderCosmicEventHero(ctx);
      break;
    case "cosmic-tamara-cta":
      rendered = renderCosmicTamaraCta(ctx);
      break;
    case "parchment-cta":
      rendered = renderParchmentCta(ctx);
      break;
    default:
      throw new Error(`Unknown Akashic story template: "${story.template}"`);
  }

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Montserrat:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <style>
    ${commonCss(palette)}
    ${rendered.styles}
  </style>
</head>
<body>
  ${rendered.body}
</body>
</html>`;
}
