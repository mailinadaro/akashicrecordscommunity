# ManyChat Instagram DM Architecture & Patterns (Akashic Records Community)

Supporting technical reference for the `manychat-dm-automations` skill.

---

## 1. Two-Node Split Pattern (No Mixing URL Buttons + Quick Replies)

In ManyChat's Instagram DM builder, a single Message node accepts **either** Buttons (max 3 URL) **or** Quick Replies — never both together. Whenever a branch must deliver URLs and also capture follow-up intent or route to human chat, wire two consecutive Message nodes via `Next Step`:

```text
[NODO 3A-1 · SOLO Botones URL (max 3)]
        │ (Next Step)
        ▼
[Condition: Tag NO es dm_workbook_2026 / dm_calendario_dic2026]
   ├── SÍ (no tiene PDF) ──► [NODO 3A-2a · SOLO Quick Replies: PDF / Tengo una duda]
   │                              │ (Next Step — bottom circle of the block)
   │                              ▼
   └── NO (ya tiene PDF) ──► [NODO 3A-2b · SOLO Quick Reply: Tengo una duda]
                                  │ (Next Step — connect BOTH to the SAME Smart Delay)
                                  ▼
                     [Smart Delay: 22 horas]
                                  │
                                  ▼
                [Condition 1: Tag NO es duda_humana_2027]
                   ├── NO (humano activo) ──► (Stop)
                   └── SÍ ──► [Condition 2: Tag NO es PDF tag]
                                 ├── SÍ ──► [NODO 4A · SOLO Quick Replies: PDF / Duda]
                                 └── NO ──► [NODO 4B · SIN botones (texto humano)]
```

**Important ManyChat UI notes:**
- Use a standard **Instagram → Text** node with Quick Replies (not `Data Collection / User Input`) so the bottom `Next Step` connector remains available.
- Multiple `Next Step` wires can feed into the **same** `Smart Delay: 22 horas` node to avoid duplicating Conditions and DM 4 blocks.
- Because `Smart Delay: 22 horas` waits before sending DM 4, the Quick Replies on `NODO 3A-2` stay visible and interactive immediately.

---

## 2. Hybrid Stack (Directed Cross-Pollination Without Loops)

```text
LAYER 1 · ZERO-FRICTION ATTRACTION (Direct YouTube Link)
  UPDATE / MEDITACION / GUIAS / TRANSITOS
        │  (DM 3 & DM 4 · Condition: does NOT have PDF tag)
        ▼  1-tap Quick Reply -> Start Flow (from DM 2)
LAYER 2 · OWNED EMAIL CAPTURE (Landing -> Kit · SEQ_KIT_03_NUTRICION_2027)
  WORKBOOK / CALENDARIO / REPLAY
        │  (DM 3 + Kit 3-email nurturing sequence)
        ▼
LAYER 3 · CONVERSION & HUMAN CLOSING (Direct Sales Page + Live Chat / WhatsApp)
  MEMBRESIA / INICIACION / CAMINO / LECTURAS / TEPOZ
        ├── Ready buyer       -> Web + WhatsApp
        ├── Human question    -> duda_humana_2027 + Live Chat Open + Notify
        └── "Lo estoy viendo" -> Condition (NO dm_workbook_2026) -> Downsell to Layer 2
```

**Fallback trigger rule:** Add a second trigger `Instagram DM Keyword` (`WORKBOOK`, `CALENDARIO`) on the two PDF flows so leads replying by text days later (after the 24h window closed) still trigger the flow automatically.

---

## 3. Canonical Live Tags, UTM Pattern & Active Keywords (Verified Dec 2026)

**Mandatory UTM pattern for every `web.akashicrecordscommunity.com` URL in ManyChat:**
```text
?utm_source=manychat&utm_medium=dm&utm_campaign=<keyword_slug>
```
Examples:
- `https://web.akashicrecordscommunity.com/alma-presente?utm_source=manychat&utm_medium=dm&utm_campaign=membresia`
- `https://web.akashicrecordscommunity.com/iniciacion?utm_source=manychat&utm_medium=dm&utm_campaign=iniciacion`
- `https://web.akashicrecordscommunity.com/lecturas?utm_source=manychat&utm_medium=dm&utm_campaign=lecturas`
- `https://web.akashicrecordscommunity.com/lead-magnet/workbook?utm_source=manychat&utm_medium=dm&utm_campaign=workbook`

