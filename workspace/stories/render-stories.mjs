import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { BRAND_PALETTES, resolveAssetUri } from "./brand-catalog.mjs";
import { buildAkashicStoryHtml, escapeHtml } from "./templates/akashic-templates.mjs";

/**
 * Akashic Records Community — Scalable Multi-Day Instagram Stories Batch Renderer
 *
 * Usage:
 *   node workspace/stories/render-stories.mjs --campaign=entre-dos-ciclos-7d --day=dia-01
 *   node workspace/stories/render-stories.mjs --campaign=entre-dos-ciclos-7d --all
 *   node workspace/stories/render-stories.mjs --campaign=entre-dos-ciclos-7d --day=dia-01 --guides
 */

const ROOT = process.cwd();
const argv = process.argv.slice(2);

function getFlag(name, fallback = null) {
  const prefix = `--${name}=`;
  const hit = argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : fallback;
}

const campaignId = getFlag("campaign", "entre-dos-ciclos-7d");
const targetDay = getFlag("day", null);
const renderAll = argv.includes("--all") || !targetDay;
const showGuides = argv.includes("--guides");

const CAMPAIGN_PATH = path.join(
  ROOT,
  "workspace",
  "stories",
  "campaigns",
  `${campaignId}.json`
);

if (!fs.existsSync(CAMPAIGN_PATH)) {
  console.error(`Campaign manifest not found: ${CAMPAIGN_PATH}`);
  process.exit(1);
}

const campaign = JSON.parse(fs.readFileSync(CAMPAIGN_PATH, "utf8"));
const daysToRender = renderAll
  ? campaign.days
  : campaign.days.filter((d) => d.dayId === targetDay);

if (daysToRender.length === 0) {
  console.error(
    `No matching days found for --day=${targetDay} in ${campaignId}. Available: ${campaign.days
      .map((d) => d.dayId)
      .join(", ")}`
  );
  process.exit(1);
}

const CAMPAIGN_OUT_DIR = path.join(ROOT, "workspace", "stories", "out", campaignId);
fs.mkdirSync(CAMPAIGN_OUT_DIR, { recursive: true });

