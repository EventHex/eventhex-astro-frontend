/**
 * GCC city pages: direct-answer blocks (GEO) and their synced FAQ entries.
 *
 * Shared by `pages/event-management/[city].astro` (the live route) and the
 * per-city page files so the claims stay identical everywhere.
 *
 * Truth rules: only shipped capabilities. Payment methods depend on the
 * organiser's own gateway account. Arabic/RTL is configurable per surface,
 * never "universal". No local tax/e-invoicing or accreditation claims.
 */

export interface CityDirectAnswer {
  eyebrow: string;
  heading: string;
  answer: string;
  bullets: string[];
  links: { href: string; label: string }[];
}

export interface CityGeoFaq {
  q: string;
  a: string;
}

export const cityDirectAnswers: Record<string, CityDirectAnswer> = {
  dubai: {
    eyebrow: "Direct answer",
    heading: "Which event platform suits Dubai conferences and expos?",
    answer:
      "EventHex suits Dubai conferences, expos and corporate events: Tap Payments connects your UAE merchant account, QR check-in and scan-to-print badges handle the doors, and WhatsApp Event Concierge keeps attendees updated. Stripe and Razorpay are also supported. EventHex charges 0% platform fee on ticket sales; gateway methods, currencies and settlement depend on your own Tap account.",
    bullets: [
      "Tap Payments is the usual GCC gateway path; accepted methods, currencies and settlement follow your Tap account configuration.",
      "QR check-in and scan-to-print badges run on iOS and Android, with offline-resilient capture where venue connectivity drops.",
      "WhatsApp Event Concierge requires an official WhatsApp Business account, a connected sender and approved message templates.",
      "Arabic registration and email content are configurable; confirm the exact surfaces your event needs in Arabic before launch.",
      "EventHex does not claim UAE e-invoicing certification or regulatory approval; confirm tax and invoice requirements with your finance team.",
    ],
    links: [
      { href: "/event-check-in/", label: "Event check-in software" },
      { href: "/whatsapp-event-concierge/", label: "WhatsApp event concierge" },
      { href: "/event-payment-processing/", label: "Event payment processing" },
    ],
  },
  "abu-dhabi": {
    eyebrow: "Direct answer",
    heading: "Which event platform fits Abu Dhabi government summits and conferences?",
    answer:
      "EventHex fits Abu Dhabi summits and conferences: Tap Payments connects your merchant account for AED checkout, QR check-in validates delegates across multiple entrances, and scan-to-print badges keep registration, VIP and press lanes moving. Registration, agenda, badges and WhatsApp updates share one event record. EventHex charges 0% platform fee on ticket sales; methods and settlement follow your gateway account.",
    bullets: [
      "Tap Payments connects your own merchant account; enabled methods, currencies and settlement are set by that account, not by EventHex.",
      "Ticket types and access rules separate delegates, VIPs, press and staff, with QR validation at each entrance.",
      "Scan-to-print badges are produced at the venue through the check-in workflow, including walk-in registrations.",
      "WhatsApp Event Concierge runs on your official business account with approved templates for reminders and changes.",
      "EventHex does not provide diplomatic protocol, hierarchy or government accreditation workflows — those stay with your protocol team.",
    ],
    links: [
      { href: "/event-check-in/", label: "Event check-in software" },
      { href: "/industries/government/", label: "Government event software" },
      { href: "/whatsapp-event-concierge/", label: "WhatsApp event concierge" },
    ],
  },
  riyadh: {
    eyebrow: "Direct answer",
    heading: "Which event platform suits Riyadh conferences and exhibitions?",
    answer:
      "EventHex suits Riyadh conferences and exhibitions: Tap Payments connects your merchant account so attendees can pay with the methods you enable, including mada and STC Pay where your account supports them. QR check-in, scan-to-print badges, a white-label attendee app and WhatsApp Event Concierge share one event record. EventHex charges 0% platform fee on ticket sales.",
    bullets: [
      "mada and STC Pay acceptance depends on your Tap Payments account and which methods you enable for SAR transactions.",
      "QR check-in and scan-to-print badges support multiple gates and concurrent check-in teams at large venues.",
      "WhatsApp Event Concierge uses your official WhatsApp Business account, a connected sender and approved Arabic templates.",
      "Arabic registration and email content are configurable; validate the exact screens, badges and documents you need in Arabic.",
      "EventHex does not claim ZATCA e-invoicing certification or any Saudi regulatory approval; confirm invoicing with your finance team.",
    ],
    links: [
      { href: "/event-check-in/", label: "Event check-in software" },
      { href: "/event-payment-processing/", label: "Event payment processing" },
      { href: "/whatsapp-event-concierge/", label: "WhatsApp event concierge" },
    ],
  },
  doha: {
    eyebrow: "Direct answer",
    heading: "Which event platform fits Doha conferences and multi-track forums?",
    answer:
      "EventHex fits Doha conferences and multi-track forums: registration, ticketing, Tap Payments checkout in the currency your account enables, QR check-in and scan-to-print badges run on one event record. Multi-track agendas, session capacity rules and WhatsApp Event Concierge keep delegates oriented across venues. EventHex charges 0% platform fee on ticket sales; settlement follows your gateway account.",
    bullets: [
      "Tap Payments connects your own merchant account; QAR acceptance, methods and settlement depend on that account configuration.",
      "Multi-track sessions support capacity limits enforced by QR scan at each room entrance.",
      "Scan-to-print badges and walk-in registration keep the on-site desk moving during peak arrival windows.",
      "WhatsApp Event Concierge sends schedule changes and venue directions through approved templates on your business account.",
      "EventHex does not claim Qatari regulatory certification; confirm local tax, invoicing and venue requirements with your advisers.",
    ],
    links: [
      { href: "/session-management/", label: "Conference session management" },
      { href: "/event-check-in/", label: "Event check-in software" },
      { href: "/whatsapp-event-concierge/", label: "WhatsApp event concierge" },
    ],
  },
};

