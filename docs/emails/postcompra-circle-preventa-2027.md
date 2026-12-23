# Pack de Emails Post-compra y Guía de Paywalls en Circle · Edición 2027

Este documento reúne los **3 correos post-compra listos para copiar y pegar**, los **bullets de "Qué incluye"** actualizados y los **ajustes de countdown** dentro de cada Paywall activo en Circle (`Payments → Paywalls → [Paywall]`).

> **Regla operativa vigente:**
> - **Acceso inmediato a Circle** al comprar (`https://escuela.akashicrecordscommunity.com`). Sin sala de espera ni fecha de apertura futura.
> - **Membresía Alma Presente:** inicio oficial de la programación mensual el **lunes 1 de febrero de 2027**.
> - **Iniciación Akáshica en Vivo:** **sábados 20 y 27 de febrero y 6 de marzo de 2027**, de **10:00 a 13:30 h (horario de México)**.
> - **Bono Plan Anual:** mantiene la Iniciación en Vivo **100% bonificada** sin fecha límite vencida.
> - **Beneficio post-Iniciación:** copy consultivo de **atención preferencial** si deciden sumarse al Plan Anual (sin mencionar monto fijo ni fecha límite).

---

## 1. Tabla Maestra de Configuración de Paywalls en Circle

| Campo en Circle Paywall | Membresía Anual (`ID 192669`) | Membresía Trimestral (`ID 192693`) | Iniciación Akáshica (`ID 192692`) |
| :--- | :--- | :--- | :--- |
| **Access → Access Groups** | `Membresía Alma Presente` (`181218`) **+** `Iniciación Akáshica` (`181221`) | `Membresía Alma Presente` (`181218`) | `Iniciación Akáshica` (`181221`) |
| **Post-purchase → Custom Redirect URL** | `https://web.akashicrecordscommunity.com/thank-you/alma-presente/anual` | `https://web.akashicrecordscommunity.com/thank-you/alma-presente/trimestral` | `https://web.akashicrecordscommunity.com/thank-you/iniciacion` |
| **Checkout URL pública** | `https://escuela.akashicrecordscommunity.com/checkout/alma-presente` | `https://escuela.akashicrecordscommunity.com/checkout/membresia-trimestral` | `https://escuela.akashicrecordscommunity.com/checkout/iniciacion-akashica` |
| **Countdown en checkout** | **DESACTIVAR** (tenía fecha vencida `2026-12-20`) | Ya desactivado (`enabled: false`) | **DESACTIVAR** (o mover a `2027-02-20T05:59:00Z` si se usa) |
| **Post-purchase → Thank you email** | Email 1 (abajo) · Botón: `Accede a la Plataforma` | Email 2 (abajo) · Botón: `Accede a la Plataforma` | Email 3 (abajo) · Botón: `Accede a la Plataforma` |

---

## 2. Paywall `192669` — Membresía Alma Presente · Plan Anual

### A. Countdown (Customize → Countdown)
- **Desactivar** (`enabled: false`), ya que tenía configurada la fecha vencida `2026-12-20`.

### B. Bullets de "Qué incluye" (Customize → Benefits)
Reemplazar únicamente los últimos 2 bullets (los 3 primeros y el 5.º ya son evergreen):
- **Bullet 4 — Título:** `Bonus: Iniciación Akáshica en Vivo`
  **Descripción:** `Incluida sin costo adicional con tu Plan Anual: 3 jornadas en vivo por Zoom (20 y 27 de febrero y 6 de marzo, 10:00 a 13:30 h MX), manual El ABC Akáshico, bitácora de 21 días, meditaciones y Masterclass Era de Acuario.`
- **Bullet 6 — Título:** `Acceso inmediato a Circle y WhatsApp`
  **Descripción:** `Al confirmar tu inscripción ingresas de inmediato a nuestra plataforma privada en Circle (web y app móvil) y a las comunidades de WhatsApp. La programación mensual oficial comienza el 1 de febrero de 2027.`

### C. Email Post-compra (`Post-purchase → Thank you email`)

**Asunto:**
`¡Bienvenido a tu Plan Anual de Alma Presente! Tu acceso a Circle ya está activo`

**Cuerpo (copiar y pegar):**

