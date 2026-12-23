import { buildWhatsAppUrl } from "@/config/site.config";
import {
  DEFAULT_ZOOM_URL,
  SHOW_SEASONAL_UMBRAL,
  type LecturasPreparacionConfig,
} from "@/config/pages/lecturas-preparacion.config";

export const lecturasPreparacionEnConfig: LecturasPreparacionConfig = {
  showSeasonalUmbral: SHOW_SEASONAL_UMBRAL,
  showFirstTimeReading: true,
  metadata: {
    title: "Your Preparation Space · 1-on-1 Akashic Readings",
    absoluteTitle: true,
    description:
      "Private preparation sanctuary, Zoom room access, and pre-session resources for your 1-on-1 Akashic Records Reading with Tamara Ciriza.",
    path: "/your-preparation-space",
    noIndex: true,
  },
  uiLabels: {
    zoom: {
      imageAlt: "Intimate sanctuary table prepared for your Zoom session",
      metaBadges: ["1-on-1 Session", "Private Zoom Room", "Camera On"],
      copyLinkLabel: "Copy link",
      copiedLinkLabel: "Link copied!",
      meetingIdLabel: "Meeting ID:",
      passcodeLabel: "Passcode:",
    },
    checklist: {
      progressLabel: "Your progress",
      ofLabel: "of",
      readyLabel: "ready",
      imageAlt: "Artisan notebook, brass pen, and warm tea in morning light",
      storageKey: "akashic_preparation_steps_en_v1",
    },
    resourceCard: {
      doneLabel: "Completed",
      markDoneLabel: "Mark as done",
      storageKey: "akashic_umbral_resources_en_v1",
    },
  },
  header: {
    badgeText: "BOOKING CONFIRMED · YOUR PREPARATION SPACE",
    title: "Your place is reserved. Your preparation begins here.",
    subtitleSeasonal:
      "Thank you for your trust. While we await the day of our live session, we created this intimate sanctuary so you can return to it whenever you need to quiet your mind and prepare your heart.",
    subtitleEvergreen:
      "Thank you for your trust. While we await the day of our live session, we designed this page so you can come back to it as many times as you need.",
    bookmarkNotice:
      "Bookmark this link or pin our WhatsApp chat so you always have your Zoom room access and preparation journey close at hand.",
    timelineSteps: [
      {
        step: "01",
        label: "Today · Spot reserved",
        detail:
          "Save the Zoom link in your calendar and begin your Threshold Kit.",
      },
      {
        step: "02",
        label: "Weeks leading up",
        detail:
          "Complete the Workbook, listen to the meditation, and prepare your 4 questions.",
      },
      {
        step: "03",
        label: "Day of your session",
        detail:
          "Join the private Zoom room 5 minutes early in a quiet space with water nearby.",
      },
    ],
  },
  zoomCard: {
    kicker: "LIVE SESSION ROOM",
    title: "Your access to the session",
    description:
      "On the day and time we coordinated via WhatsApp, we will connect through this link:",
    ctaLabel: "Join the Zoom Room",
    ctaUrl: DEFAULT_ZOOM_URL,
    meetingId: "893 7887 1904",
    passcode: "827734",
    microCopy: "Please check your audio and internet connection before joining.",
  },
  onboarding: {
    eyebrow: "PREPARATION GUIDE",
    title: "How to prepare for your reading",
    intro:
      "What we are about to share is a sacred encounter with your soul—I encourage you to honor it with calm and presence.",
    steps: [
      {
        stepNumber: "01",
        icon: "calendar",
        title: "Make space in your schedule",
        description:
          "Clear the full time for your session (3–4 hours for a Clarity Session or 6 hours for the Soul Path) and leave 30 minutes before and 30 minutes after. If possible, keep unhurried time for yourself afterward to integrate your experience.",
      },
      {
        stepNumber: "02",
        icon: "shield",
        title: "Privacy and a stable connection",
        description:
          "Prepare a welcoming, clean, and tidy space where no one will interrupt you so you can stay calm and present throughout our encounter.",
      },
      {
        stepNumber: "03",
        icon: "coffee",
        title: "Prepare tea, coffee, snacks (or even a meal!)",
        description:
          "If you are taking the extended journey, you will have about 2 free hours in between, and this work can easily build an appetite. Keep water and something nourishing close by.",
      },
      {
        stepNumber: "04",
        icon: "palette",
        title: "Prepare nourishing activities",
        description:
          "You can paint, meditate, read, journal, or listen to music during the pause or after closing. As much as possible, I recommend avoiding work and social media.",
      },
      {
        stepNumber: "05",
        icon: "video",
        title: "Prepare a device to record",
        description:
          "Or ensure free storage on your computer to record our Zoom session. If you cannot record it, I can record it for you (please note that technical glitches can occasionally happen).",
      },
      {
        stepNumber: "06",
        icon: "pen",
        title: "Take time to prepare 4 topics or questions",
        description:
          "Choose themes that truly matter to you. They can be broad life areas or specific questions—what matters most is that they feel alive and present in you right now.",
      },
    ],
  },
  firstTimeReading: {
    badge: "BEFORE YOUR SESSION",
    title: "Is this your first reading?",
    description:
      "If you have never had an Akashic reading before and would like to arrive with peace of mind knowing exactly how this encounter unfolds, I recommend watching this video before our session.",
    ctaLabel: "Watch Video on YouTube",
    videoUrl: "https://youtu.be/QMrWsmF3Kaw",
    thumbnailSrc: "/preparacion/miniatura-tu-primera-lectura-en.jpg",
    audioTip:
      "English audio available on YouTube: tap Settings (⚙) → Audio track → English (or turn on CC subtitles).",
  },
  umbralJourney: {
    sectionKicker: "PREPARATION KIT · 2026–2027 THRESHOLD",
    sectionTitle:
      "Your Threshold Kit: how to make the most of these weeks before your reading",
    introProse:
      "You are crossing a meaningful moment: the threshold between a year coming to a close and a new one just beginning. So these weeks leading up to your session do not feel like a passive wait—or an overwhelming to-do list—we arranged these four resources into three simple moments. Go at your own pace:",
    audioTip: {
      title: "Watching in English? English audio is available on YouTube",
      description:
        "All videos below support YouTube's English dubbed audio track. Once you open a video, click the Settings gear (⚙) → Audio track → English (or enable CC captions).",
    },
    moments: [
      {
        id: "moment-1-closure",
        momentNumber: "01",
        label: "Moment I",
        title: "Inhabiting the closure",
        timing: "First step · Upon confirming your session",
        contextSubtitle:
          "Before envisioning what comes next, it helps to offer an honest closure to the cycle you are leaving behind so you arrive lighter to your reading.",
        layout: "centered",
        resources: [
          {
            id: "workbook-closure-2026-en",
            kind: "pdf",
            formatBadge: "INTERACTIVE PDF",
            durationOrPages: "Practical closure guide",
            thumbnailSrc: "/preparacion/workbook-hojas-mockup-en.jpg",
            title: "Integration & Closure Workbook",
            usageGuide:
              "Choose a quiet afternoon, pour yourself something warm, and answer these prompts in writing. It will help you clarify your lessons and name what you are ready to release before opening your new cycle.",
            ctaLabel: "Download Closure Workbook",
            targetUrl: "/lead-magnets/WORKBOOK-2026-2027-EN.pdf",
            downloadFileName: "Between-Two-Cycles-Workbook-2026-2027-EN.pdf",
          },
        ],
      },
      {
        id: "moment-2-stillness",
        momentNumber: "02",
        label: "Moment II",
        title: "Settling & listening",
        timing: "Second step · Days before your session",
        contextSubtitle:
          "Once you have put your thoughts onto paper, it is time to step out of your head and let what stirred settle into your body.",
        layout: "centered",
        resources: [
          {
            id: "integration-meditation-en",
            kind: "video",
            formatBadge: "YOUTUBE · EN AUDIO",
            durationOrPages: "Guided meditation",
            thumbnailSrc: "/preparacion/miniatura-meditacion-guiada-2027-en.jpg",
            title: "Integration Meditation",
            usageGuide:
              "Practice this after completing the Workbook, or on any afternoon when mental noise feels loud (and revisit it the night before your reading). It is your anchor to quiet the mind and open inner listening.",
            ctaLabel: "Watch Meditation on YouTube",
            targetUrl: "https://youtu.be/zeu8YJvVYHo",
          },
        ],
      },
      {
        id: "moment-3-vision-2027",
        momentNumber: "03",
        label: "Moment III",
        title: "Attuning to 2027",
        timing: "Third step · Before writing your questions",
        contextSubtitle:
          "With your closure honored and your mind quieter, you can now look ahead and sense which real questions want to come with you into your reading.",
        layout: "two-col",
        resources: [
          {
            id: "transits-guide-2027-en",
            kind: "video",
            formatBadge: "YOUTUBE · EN AUDIO",
            durationOrPages: "2027 energetic map",
            thumbnailSrc:
              "/preparacion/miniatura-guia-de-transitos-astrologicos-2027-en.jpg",
            title: "2027 Astrological Transits Guide",
            usageGuide:
              "Offers a clear overview of the energetic and astrological climate of the year ahead so you can orient where you stand before we meet.",
            ctaLabel: "Watch 2027 Transits Guide",
            targetUrl: "https://youtu.be/7N9pWx7U2dA",
          },
          {
            id: "guides-message-2027-en",
            kind: "video",
            formatBadge: "YOUTUBE + PDF",
            durationOrPages: "2027 channeling · Video & EN Transcript",
            thumbnailSrc:
              "/preparacion/miniatura-mensaje-de-los-guias-2027-en.jpg",
            title: "Channeled Message from the Guides for 2027",
            usageGuide:
              "Watch or read the full English transcript as your final step before writing your questions for the session. Notice which phrase, image, or sensation resonates most strongly—it is often a direct clue to what your soul wants to explore.",
            ctaLabel: "Watch on YouTube",
            targetUrl: "https://youtu.be/TEyRMSPoz3E",
            secondaryPdf: {
              label: "Read Transcript (PDF)",
              url: "/lead-magnets/Channeled-Message-Guides-2027-EN-Akashic.pdf",
              downloadFileName: "Channeled-Message-Guides-2027-EN-Akashic.pdf",
            },
          },
        ],
      },
    ],
    closingQuote:
      "“Once you complete these three moments, open your notebook and write down the 2 or 3 questions that arose most clearly. That is exactly what we will bring into our live session.”",
  },
  supportFooter: {
    kicker: "SCHEDULING & RESCHEDULING",
    supportTitle:
      "Need to reschedule, let us know about a delay, or coordinate a detail?",
    supportDescription:
      "We know unexpected things can happen. If you need to adjust your time or cancel your session, please message us on WhatsApp in advance (ideally 24 hours ahead) so we can accompany you and rearrange your spot calmly.",
    whatsappButtonLabel: "Message Support on WhatsApp",
    whatsappUrl: buildWhatsAppUrl(
      "Hello, I have a question about the schedule for my 1-on-1 Akashic reading"
    ),
  },
};
