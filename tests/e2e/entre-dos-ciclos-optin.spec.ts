import { test, expect } from "@playwright/test";
import {
  brevoOptinSchema,
  COUNTRY_OPTIONS,
  normalizeInternationalWhatsapp,
  OTHER_COUNTRY_CODE,
} from "../../src/lib/schemas/brevo-optin";
import {
  calculateCountdownState,
  ENTRE_DOS_CICLOS_END_ISO,
  ENTRE_DOS_CICLOS_START_ISO,
} from "../../src/components/sections/optin/EventCountdown";

test.describe("International WhatsApp normalization & schema validation", () => {
  test("normalizes valid local numbers across non-Mexico countries", () => {
    expect(normalizeInternationalWhatsapp("+52", "55 1234 5678")).toBe(
      "+525512345678"
    );
    expect(normalizeInternationalWhatsapp("+54", "11 5555-1234")).toBe(
      "+541155551234"
    );
    expect(normalizeInternationalWhatsapp("+54", "9 11 5555-1234")).toBe(
      "+5491155551234"
    );
    expect(normalizeInternationalWhatsapp("+34", "612 34 56 78")).toBe(
      "+34612345678"
    );
    expect(normalizeInternationalWhatsapp("+56", "9 8765 4321")).toBe(
      "+56987654321"
    );
    expect(normalizeInternationalWhatsapp("+57", "310 555 1234")).toBe(
      "+573105551234"
    );
    expect(normalizeInternationalWhatsapp("+598", "099 123 456")).toBe(
      "+598099123456"
    );
    expect(normalizeInternationalWhatsapp("+55", "11 98765-4321")).toBe(
      "+5511987654321"
    );
    expect(normalizeInternationalWhatsapp("+504", "9876-5432")).toBe(
      "+50498765432"
    );
    expect(normalizeInternationalWhatsapp("+39", "320 123 4567")).toBe(
      "+393201234567"
    );
  });

  test("handles browser autofill with + or 00 prefix even if +52 stays selected", () => {
    expect(normalizeInternationalWhatsapp("+52", "+54 9 11 5555-1234")).toBe(
      "+5491155551234"
    );
    expect(normalizeInternationalWhatsapp("+52", "+34 612 345 678")).toBe(
      "+34612345678"
    );
    expect(normalizeInternationalWhatsapp("+52", "0034 612 345 678")).toBe(
      "+34612345678"
    );
    expect(normalizeInternationalWhatsapp("+52", "+1 (305) 555-0199")).toBe(
      "+13055550199"
    );
  });

  test("strips accidentally duplicated country dial codes", () => {
    expect(normalizeInternationalWhatsapp("+54", "5491155551234")).toBe(
      "+5491155551234"
    );
    expect(normalizeInternationalWhatsapp("+54", "541155551234")).toBe(
      "+541155551234"
    );
    expect(normalizeInternationalWhatsapp("+34", "34612345678")).toBe(
      "+34612345678"
    );
    expect(normalizeInternationalWhatsapp("+56", "56987654321")).toBe(
      "+56987654321"
    );
    expect(normalizeInternationalWhatsapp("+1", "13055550199")).toBe(
      "+13055550199"
    );
    expect(normalizeInternationalWhatsapp("+598", "59899123456")).toBe(
      "+59899123456"
    );
  });

  test("supports OTHER country option for unlisted countries", () => {
    expect(
      normalizeInternationalWhatsapp(OTHER_COUNTRY_CODE, "+43 660 123 4567")
    ).toBe("+436601234567");
    expect(
      normalizeInternationalWhatsapp(OTHER_COUNTRY_CODE, "436601234567")
    ).toBe("+436601234567");
    expect(
      normalizeInternationalWhatsapp(OTHER_COUNTRY_CODE, "123456")
    ).toBeNull();
  });

  test("rejects malformed or too-short phone inputs", () => {
    expect(normalizeInternationalWhatsapp("+54", "12345")).toBeNull();
    expect(normalizeInternationalWhatsapp("+54", "abc1234567")).toBeNull();
    expect(normalizeInternationalWhatsapp("+54", "54+91155551234")).toBeNull();
    expect(
      normalizeInternationalWhatsapp("+52", "12345678901234567890")
    ).toBeNull();
  });

  test("brevoOptinSchema produces normalized whatsappE164 output", () => {
    const parsed = brevoOptinSchema.safeParse({
      fullName: "María Gómez",
      email: "Maria@Example.com",
      countryCode: "+52",
      whatsapp: "+54 9 11 5555-1234",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.email).toBe("maria@example.com");
      expect(parsed.data.whatsappE164).toBe("+5491155551234");
    }
  });
});