function buildDailyContactSheetHtml(dayTitle, aesthetic, cards) {
  const cols = cards.length;
  const cardW = 460;
  const cardH = Math.round((cardW * 1920) / 1080);
  const gap = 36;
  const padX = 64;
  const width = padX * 2 + cols * cardW + (cols - 1) * gap;
  const height = cardH + 266;

  const cardsHtml = cards
    .map(
      (c) => `
      <div class="card">
        <div class="card-meta">
          <span class="card-num">STORY ${c.index}</span>
          <span class="card-time">${escapeHtml(c.time)} · ${escapeHtml(c.label)}</span>
        </div>
        <div class="card-frame">
          <img src="${c.dataUri}" alt="Story ${c.index}" />
        </div>
      </div>`
    )
    .join("\n");

  return {
    width,
    height,
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&family=Montserrat:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: ${width}px;
      height: ${height}px;
      background: #160A1E;
      color: #F7EFE5;
      font-family: "Montserrat", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .sheet {
      padding: 48px ${padX}px 54px ${padX}px;
      display: flex;
      flex-direction: column;
      gap: 28px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 1px solid rgba(223, 176, 132, 0.24);
      padding-bottom: 22px;
    }
    .title-group { display: flex; flex-direction: column; gap: 6px; }
    .sheet-kicker {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.20em;
      text-transform: uppercase;
      color: #DFB084;
    }
    .sheet-title {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 40px;
      font-weight: 500;
      color: #FAF4EC;
    }
    .sheet-spec {
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: rgba(247, 227, 198, 0.78);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(${cols}, ${cardW}px);
      gap: ${gap}px;
    }
    .card { display: flex; flex-direction: column; gap: 14px; }
    .card-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      letter-spacing: 0.11em;
      text-transform: uppercase;
    }
    .card-num {
      font-weight: 700;
      color: #160521;
      background: linear-gradient(135deg, #F2CEA4 0%, #CE8B34 100%);
      padding: 4px 10px;
      border-radius: 3px;
    }
    .card-time {
      color: rgba(247, 239, 229, 0.80);
      font-weight: 500;
    }
    .card-frame {
      width: ${cardW}px;
      height: ${cardH}px;
      border-radius: 18px;
      overflow: hidden;
      border: 1px solid rgba(223, 176, 132, 0.24);
      box-shadow: 0 24px 52px rgba(0, 0, 0, 0.52);
    }
    .card-frame img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="title-group">
        <div class="sheet-kicker">${escapeHtml(aesthetic || "AKASHIC RECORDS COMMUNITY")}</div>
        <div class="sheet-title">${escapeHtml(dayTitle)}</div>
      </div>
      <div class="sheet-spec">1080 × 1920 PX · 9:16 · IG STORIES${showGuides ? " · SAFE-ZONE AUDIT" : ""}</div>
    </div>
    <div class="grid">
      ${cardsHtml}
    </div>
  </div>
</body>
</html>`,
  };
}

function buildMasterBoardHtml(campaignTitle, dayRows) {
  const maxCols = Math.max(...dayRows.map((r) => r.cards.length));
  const cardW = 300;
  const cardH = Math.round((cardW * 1920) / 1080);
  const gap = 24;
  const padX = 56;
  const width = padX * 2 + maxCols * cardW + (maxCols - 1) * gap;
  const rowH = cardH + 92;
  const height = 190 + dayRows.length * rowH + 40;

  const rowsHtml = dayRows
    .map(
      (row) => `
      <div class="day-row">
        <div class="day-title">${escapeHtml(row.title)}</div>
        <div class="row-grid">
          ${row.cards
            .map(
              (c) => `
            <div class="mini-card">
              <div class="mini-frame"><img src="${c.dataUri}" alt="" /></div>
              <div class="mini-cap">${escapeHtml(c.time)} · ${escapeHtml(c.label)}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("\n");

  return {
    width,
    height,
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Montserrat:wght@500;600&display=swap"
    rel="stylesheet"
  />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: ${width}px; height: ${height}px;
      background: #13081A; color: #FAF4EC;
      font-family: "Montserrat", sans-serif;
    }
    .board { padding: 48px ${padX}px; display: flex; flex-direction: column; gap: 36px; }
    .board-head {
      border-bottom: 1px solid rgba(223, 176, 132, 0.28);
      padding-bottom: 20px;
      display: flex; justify-content: space-between; align-items: baseline;
    }
    .board-title { font-family: "Cormorant Garamond", serif; font-size: 46px; font-weight: 600; }
    .board-meta { font-size: 14px; letter-spacing: 0.18em; color: #DFB084; text-transform: uppercase; }
    .day-row { display: flex; flex-direction: column; gap: 16px; }
    .day-title {
      font-family: "Cormorant Garamond", serif; font-size: 30px; color: #F7E3C6;
    }
    .row-grid { display: flex; gap: ${gap}px; }
    .mini-card { width: ${cardW}px; display: flex; flex-direction: column; gap: 10px; }
    .mini-frame {
      width: ${cardW}px; height: ${cardH}px; border-radius: 14px; overflow: hidden;
      border: 1px solid rgba(223, 176, 132, 0.22);
    }
    .mini-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .mini-cap { font-size: 12px; letter-spacing: 0.1em; color: rgba(247, 239, 229, 0.72); text-transform: uppercase; }
  </style>
</head>
<body>
  <div class="board">
    <div class="board-head">
      <div class="board-title">${escapeHtml(campaignTitle)}</div>
      <div class="board-meta">${dayRows.length} DÍAS · TABLERO MAESTRO DE CAMPAÑA</div>
    </div>
    ${rowsHtml}
  </div>
</body>
</html>`,
  };
}

const t0 = Date.now();
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 1,
});

let fontsLogged = false;
let totalStories = 0;
const masterRows = [];