```text
Hola, {first_name},

¡Qué alegría recibirte! Tu inscripción al Plan Anual de Alma Presente ya está 100% confirmada, incluyendo tu participación bonificada en la Iniciación Akáshica en Vivo.

Ya tienes acceso inmediato a nuestra plataforma exclusiva de comunidad y contenidos (Circle) con este mismo correo electrónico (puedes ingresar desde computadora o desde la app móvil "Circle Communities").

---

PASO 1 (HOY): INGRESA A CIRCLE Y ÚNETE A WHATSAPP

1. Ingresa a nuestra plataforma exclusiva en Circle:
https://escuela.akashicrecordscommunity.com

2. Comunidad principal de Membresía Alma Presente (tu casa durante todo el año):
https://chat.whatsapp.com/GarAoYBy9sD5CtlyKZP4ib

3. Grupo exclusivo de tu Iniciación Akáshica en Vivo (bonus incluido en tu Plan Anual):
https://chat.whatsapp.com/Fzvzkpt4rGJLbLmzsZ239x
En este grupo recibirás recordatorios, preparación previa y los enlaces de Zoom de tus tres jornadas en vivo.

---

TUS FECHAS CLAVE 2027

• Desde hoy: Acceso inmediato a tus áreas de Membresía e Iniciación en Circle (web y app móvil) y al curso grabado de Iniciación para explorar a tu ritmo.
• Lunes 1 de febrero de 2027: Inicio oficial de la programación mensual de Alma Presente (Update Akáshico privado, meditaciones semanales los jueves a las 08:00 h MX, workbook mensual y Círculo de Integración).
• Sábados 20 y 27 de febrero y 6 de marzo de 2027 (10:00 a 13:30 h, horario de México): Tus tres jornadas en vivo por Zoom de la Iniciación Akáshica con Tamara Ciriza. Todas quedan grabadas en Circle.

---

PARA NO PERDERTE NADA

• Descarga la app "Circle Communities" en Google Play Store (Android) o App Store (iPhone) y activa las notificaciones.
• Guarda nuestro remitente oficial en tus contactos: hola@akashicrecordscommunity.com
• Si tienes cualquier consulta o necesitas ayuda con tu acceso, escríbenos a hola@akashicrecordscommunity.com y nuestro equipo te ayudará a la brevedad.

Gracias por regalarte un año entero de presencia, escucha y acompañamiento. Nos espera un 2027 muy especial en comunidad.

Con cariño,
Tamara Ciriza y el equipo de Akashic Records Community
```

---

## 3. Paywall `192693` — Membresía Alma Presente · Plan Trimestral

### A. Bullets de "Qué incluye" (Customize → Benefits)
Reemplazar únicamente el último bullet (los 4 primeros ya son evergreen):
- **Bullet 5 — Título:** `Acceso inmediato a Circle y comunidad WhatsApp`
  **Descripción:** `Apenas confirmas tu compra ingresas de inmediato a nuestra plataforma privada en Circle (web y app móvil) y a la comunidad de WhatsApp. La programación mensual oficial comienza el 1 de febrero de 2027.`

### B. Email Post-compra (`Post-purchase → Thank you email`)

**Asunto:**
`¡Bienvenido a Alma Presente! Tu acceso a Circle ya está activo`

**Cuerpo (copiar y pegar):**

```text
Hola, {first_name},

¡Bienvenido a Alma Presente! Tu inscripción a la Membresía Trimestral ya está 100% confirmada.

Ya tienes acceso inmediato a nuestra plataforma exclusiva de comunidad y contenidos (Circle) con este mismo correo electrónico, incluyendo el curso grabado de Iniciación a los Registros Akáshicos para recorrer a tu ritmo.

---

PASO 1 (HOY): INGRESA A CIRCLE Y ÚNETE A WHATSAPP

1. Plataforma exclusiva en Circle:
https://escuela.akashicrecordscommunity.com

2. Comunidad privada de WhatsApp de Alma Presente:
https://chat.whatsapp.com/GarAoYBy9sD5CtlyKZP4ib
En este grupo compartimos avisos de cada encuentro, recordatorios y preparación previa.

---

TUS FECHAS CLAVE 2027

• Desde hoy: Acceso inmediato a tu espacio en Circle (web y app móvil) y al curso grabado de Iniciación a los Registros Akáshicos.
• Lunes 1 de febrero de 2027: Inicio oficial de la programación mensual de Alma Presente (Update Akáshico privado en vivo, meditaciones semanales los jueves a las 08:00 h MX, workbook descargable y Círculo de Integración).

---

PARA NO PERDERTE NADA

• Descarga la app "Circle Communities" en Google Play Store (Android) o App Store (iPhone) y activa las notificaciones.
• Guarda nuestro remitente oficial en tus contactos: hola@akashicrecordscommunity.com
• Si tienes alguna duda o necesitas asistencia técnica, escríbenos directamente a hola@akashicrecordscommunity.com.

Qué alegría recibirte en esta nueva etapa. Este espacio existe para acompañarte a volver a ti cada mes con calma y claridad.

Con cariño,
Tamara Ciriza y el equipo de Akashic Records Community
```