test.describe("Entre Dos Ciclos opt-in form E2E", () => {
  test("renders expanded country list, tel-national autocomplete, and dynamic OTHER placeholder", async ({
    page,
  }) => {
    await page.goto("/entre-dos-ciclos");

    const select = page.locator('select[aria-label="Código de país"]');
    const waInput = page.locator("#WHATSAPP");

    await expect(select).toBeVisible();
    await expect(select.locator("option")).toHaveCount(COUNTRY_OPTIONS.length);
    await expect(waInput).toHaveAttribute("autocomplete", "tel-national");
    await expect(waInput).toHaveAttribute(
      "placeholder",
      "Tu número móvil (sin código)"
    );

    await select.selectOption(OTHER_COUNTRY_CODE);
    await expect(waInput).toHaveAttribute(
      "placeholder",
      "Ej: +39 320 123 4567"
    );
  });

  test("accepts +XX autofill and non-Mexico submissions without client-side blocking", async ({
    page,
  }) => {
    const submittedPayloads: string[] = [];

    await page.route("**/entre-dos-ciclos", async (route) => {
      if (route.request().method() === "POST") {
        submittedPayloads.push(route.request().postData() ?? "");
        await route.fulfill({ status: 500, body: "mocked-for-test" });
        return;
      }
      await route.continue();
    });

    await page.goto("/entre-dos-ciclos");

    const nameInput = page.locator("#NOMBRE_COMPLETO");
    const emailInput = page.locator("#EMAIL");
    const select = page.locator('select[aria-label="Código de país"]');
    const waInput = page.locator("#WHATSAPP");
    const submitBtn = page.locator('button[type="submit"]');

    await nameInput.fill("Lucía Fernández");
    await emailInput.fill("lucia.test@example.com");

    // 1. Invalid short number is blocked client-side before POST
    await select.selectOption("+54");
    await waInput.fill("1234");
    await submitBtn.click();
    await expect(page.locator("#error-message")).toBeVisible();
    await expect(waInput).toHaveAttribute("aria-invalid", "true");
    expect(submittedPayloads).toHaveLength(0);

    // 2. Autofilled '+54 9 11 5555-1234' even with default '+52' passes validation and posts
    await select.selectOption("+52");
    await waInput.fill("+54 9 11 5555-1234");
    await submitBtn.click();
    await expect.poll(() => submittedPayloads.length).toBe(1);
    expect(submittedPayloads[0]).toContain("+54 9 11 5555-1234");

    // 3. Newly added country (+55 Brazil) submits cleanly
    await select.selectOption("+55");
    await waInput.fill("11 98765-4321");
    await submitBtn.click();
    await expect.poll(() => submittedPayloads.length).toBe(2);
    expect(submittedPayloads[1]).toContain('"+55"');

    // 4. OTHER country option with unlisted European number submits cleanly
    await select.selectOption(OTHER_COUNTRY_CODE);
    await waInput.fill("+43 660 123 4567");
    await submitBtn.click();
    await expect.poll(() => submittedPayloads.length).toBe(3);
    expect(submittedPayloads[2]).toContain(`"${OTHER_COUNTRY_CODE}"`);
  });

  test("countdown helper handles upcoming, live, and ended states cleanly", () => {
    const startMs = Date.parse(ENTRE_DOS_CICLOS_START_ISO);
    const endMs = Date.parse(ENTRE_DOS_CICLOS_END_ISO);

    const upcoming = calculateCountdownState(
      startMs - (2 * 86_400 + 3 * 3_600 + 15 * 60 + 42) * 1000,
      startMs,
      endMs
    );
    expect(upcoming).toEqual({
      status: "upcoming",
      days: 2,
      hours: 3,
      minutes: 15,
      seconds: 42,
    });

    expect(calculateCountdownState(startMs + 60_000, startMs, endMs).status).toBe(
      "live"
    );
    expect(calculateCountdownState(endMs + 1_000, startMs, endMs).status).toBe(
      "ended"
    );
  });

  test("renders live 4-unit countdown, 9:16 Tamara video with poster, and fits desktop viewport", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/entre-dos-ciclos", { waitUntil: "networkidle" });

    // Countdown renders 4 numeric units (no '--' placeholder left)
    const countdown = page.getByTestId("event-countdown");
    await expect(countdown).toBeVisible();
    for (const unit of ["days", "hours", "minutes", "seconds"]) {
      const unitEl = countdown.locator(`[data-countdown-unit="${unit}"]`);
      await expect(unitEl).toBeVisible();
      await expect(unitEl.locator("span").first()).toHaveText(/^\d{2,}$/);
    }

    // Tamara vertical 9:16 video + poster + 39.35s cutoff + unmute toggle
    const videoWrapper = page.getByTestId("tamara-invite-video");
    await expect(videoWrapper).toBeVisible();
    const video = videoWrapper.locator("video");
    await expect(video).toHaveAttribute(
      "src",
      "/entre%20ciclos/entredosciclos_whatsapp.mp4#t=0,39.35"
    );
    await expect(video).toHaveAttribute(
      "poster",
      "/entre%20ciclos/entredosciclos_whatsapp_poster.jpg"
    );

    // Desktop countdown numerals are prominently scaled (>= 24px)
    const daysNumFontSize = await countdown
      .locator('[data-countdown-unit="days"] span')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(daysNumFontSize).toBeGreaterThanOrEqual(24);

    const videoBox = await videoWrapper.boundingBox();
    expect(videoBox).not.toBeNull();
    if (videoBox) {
      const ratio = videoBox.width / videoBox.height;
      expect(ratio).toBeGreaterThan(0.5);
      expect(ratio).toBeLessThan(0.62);
      // Fits cleanly inside 900px desktop height
      expect(videoBox.y + videoBox.height).toBeLessThanOrEqual(890);
    }

    // Submit CTA visible above the fold on desktop
    const ctaBox = await page.locator('button[type="submit"]').boundingBox();
    expect(ctaBox).not.toBeNull();
    if (ctaBox) {
      expect(ctaBox.y + ctaBox.height).toBeLessThanOrEqual(890);
    }

    // Clicking "Activar sonido" switches from muted preview to active sound controls
    const unmuteBtn = videoWrapper.getByRole("button", {
      name: /Activar sonido|Ver invitación/i,
    });
    await expect(unmuteBtn).toBeVisible();
    await unmuteBtn.click();
    await expect(
      videoWrapper.getByRole("button", { name: "Silenciar video" })
    ).toBeVisible();

    // Seeking past 39.35s while unmuted pauses and clamps at <= 39.4s (never shows "COMENTA AQUÍ")
    const cutoffResult = await video.evaluate(async (v: HTMLVideoElement) => {
      v.currentTime = 39.4;
      v.dispatchEvent(new Event("timeupdate"));
      await new Promise((r) => setTimeout(r, 150));
      return { paused: v.paused, currentTime: v.currentTime };
    });
    expect(cutoffResult.paused).toBe(true);
    expect(cutoffResult.currentTime).toBeLessThanOrEqual(39.4);

    expect(consoleErrors).toEqual([]);
  });

  test("mobile layout keeps form first and Tamara vertical video below it", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/entre-dos-ciclos", { waitUntil: "networkidle" });

    const formBox = await page.locator("#sib-form").boundingBox();
    const videoBox = await page
      .getByTestId("tamara-invite-video")
      .boundingBox();

    expect(formBox).not.toBeNull();
    expect(videoBox).not.toBeNull();
    if (formBox && videoBox) {
      expect(formBox.y).toBeLessThan(videoBox.y);
    }
  });
});