for (const day of daysToRender) {
  const dayOutDir = path.join(CAMPAIGN_OUT_DIR, day.dayId);
  fs.mkdirSync(dayOutDir, { recursive: true });

  const paletteKey = day.palette || campaign.defaultPalette || "luminosa";
  const palette = BRAND_PALETTES[paletteKey] || BRAND_PALETTES.luminosa;
  const renderedCards = [];

  for (const story of day.stories) {
    const html = buildAkashicStoryHtml({
      story,
      palette,
      rootDir: ROOT,
      showGuides,
    });

    await page.setContent(html, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    if (!fontsLogged) {
      const loadedFonts = await page.evaluate(() =>
        Array.from(document.fonts)
          .filter((f) => f.status === "loaded")
          .map((f) => `${f.family} (${f.weight} ${f.style})`)
      );
      console.log("LOADED_FONTS:", [...new Set(loadedFonts)].join(", "));
      fontsLogged = true;
    }

    const suffix = showGuides ? "-guides" : "";
    const outPath = path.join(dayOutDir, `${story.id}${suffix}.jpg`);
    await page.screenshot({
      path: outPath,
      type: "jpeg",
      quality: 94,
      clip: { x: 0, y: 0, width: 1080, height: 1920 },
    });

    const stat = fs.statSync(outPath);
    console.log(
      `RENDERED: ${path.relative(ROOT, outPath)} (${(stat.size / 1024).toFixed(1)} KB)`
    );
    totalStories++;

    renderedCards.push({
      index: story.index,
      time: story.time,
      label: story.label,
      dataUri: resolveAssetUri(ROOT, outPath),
    });
  }

  // Daily contact sheet
  const sheet = buildDailyContactSheetHtml(day.title, campaign.aesthetic, renderedCards);
  const sheetPage = await browser.newPage({
    viewport: { width: sheet.width, height: sheet.height },
    deviceScaleFactor: 1,
  });
  await sheetPage.setContent(sheet.html, { waitUntil: "networkidle" });
  await sheetPage.evaluate(async () => {
    await document.fonts.ready;
  });

  const sheetSuffix = showGuides ? "-guides" : "";
  const sheetOut = path.join(dayOutDir, `_contact-sheet-${day.dayId}${sheetSuffix}.jpg`);
  await sheetPage.screenshot({
    path: sheetOut,
    type: "jpeg",
    quality: 92,
    clip: { x: 0, y: 0, width: sheet.width, height: sheet.height },
  });
  await sheetPage.close();

  const sheetStat = fs.statSync(sheetOut);
  console.log(
    `CONTACT_SHEET: ${path.relative(ROOT, sheetOut)} (${sheet.width}x${sheet.height}, ${(sheetStat.size / 1024).toFixed(1)} KB)`
  );

  masterRows.push({ title: day.title, cards: renderedCards });
}

// Multi-day master board when rendering 2+ days
if (masterRows.length > 1) {
  const board = buildMasterBoardHtml(campaign.title, masterRows);
  const boardPage = await browser.newPage({
    viewport: { width: board.width, height: board.height },
    deviceScaleFactor: 1,
  });
  await boardPage.setContent(board.html, { waitUntil: "networkidle" });
  await boardPage.evaluate(async () => {
    await document.fonts.ready;
  });
  const boardSuffix = showGuides ? "-guides" : "";
  const boardOut = path.join(CAMPAIGN_OUT_DIR, `_master-board-${campaignId}${boardSuffix}.jpg`);
  await boardPage.screenshot({
    path: boardOut,
    type: "jpeg",
    quality: 90,
    clip: { x: 0, y: 0, width: board.width, height: board.height },
  });
  await boardPage.close();
  console.log(`MASTER_BOARD: ${path.relative(ROOT, boardOut)} (${board.width}x${board.height})`);
}

await browser.close();
console.log(
  `DONE: ${totalStories} stories across ${daysToRender.length} day(s) in ${((Date.now() - t0) / 1000).toFixed(1)}s`
);