---

## 4. Paywall `192692` — Iniciación Akáshica en Vivo

### A. Countdown (Customize → Countdown)
- **Desactivar** (`enabled: false`), o actualizar `finish_at` a `2027-02-20T05:59:00Z` si se decide mantener cuenta regresiva de cierre.

### B. Bullets de "Qué incluye" (Customize → Benefits)
Actualizar los bullets 1, 4 y 5:
- **Bullet 1 — Título:** `3 jornadas en vivo por Zoom (febrero – marzo 2027)`
  **Descripción:** `Sábados 20 y 27 de febrero y 6 de marzo de 10:00 a 13:30 h (horario de México). 10 horas y 30 minutos de formación guiada paso a paso para abrir, leer y cerrar tus propios Registros Akáshicos.`
- **Bullet 4 — Título:** `Masterclass Era de Acuario y grabaciones`
  **Descripción:** `Incluye acceso a la Masterclass Era de Acuario y a todas las grabaciones de las 3 jornadas en vivo (disponibles durante 3 meses en nuestra plataforma exclusiva).`
- **Bullet 5 — Título:** `Acceso inmediato a Circle y grupo de WhatsApp`
  **Descripción:** `Apenas confirmas tu inscripción accedes de inmediato a nuestra plataforma exclusiva en Circle y al grupo privado de WhatsApp de Iniciación con los recordatorios y enlaces de Zoom.`

### C. Email Post-compra (`Post-purchase → Thank you email`)

**Asunto:**
`¡Tu lugar en la Iniciación Akáshica está confirmado! Acceso inmediato a Circle y WhatsApp`

**Cuerpo (copiar y pegar):**

```text
Hola, {first_name},

¡Bienvenido a tu Iniciación Akáshica! Tu inscripción a las tres jornadas en vivo de febrero y marzo 2027 ya está 100% confirmada.

Ya tienes acceso inmediato a nuestra plataforma exclusiva de formación y comunidad en Circle (donde encontrarás el espacio de bienvenida, el manual digital El ABC Akáshico, meditaciones preparatorias, bitácora y grabaciones) con este mismo correo electrónico.

---

PASO 1 (HOY): INGRESA A CIRCLE Y ÚNETE AL GRUPO DE WHATSAPP

1. Plataforma exclusiva en Circle:
https://escuela.akashicrecordscommunity.com

2. Grupo privado de WhatsApp de tu Iniciación Akáshica:
https://chat.whatsapp.com/Fzvzkpt4rGJLbLmzsZ239x
En este grupo compartimos ejercicios previos de preparación y los recordatorios con los enlaces de Zoom para cada encuentro.

---

AGENDA TUS FECHAS CLAVE (10:00 A 13:30 H · HORARIO DE MÉXICO)

• Sábado 20 de febrero de 2027: Jornada 1 · Recordar y Conectar (en vivo por Zoom).
• Sábado 27 de febrero de 2027: Jornada 2 · Escuchar y Calibrar (en vivo por Zoom).
• Sábado 6 de marzo de 2027: Jornada 3 · Integrar y Sostener (en vivo por Zoom).

Si por alguna razón no puedes asistir en vivo a alguna jornada, todas las clases quedan grabadas y disponibles en Circle dentro de las 24 horas siguientes.

---

PARA NO PERDERTE NADA

• Descarga la app "Circle Communities" en Google Play Store (Android) o App Store (iPhone) y activa las notificaciones.
• Agrega hola@akashicrecordscommunity.com a tus contactos seguros.
• Si al finalizar tu proceso sientes el deseo de seguir acompañado/a durante todo el año en el Plan Anual de Alma Presente, contarás con una atención preferencial por ser alumno/a de la Iniciación (escríbenos por correo o WhatsApp cuando quieras conocer el beneficio vigente).
• Si tienes cualquier consulta sobre tu inscripción o correo de acceso, escríbenos a hola@akashicrecordscommunity.com.

Será un honor acompañarte paso a paso en este camino de regreso a tu alma.

Con cariño,
Tamara Ciriza y el equipo de Akashic Records Community
```