export const cityGeoFaqs: Record<string, CityGeoFaq[]> = {
  dubai: [
    {
      q: "Does EventHex charge a platform fee on Dubai ticket sales?",
      a: "No. EventHex charges 0% platform fee on ticket sales when you connect your own gateway. You pay the gateway's processing fees and any subscription you have agreed. Through Tap Payments, the methods, currencies and settlement you receive depend on your Tap merchant account and the UAE market configuration you enable.",
    },
    {
      q: "Is EventHex fully Arabic and RTL for every Dubai event surface?",
      a: "Not as a blanket claim. Arabic-language registration and email content can be configured, and event pages can be prepared bilingually, but RTL coverage differs by surface. Before launch, validate the organizer dashboard, event website, attendee app, badges, emails and invoices your Dubai event actually uses.",
    },
  ],
  "abu-dhabi": [
    {
      q: "Does EventHex handle Abu Dhabi government protocol or accreditation?",
      a: "No. EventHex does not include a diplomatic-protocol, precedence or government-accreditation workflow. It handles registration, ticket types, access rules, badges, check-in and communication. Protocol, security clearance and accreditation requirements should stay with the responsible government or venue teams and any specialist system they mandate.",
    },
    {
      q: "Does EventHex charge a platform fee for Abu Dhabi events?",
      a: "No. EventHex charges 0% platform fee on ticket sales when you connect your own gateway. You pay the gateway's processing fees and any agreed subscription. For free, invitation-only summits there are no ticket sales to charge against, so the commercial conversation is about scope rather than per-ticket fees.",
    },
  ],
  riyadh: [
    {
      q: "Does EventHex handle ZATCA e-invoicing for Saudi events?",
      a: "EventHex does not claim ZATCA e-invoicing certification. Tax treatment, invoice content and any Saudi e-invoicing integration are finance and compliance decisions. Review your invoicing obligations with your finance team and validate the exact invoice output your organisation requires before the event goes live.",
    },
    {
      q: "Does EventHex charge a platform fee on SAR ticket sales?",
      a: "No. EventHex charges 0% platform fee on ticket sales when you connect your own gateway. Organisers pay the gateway's processing fees plus any agreed subscription. Through Tap Payments, the mada and STC Pay methods available to you depend on your own merchant account and the SAR configuration you enable.",
    },
  ],
  doha: [
    {
      q: "Can EventHex run a multi-track academic programme in Doha?",
      a: "Yes. Sessions, tracks, stages, speakers and capacity rules sit in one programme record, and QR scanning enforces room limits at the door. For academic programmes that start with a Call for Papers, accepted submissions can be pushed into session records so the review outcome and the published agenda do not drift apart.",
    },
    {
      q: "Does EventHex charge a platform fee for Qatar events?",
      a: "No. EventHex charges 0% platform fee on ticket sales when you bring your own gateway. You pay the gateway's processing fees and any agreed subscription. QAR acceptance and settlement depend on your Tap Payments merchant account and the methods enabled for your market.",
    },
  ],
};
