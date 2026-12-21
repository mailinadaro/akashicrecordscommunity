---
name: manychat-dm-automations
description: "Trigger: manychat, automatizacion dm, instagram dm, flujos manychat, quick replies, 24 horas, inbox. Design Akashic ManyChat Instagram DM flows."
license: Apache-2.0
metadata:
  author: "akashic-records-community"
  version: "2.0"
---

## Activation Contract

Activate when designing, auditing, updating, or documenting ManyChat Instagram DM flows for Akashic Records Community in `Viral_Reels_Studio` or `iniciacion-registros-akashicos`.

## Hard Rules

- **No URL + Quick Reply mixing**: One ManyChat IG DM Message node holds either Buttons OR Quick Replies, never both. Chain two nodes via `Next Step` (Node A: URL buttons only -> Node B: Quick Replies only).
- **Instagram UI limits**: Max `3` URL buttons/card; every button/Quick Reply label `<= 20` UTF-16 code units (emojis = 2 units).
- **24h window & max 1–2 qualification questions**: `DM 1` opt-in (1 normal button) -> `DM 2` delivery -> `Smart Delay: 23h` -> `DM 3` (Quick Replies only, resets 24h) -> optional `Next Step` -> `Smart Delay: 22h` -> `Condition (Tag != duda_humana_2027)` -> `DM 4`. Cap qualification at `1–2` simple questions max (1 triage in DM 3 + 1 human setter diagnostic); never build 5–7 question B2B interrogation trees.
- **Inbox hygiene, dual alerts & Speed to Lead**: `DM 1` action MUST run `Mark Conversation as Closed`. Trigger `Notify Admins` on BOTH `🤔 Tengo una duda` (`Add Tag: duda_humana_2027` + `Mark Conversation as Open` + `Assign/Notify` + WhatsApp fallback) AND positive triage selections (`interes_alma_presente_2027`, `interes_iniciacion_ene2027`, `🔮 Para mí`, `🎁 Para regalar`). Keep IG `Default Reply` OFF. Target `15–30 min` response during MX business hours (`09:00–20:00`), `< 4h` max SLA.
- **Contextual Clarify opening**: Post-triage bot messages and human setter openings MUST reference the exact trigger keyword/resource the user commented on.
- **Mandatory UTMs on Akashic web links**: Append `?utm_source=manychat&utm_medium=dm&utm_campaign=<keyword_slug>` to every `web.akashicrecordscommunity.com` URL delivered in ManyChat (exclude external YouTube/Spotify/WhatsApp URLs).
- **Zero keyword collisions & Hybrid Stack without loops**: Verify live flows/tags via ManyChat MCP (`list_flows`, `list_tags`); reject exact/substring overlaps. Inside active DMs, use 1-tap Quick Replies -> `Start Flow` (from `DM 2`) gated by PDF tag `Condition` (`dm_workbook_2026` / `dm_calendario_dic2026`); max 1 hop/session. Place PDF downsells on sales flows ONLY in `DM 3` (`⏳ Lo estoy viendo`), never `DM 1`–`DM 2`.
- **Copy voice**: Write Instagram replies, DMs, and setter scripts in warm neutral Mexican Spanish (`tú`), never Rioplatense slang or Markdown `**bold**` inside IG text blocks.

## Decision Gates

| Flow Type | DM 2 Destination | Kit Email Capture Path |
| --- | --- | --- |
| Public YouTube video (`UPDATE`, `MEDITACION`, `GUIAS`, `TRANSITOS`) | Direct YouTube URL (no form) | `DM 3`/`DM 4` Quick Reply -> `WORKBOOK`/`CALENDARIO` (`Condition`: no PDF tag) |
| Downloadable PDF (`WORKBOOK`, `CALENDARIO`) | Registration landing + UTM -> Kit | Immediate Kit form + `SEQ_KIT_03_NUTRICION_2027` + IG DM Keyword fallback |
| Expiring unlisted replay (`REPLAY`) | Registration landing + UTM -> Kit | Kit delivery/nurturing + `DM 3` sales bridge |
| Direct offer (`CAMINO`, `MEMBRESIA`, `INICIACION`, `LECTURAS`, `TEPOZ`) | Sales page + UTM (+ WhatsApp) | Only `DM 3` `"Lo estoy viendo"` downsell -> `WORKBOOK` (`Condition`: no tag) |

## Execution Steps

1. Inspect live ManyChat inventory (`list_flows`, `list_tags`) and `docs/automatizaciones/copys-manychat-dm-2026-2027.md` if present.
2. Verify zero exact/substring keyword collisions; create needed `dm_<topic>_2027` tags via `manychat.create_tag` when authorized.
3. Draft flows node-by-node with UTMs on all Akashic web URLs, dual `Notify Admins` alerts (doubts + positive triage), Clarify openings, and split URL/QR nodes.
4. Validate: `0` mixed URL+QR nodes, `<= 3` URLs/card, `<= 20` UTF-16 units/label, `100%` UTMs on Akashic web URLs, `0` keyword collisions.
5. Update the playbook and return complete copy-paste blocks.

## Output Contract

Return:
- Created/reused ManyChat tag IDs.
- Node-by-node copy-paste flow(s) with explicit node types (`SOLO Botón normal`, `SOLO Botones URL`, `SOLO Quick Replies`, `SIN botones`).
- Validation counts (`buttons checked`, `0` UTF-16 violations, `0` mixed nodes, `100%` UTMs verified, `0` keyword collisions).

## References

- `references/architecture-and-patterns.md` — Wiring diagrams, `Next Step` -> `Smart Delay 22h` pattern, Hybrid Stack DAG, UTM table, Clarify + Speed to Lead setter routine, and validator checklist.