| Keyword(s) | `utm_campaign` | Flow Name | DM 1 Tag (ID) | Destination |
| :--- | :--- | :--- | :--- | :--- |
| `REPLAY` | `replay` | `REPLAY - ENTRE DOS CICLOS` | `dm_replay_2026` (`104766199`) | `/entre-dos-ciclos` (+ UTM) |
| `WORKBOOK` | `workbook` | `LEAD MAGNET- WORKBOOK 1` | `dm_workbook_2026` (`104766200`) | `/lead-magnet/workbook` (+ UTM) |
| `CALENDARIO` | `calendario` | `LEAD MAGNET - CALENDARIO DICIEMBRE` | `dm_calendario_dic2026` (`104766201`) | `/lead-magnet/calendario` (+ UTM) |
| `TEPOZ` | `tepoz` | `CIERRE TEPOZ 2026` | `tepozDIC2026` (`103321776`) | `/aprende/cierre-2026-presencial-tepoztlan` |
| *New Follower* | `nuevo_seguidor` | `Saludá a tus nuevos seguidores` | `dm_nuevo_seguidor_2026` (`104766207`) | `/lead-magnet/calendario` (+ UTM) |
| `UPDATE` | `update` | `UPDATE DICIEMBRE 2026` | `dm_update_dic2026` (`104766205`) | YouTube / Spotify / Blog (direct) |
| `CAMINO` | `camino` | `VENTA - MEMBRESIA + INICIACION` | `dm_camino_2027` (`104766206`) | `/alma-presente` & `/iniciacion` (+ UTM) |
| `MEDITACION`, `MEDITACIÓN` | `meditacion` | `NUTRICION - MEDITACION 2027` | `dm_meditacion_2027` (`104884673`) | YouTube direct (`03_Meditacion_Guiada_2027`) |
| `GUIAS`, `GUÍAS` | `guias` | `NUTRICION - CANALIZACION GUIAS 2027` | `dm_guias_2027` (`104884674`) | YouTube direct (`01_Mensaje_Guias_2027`) |
| `TRANSITOS`, `TRÁNSITOS`, `TRANSITO`, `TRÁNSITO` | `transitos` | `NUTRICION - TRANSITOS 2027` | `dm_transitos_2027` (`104884675`) | YouTube direct (`02_Transitos_Astrologicos_2027`) |
| `LECTURAS`, `LECTURA` | `lecturas` | `VENTA - LECTURAS FIN DE AÑO 2027` | `dm_lecturas_2027` (`104943599`) | `/lecturas` (+ UTM) |
| `MEMBRESIA`, `MEMBRESÍA` | `membresia` | `VENTA - MEMBRESIA ALMA PRESENTE 2027` | `dm_membresia_2027` (`104943600`) | `/alma-presente` (+ UTM) |
| `INICIACION`, `INICIACIÓN` | `iniciacion` | `VENTA - INICIACION` | `dm_iniciacion_2027` (`104943604`) | `/iniciacion` (+ UTM) |

**Shared intent & routing tags:**
- `interes_alma_presente_2027` (`104766208`)
- `interes_iniciacion_ene2027` (`104766209`)
- `duda_humana_2027` (`104766211`)
- `entreDosCiclos2026` (`103320926`)
- WhatsApp Directo: `https://wa.me/525559465126`

---

## 4. Inbox Hygiene, Dual Alerts, Clarify Opening & Speed to Lead

1. **Automated deliveries stay closed:** Every `DM 1` Action block sets `Mark Conversation as Closed`.
2. **Dual Alert Handoff (`Notify Admins`):**
   - **Alert A (Human doubt):** Every `🤔 Tengo una duda` branch sets `Add Tag: duda_humana_2027` + `Mark Conversation as Open` + `Assign Conversation / Notify Admins`.
   - **Alert B (Positive triage / hot buying intent):** Every positive triage selection (`💜 Me quiero sumar`, `📖 Quiero entrar`, `💜 Alma Presente`, `📖 Solo Iniciación`, `🔮 Para mí`, `🎁 Para regalar`) sets `Add Tag: interes_*` (where applicable) + `Notify Admins` so the setter can follow up while intent is hot.
3. **Default Reply OFF:** Disable `Settings -> Instagram -> Default Reply` so free-text user replies are never interrupted by a bot.
4. **Max 1–2 qualification questions:** Keep automated triage to 1 step (`DM 3`) plus 1 human diagnostic question — never build 5–7 question B2B interrogation trees.
5. **Contextual Clarify Opening (Setter template):**
   > `¡Hola [Nombre]! 🤍 Aquí [Tu nombre] del equipo de Akashic. Vi que comentaste [PALABRA_CLAVE / recurso] — ¿qué fue lo que más te resonó o qué duda tienes? Para orientarte mejor: ¿nunca abriste tus Registros todavía o ya tienes experiencia y buscas sostener tu práctica en comunidad? ✨`
6. **Speed to Lead SLA (MX time, `09:00–20:00`):**
   - **Hot leads (`duda_humana_2027` + positive triage alerts):** Target **`15–30 min`** via ManyChat mobile push notifications; **`< 4h` max SLA** as operational floor.
   - **Before hour 24 expires:** Move ongoing payment/schedule chats to WhatsApp (`wa.me/525559465126`) and mark Live Chat `Closed`.

---

## 5. Deterministic Validation Checklist (Python)

Before delivering any new or edited flow, verify:
1. `len(label.encode("utf-16-le")) // 2 <= 20` for every Button and Quick Reply.
2. Zero message nodes contain both `Botón URL` and `Quick Reply`.
3. Every URL node has `<= 3` URL buttons.
4. Every `web.akashicrecordscommunity.com` URL includes `?utm_source=manychat&utm_medium=dm&utm_campaign=<keyword_slug>`.
5. No keyword is an exact match or substring of another active flow's keyword.
