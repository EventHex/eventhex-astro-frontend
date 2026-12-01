/**
 * Programmatic feature × event-type triage content.
 *
 * Only the 19 KEEP/ENRICH entries carry deep content here. The remaining 41
 * routes stay on their existing copy and are either noindexed (13) or 301'd to
 * a hub or event-type page (28) — see `getProgrammaticConsolidationRedirect`.
 *
 * Editorial rule: every claim below is limited to capabilities that ship in
 * EventHex today (QR tickets, Scanner app check-in, InstaSnap photo matching,
 * approval workflows, per-ticket forms, invoices, polling, certificates,
 * 0% platform fees with your own payment gateway). No pricing figures, ratings,
 * customer counts, savings percentages or certifications are stated.
 */

export interface ProgrammaticTriageContent {
  noindex?: boolean;
  heroCopy?: string;
  metaTitle?: string;
  metaDescription?: string;
  relatedBlurb?: string;
  operationalIntro?: string;
  workflowSections?: { heading: string; body: string }[];
  differentiatorNote?: string;
  useCases?: { title: string; desc: string }[];
  faqs?: { q: string; a: string }[];
  contextualLinks?: { label: string; href: string }[];
}

export const programmaticTriageContent: Record<string, ProgrammaticTriageContent> = {
  /* ── Event Ticketing ─────────────────────────────────────────────────── */

  "event-ticketing/conferences": {
    metaTitle: "Event Ticketing for Conferences — Multi-Day Passes | EventHex",
    metaDescription:
      "Sell day passes, full-conference passes and workshop add-ons with capacity, sale windows, QR tickets and revenue reports.",
    relatedBlurb: "Multi-day pass tiers, add-on sessions and speaker allocations that reconcile without a spreadsheet.",
    operationalIntro:
      "A conference ticket is rarely one decision. The buyer picks a number of days, decides whether a workshop is worth the add-on, and may come back a week later to upgrade to a VIP pass. Behind that, the programme is still moving: a keynote shifts rooms, a speaker needs four complimentary passes, and finance wants revenue split by tier before the deposit is due. Ticketing for conferences has to hold all of that in one place, because the alternative is a ticket list in one tool, a speaker list in another, and a reconciliation meeting in the week you can least afford one.",
    workflowSections: [
      {
        heading: "Build pass tiers before the programme is final",
        body: "Create day passes, a full-conference pass, workshop add-ons and a VIP tier as separate ticket types, each with its own price, capacity and sale window. Visibility rules let you keep a committee pass off the public page while leaving the early-bird tier live. Because the ticket carries its own badge design and access rules, a one-day attendee and a full-pass attendee can look different at the door without a second list. You can change prices and caps as the agenda settles; the ticket page updates with it, so the version you promote is the version you sell.",
      },
      {
        heading: "Absorb group bookings, comps and late changes",
        body: "Companies rarely buy one conference seat at a time. Group bundles let one buyer purchase several passes in a single checkout, while purchase limits stop a single order from clearing a tier that should stay open to individuals. Speaker, sponsor and committee allocations are best handled as private tickets shared by direct link, with approval switched on so the allocation is confirmed rather than assumed. Discount codes can be capped by usage and limited to selected tickets, which keeps a partner code from quietly discounting the whole catalogue.",
      },
      {
        heading: "Reconcile revenue and door access from one record",
        body: "Every paid ticket produces a QR ticket delivered by email or WhatsApp, with the badge attached when you want it. At the venue, the Scanner app validates those codes across several devices, flags a duplicate scan, and keeps counting arrivals in real time. Offline-resilient check-in means a weak venue network creates a pending queue rather than a stopped queue. Afterwards, sales reports break revenue down by ticket type, date and payment method, and the attendance views show how many of each tier actually arrived — the two numbers finance and operations usually argue about.",
      },
    ],
    differentiatorNote:
      "EventHex charges 0% platform fees when you connect your own payment gateway, so the margin on a multi-day pass stays with the conference. QR tickets, WhatsApp or email delivery, badge attachment and Scanner app check-in are part of the same ticket record, which means a change to a tier does not have to be re-keyed at the door.",
    useCases: [
      { title: "Multi-Day Pass Management", desc: "Create day, full-conference and workshop-only ticket types with separate prices, capacity and sale windows" },
      { title: "Early-Bird & Group Pricing", desc: "Schedule price changes and cap discount codes by usage, ticket and buyer" },
      { title: "Speaker & Sponsor Allocations", desc: "Issue private, link-only passes with approval so comps are confirmed, not assumed" },
      { title: "QR Tickets and Badge Records", desc: "Deliver a scannable ticket by email or WhatsApp and attach the badge to the same record" },
      { title: "Revenue and Attendance Reporting", desc: "Break sales down by ticket type, date and payment method, then compare against arrivals" },
    ],
    faqs: [
      {
        q: "How do day passes and full-conference passes coexist on one event page?",
        a: "Each pass is a separate ticket type with its own price, capacity and sale window, so day passes and the full-conference pass sit on the same page without sharing inventory. Access rules and badge designs can differ per tier, which keeps the door team from guessing who is entitled to which day.",
      },
      {
        q: "What happens when an early-bird tier sells out before its closing date?",
        a: "The tier stops selling at its capacity or its end date, whichever comes first, and the next tier can be waiting behind it. If you would rather hold the queue, switch the sold-out tier to approval or waitlist so your team can release places deliberately instead of turning people away at the page.",
      },
      {
        q: "Can we reserve a block of passes for speakers and committee members?",
        a: "Create a private ticket and share it by direct link only, then require approval before the pass is confirmed. The allocation stays out of public search, the pass still produces a QR ticket and badge, and the committee list lives in the same reporting as paid registrations rather than in a separate sheet.",
      },
      {
        q: "How do we stop one buyer from clearing a whole tier?",
        a: "Set a minimum and maximum number of tickets per purchase, cap the total tickets available in the tier, and decide whether the same person may buy more than once. Those three controls cover most conference abuse: bulk buying, accidental double orders and a single company absorbing inventory meant for individuals.",
      },
      {
        q: "Which numbers can the finance team pull after the conference?",
        a: "Sales reports break revenue down by ticket type, date and payment method, and the dashboard shows registration totals, ticket breakdowns and attendance rates. If your finance team reconciles invoices, the invoice records and payment status sit alongside the same order, so the report and the paperwork describe one transaction.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "Event ticketing platform overview", href: "/event-ticketing/" },
      { label: "EventHex vs Eventbrite", href: "/compare/eventhex-vs-eventbrite/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-ticketing/trade-shows": {
    metaTitle: "Event Ticketing for Trade Shows — Exhibitor & Visitor Passes | EventHex",
    metaDescription:
      "Manage exhibitor, buyer, press and public tickets with zone access rules, approval, QR entry and badge printing.",
    relatedBlurb: "Exhibitor, buyer, press and public ticket tracks with zone access enforced at the gate.",
    operationalIntro:
      "A trade show sells to four audiences at once, and each one needs a different badge. Exhibitors arrive before the hall opens and bring staff who are not on the original contract. Buyers expect a fast lane and a badge that proves they are trade, not public. Press need access to the media room but not the loading dock. Public visitors may pay on the day. All of it converges on the same entrance in the same ninety minutes, which is why trade show ticketing is really an access-control problem wearing a ticket page.",
    workflowSections: [
      {
        heading: "Separate ticket tracks for each audience",
        body: "Build exhibitor, trade buyer, press and public visitor tickets as separate types, each with its own price, badge design and access rules. Free public entry and paid hosted-buyer programmes can live on the same event page because the two tracks never share inventory. Exhibitor teams buy through a group bundle or a private link, which keeps booth staff out of the public funnel while still producing scannable badges for every named person.",
      },
      {
        heading: "Approve buyers and exhibitor teams before the doors open",
        body: "Trade-only entry is a promise to your exhibitors, so put approval in front of it. A buyer pre-registration ticket can hold the request until your team confirms the company and the role, with its own approval and rejection messages. Private, link-only tickets do the same job for exhibitor allocations and VIP lists. The result is a badge queue that mixes confirmed trade buyers with public walk-ins without asking the door team to judge who belongs.",
      },
      {
        heading: "Enforce zone access with the same QR code",
        body: "Ticket access rules decide which parts of the show a badge may enter, and named scanning instances let you put a different validation point at each zone, lounge or loading bay. The Scanner app checks eligibility when the code is read, so a public visitor cannot follow a buyer into a trade-only hall. Duplicate scan detection stops one badge from being passed back over the line, and live counts show how many people are inside each zone rather than how many were expected.",
      },
    ],
    differentiatorNote:
      "Trade show entry usually breaks at the seam between the ticket list and the door list. EventHex keeps the ticket type, the access rule, the QR code, the badge and the scan in one record, and the Scanner app holds a pending queue when the hall network drops. Exhibitor allocations can stay private while public tickets stay open, without a second registration system.",
    useCases: [
      { title: "Audience-Specific Ticket Tracks", desc: "Exhibitor, trade buyer, press and public tickets with separate pricing, badges and access rules" },
      { title: "Buyer Pre-Registration with Approval", desc: "Hold trade-only requests for confirmation with dedicated approval and rejection messages" },
      { title: "Exhibitor Team Group Bookings", desc: "Let one exhibitor buy and name several booth staff in a single checkout or private link" },
      { title: "Zone and Lounge Access Rules", desc: "Map ticket types to permitted areas and validate eligibility at each scanning point" },
      { title: "Gate Counts and Re-Entry", desc: "Track arrivals, exits and repeat entries across show days from the same QR record" },
    ],
    faqs: [
      {
        q: "How do we keep public visitors out of trade-only halls?",
        a: "Give each ticket type an access rule for the zones it may enter, then place a scanning instance at every zone boundary. The Scanner app checks eligibility at the point of entry and rejects a badge that does not match, so the restriction is enforced by the code rather than by a steward reading a badge.",
      },
      {
        q: "Can exhibitors register their own booth staff?",
        a: "Exhibitors can be given a group bundle that names several attendees in one purchase, or a private exhibitor link with approval switched on. Each named person receives their own QR ticket and badge, and the allocation appears in the same reporting as every other ticket type.",
      },
      {
        q: "What is the fastest way to handle walk-in visitors?",
        a: "Keep a public ticket type on sale at the door and use the Event Day Portal to register or search for a visitor on the spot. A new registration produces a scannable ticket and badge immediately, so walk-ins join the same queue and the same gate count as pre-registered visitors.",
      },
      {
        q: "How does re-entry work across a multi-day show?",
        a: "The QR ticket stays valid for the days its ticket type allows, and every scan is recorded against the attendee. Re-entry is simply another validated scan, while duplicate detection prevents the same badge being reused by a second person in the same period. You keep a record of who entered, when and through which point.",
      },
      {
        q: "Can a sponsor get a report on traffic through their zone?",
        a: "Attendance counts can be filtered by scanning instance and ticket type, which gives you the arrivals recorded at a sponsor's zone rather than a hall-wide estimate. EventHex does not claim a built-in sponsor ROI model, so the traffic numbers are best presented alongside the sponsor's own lead and sales data.",
      },
    ],
    contextualLinks: [
      { label: "Trade show management use case", href: "/use-cases/trade-shows/" },
      { label: "Event ticketing platform overview", href: "/event-ticketing/" },
      { label: "Exhibitor management tools", href: "/exhibitor-management/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-ticketing/workshops": {
    metaTitle: "Event Ticketing for Workshops — Seat Caps & Waitlists | EventHex",
    metaDescription:
      "Sell workshop seats with per-session caps, waitlists, bundle passes and certificates issued only to attendees.",
    relatedBlurb: "Seat caps, waitlists and multi-session bundles for training programmes that must not oversell.",
    operationalIntro:
      "Workshop ticketing is capacity management with a deadline. A room seats twenty-four, the instructor will not run a second cohort, and half the registrations arrive in the last three days. Someone cancels on the morning, the waitlist has to move, and the certificate at the end must match the people who actually sat in the room. Selling the seat is the easy part; keeping the seat count, the waitlist and the attendance record honest is the job.",
    workflowSections: [
      {
        heading: "Cap every session and let the waitlist take the overflow",
        body: "Each session is a ticket type with its own price, capacity and sale window, so a morning cohort and an afternoon cohort cannot eat into each other's seats. When the cap is reached, the ticket can close or move to a waitlist, and your team decides who is released next. Because the waitlist is attached to the same ticket record, releasing a place sends the confirmation and the QR ticket without a manual email chain.",
      },
      {
        heading: "Sell bundles without overselling a single room",
        body: "A bundle pass covering several sessions is a separate ticket type with its own price, which means the bundle inventory and the single-session inventory have to be planned together. Set the bundle cap to the smallest room in the programme, keep a per-purchase limit so one team does not take the whole cohort, and use private links for corporate blocks that should not appear on the public page. Discount codes can be limited to specific tickets if a partner has negotiated a rate.",
      },
      {
        heading: "Turn attendance into a certificate",
        body: "Check-in is the proof of attendance. Use a named scanning instance per session, scan the badge at the door, and the attendance record is attached to the registrant rather than to a paper list. Certificate Builder then issues a named PDF only to people marked present, delivered by email or WhatsApp, with a resume path if a large send is interrupted. Late arrivals remain visible in the session log, so eligibility is a decision you can defend rather than a guess.",
      },
    ],
    differentiatorNote:
      "Most workshop tools stop at selling the seat. EventHex carries the same ticket through check-in and certificate delivery, so the cap, the waitlist, the scan and the PDF describe one attendee. With 0% platform fees on your own payment gateway, a small training programme is not paying a percentage of every seat to the ticketing layer.",
    useCases: [
      { title: "Per-Session Capacity", desc: "Give every workshop ticket its own seat cap, price and sale window so cohorts cannot borrow seats" },
      { title: "Waitlist Release", desc: "Close a full session to a waitlist and release places deliberately when cancellations arrive" },
      { title: "Bundle Passes", desc: "Sell a multi-session bundle with its own cap and per-purchase limits" },
      { title: "Instructor and Participant Tickets", desc: "Issue separate ticket types and badges for instructors, assistants and participants" },
      { title: "Certificate After Check-In", desc: "Issue named certificates only to attendees recorded present at the session" },
    ],
    faqs: [
      {
        q: "Can each workshop session have a different seat limit?",
        a: "Capacity belongs to the ticket type, so a twenty-four-seat practical and a two-hundred-seat lecture can sit in the same programme without sharing a cap. Each ticket also carries its own price and sale window, which is useful when an early cohort opens before the rest of the programme is announced.",
      },
      {
        q: "How does the waitlist actually release a seat?",
        a: "When a place opens, your team releases it to the next person on the waitlist and the confirmation with the QR ticket goes out automatically. The release is deliberate rather than first-come, which matters when a cancellation arrives minutes before the session and you need to fill the room without reopening public sales.",
      },
      {
        q: "Can we sell a bundle of three sessions at a combined price?",
        a: "Create the bundle as its own ticket type with a combined price and a cap set to the smallest room in the programme. Keep a per-purchase limit so one employer cannot take an entire cohort, and use a private link if the bundle is meant for a single corporate group rather than the public page.",
      },
      {
        q: "Who receives a certificate at the end of a workshop?",
        a: "Only attendees marked present through check-in. Scanning a badge at the session records attendance against the registration, and Certificate Builder issues a named PDF to that list by email or WhatsApp. Someone who registered but never arrived stays out of the send, which keeps the certificate consistent with the attendance log.",
      },
      {
        q: "Can instructors see who has arrived without admin access?",
        a: "The session attendance view can be shared as a read-only surface so an instructor sees arrivals on a phone without touching ticket settings or payments. That keeps the facilitator informed while ticket edits, refunds and certificate sends stay with the organiser account.",
      },
    ],
    contextualLinks: [
      { label: "Workshop management use case", href: "/use-cases/workshops/" },
      { label: "Event ticketing platform overview", href: "/event-ticketing/" },
      { label: "Certificate Builder", href: "/certificate-builder/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-ticketing/fundraising-events": {
    metaTitle: "Event Ticketing for Fundraising Events — Gala Seats & Tables | EventHex",
    metaDescription:
      "Sell gala seats, sponsor tables and patron passes with group bundles, invited-guest approval and 0% platform fees on your gateway.",
    heroCopy:
      "Sell gala seats, sponsor tables and patron passes from one ticket page — with group bundles, approval for invited guests, and 0% platform fees on your own payment gateway.",
    relatedBlurb: "Gala tickets, sponsor tables and invited guests with 0% platform fees on your own gateway.",
    operationalIntro:
      "A fundraising gala has the widest spread of ticket value of any event type. One table is bought by a corporate sponsor, another is assembled by a committee member from eight individual guests, and a third is a patron who expects their name in the programme. The organiser is simultaneously selling seats, recording who has paid, and protecting the margin that the evening exists to raise. Ticketing has to make the giving feel effortless while keeping the allocation, the guest names and the money trail exact.",
    workflowSections: [
      {
        heading: "Price the evening without pricing the mission",
        body: "Set patron, sponsor-table and individual seats as separate ticket types with their own prices, capacities and badge designs. Private, link-only tickets handle the allocations that should not appear on the public page, and approval can hold a table request until the sponsor's commitment is confirmed. Because each type carries its own branding and access rules, a patron badge can open the reception while a standard ticket opens the main room.",
      },
      {
        heading: "Hold the table, then collect the names",
        body: "Group bundles let one buyer reserve several seats in a single checkout, which matches how tables are actually sold. The buyer can complete payment first and supply guest names later, so a sponsor is not blocked by a dinner list that is still being assembled. Optional donation fields can sit alongside the ticket purchase for guests who want to give more, and the ticket confirmation goes out by email or WhatsApp with the badge attached.",
      },
      {
        heading: "Keep the door list and the ledger aligned",
        body: "At the venue, QR tickets are scanned on the Scanner app across several devices, with duplicate detection stopping a screenshot from admitting two people. Offline-resilient check-in keeps a pending queue if the ballroom network fails. Afterwards, sales reports split revenue by ticket type, date and payment method, while attendance views show which tables and tiers actually filled — the numbers a treasurer needs before the next committee meeting.",
      },
    ],
    differentiatorNote:
      "EventHex charges 0% platform fees when you use your own payment gateway, which matters most when the ticket price is also a donation. The same record holds the ticket, the optional donation, the guest names, the QR badge and the attendance scan, so a gala does not need a ticketing tool, a donation tool and a door list that disagree with each other.",
    useCases: [
      { title: "Patron and Sponsor Tables", desc: "Sell tables and patron seats as group bundles or private, approved ticket types" },
      { title: "Guest Names After Purchase", desc: "Let the table buyer confirm payment first and supply guest details later" },
      { title: "Optional Donation at Checkout", desc: "Give guests a voluntary top-up field alongside the ticket purchase" },
      { title: "Named Badges and Access", desc: "Issue tier-specific badges with access rules for receptions and main-room seating" },
      { title: "Revenue and Attendance Split", desc: "Report ticket sales by type and payment method, then compare with actual arrivals" },
    ],
    faqs: [
      {
        q: "How do we sell a table when the guest list is not final?",
        a: "Sell the table as a group bundle and let the buyer complete payment before naming every guest. The seats stay attached to the buyer's order, and names can be added when the sponsor has them. Each named guest then receives an individual QR ticket and badge without another payment step.",
      },
      {
        q: "Can a guest add a donation on top of their ticket?",
        a: "The checkout can carry an optional donation field alongside the ticket price, so a guest who wants to give more does not need a second transaction. Reporting separates ticket revenue from the additional amount, which keeps the finance record clear when the committee reviews the evening's total.",
      },
      {
        q: "How do we keep sponsor allocations off the public page?",
        a: "Issue them as private tickets shared by direct link, with approval enabled if the allocation depends on a signed commitment. Private tickets do not appear in the public ticket list, but they still produce the same QR code, badge and attendance record as a paid seat.",
      },
      {
        q: "What happens if the venue network fails during arrivals?",
        a: "Check-in continues in offline-resilient mode. Scans are held in a pending queue on the device and synchronise when connectivity returns, so the reception line keeps moving. Duplicate detection still applies once the queue syncs, which protects the door list from a reused screenshot.",
      },
      {
        q: "Can we report on which tables actually attended?",
        a: "Attendance is recorded per ticket and per scanning instance, and counts can be filtered by ticket type, so a sponsor table or patron tier can be compared with the seats sold. Sales reports add the revenue side by ticket type and payment method, giving the committee a sold-versus-attended view rather than a single headcount.",
      },
    ],
    contextualLinks: [
      { label: "Fundraising event use case", href: "/use-cases/fundraising-events/" },
      { label: "Event ticketing platform overview", href: "/event-ticketing/" },
      { label: "Award ceremony photo galleries", href: "/ai-photo-gallery/award-ceremonies/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  /* ── Event Registration ──────────────────────────────────────────────── */

  "event-registration/conferences": {
    metaTitle: "Event Registration for Conferences — Per-Pass Forms | EventHex",
    metaDescription:
      "Register delegates with per-ticket forms, group checkout, approvals, file uploads, invoices and QR e-tickets.",
    relatedBlurb: "Author, speaker, student and member passes with their own forms, approvals and confirmations.",
    operationalIntro:
      "Conference registration collects a different fact from every audience. An author needs a paper ID and a submission track, a student needs proof of status, a speaker needs a session and a biography, and a member needs a number that unlocks a rate. Put all of that on one form and half the fields are irrelevant to most people; split it into four systems and the organiser spends the run-up reconciling spreadsheets. The registration flow has to branch by pass type without turning into four separate events.",
    workflowSections: [
      {
        heading: "One form or a full checkout, chosen per pass",
        body: "Single registration suits a free faculty pass or a straightforward member ticket. Multi-ticket checkout suits a delegate buying for colleagues, or a group that needs one invoice. Both modes can run on the same event because each ticket type carries its own questions and capacity rules. The buyer sees the fields that belong to the pass they selected, and the organiser sees one registration record per attendee rather than one per order.",
      },
      {
        heading: "Collect the evidence each pass type needs",
        body: "Per-ticket questions let an author pass ask for a paper ID while a student pass asks for a file upload and a member pass asks for a number. Required fields, optional fields and file uploads are configured on the ticket, so the form stays short for the audience that does not need them. Private, link-only tickets cover faculty and committee invitations, and approval can hold a registration until the evidence is checked.",
      },
      {
        heading: "Approve, confirm and hand over a usable ticket",
        body: "When approval is enabled, the registration waits with a clear status and its own approval or rejection message. On confirmation, the attendee receives an e-ticket with a QR code by email, WhatsApp or both, and the badge can be attached to the same message. If the delegate needs paperwork, invoice details are collected at checkout and the invoice is emailed against the order. The registration dashboard then shows totals, ticket breakdowns and progress without a separate export.",
      },
    ],
    differentiatorNote:
      "EventHex treats registration as the record that the rest of the event runs on: the same pass produces the form, the approval, the invoice, the e-ticket, the badge and the check-in scan. Per-ticket questions and file uploads mean an academic conference can ask authors, students and members for different evidence without maintaining parallel registration pages.",
    useCases: [
      { title: "Per-Ticket Registration Forms", desc: "Ask authors, speakers, students and members for only the fields their pass requires" },
      { title: "Group Checkout for Delegates", desc: "Let one buyer register several colleagues and receive a single order and invoice" },
      { title: "Approval for Curated Passes", desc: "Hold student, press and committee registrations until the evidence is reviewed" },
      { title: "Private, Link-Only Invitations", desc: "Share faculty and committee passes by direct link without listing them publicly" },
      { title: "Live Registration Reporting", desc: "Track totals, ticket breakdowns and registration-field distributions as they move" },
    ],
    faqs: [
      {
        q: "Can different conference passes ask different questions?",
        a: "Questions are configured per ticket type, so an author pass can request a paper ID while a student pass requests a document upload and a member pass asks for a membership number. Shared questions appear once, and each pass only shows the fields that are relevant to the person buying it.",
      },
      {
        q: "How does group registration work for a university department?",
        a: "The buyer selects several tickets in one checkout and enters each attendee's details, then pays once and receives a single order with the invoice attached. Every attendee still gets an individual e-ticket with their own QR code, so the group can arrive separately and be checked in individually.",
      },
      {
        q: "Can we review student or press registrations before confirming them?",
        a: "Turn on approval for that ticket type. The registration waits in a review state, your team approves or rejects it, and the attendee receives the matching message. Approved registrations move on to the normal e-ticket and badge flow, so the review step does not create a second manual process.",
      },
      {
        q: "Do attendees need a ticket, or is a confirmation email enough?",
        a: "Every confirmed registration can carry an e-ticket with a QR code, delivered by email, WhatsApp or both. The badge can be attached to the same message. At the venue the code is scanned in the Scanner app, which is faster and less ambiguous than matching a name on a printed list.",
      },
      {
        q: "What does the registration dashboard show during the launch week?",
        a: "Registration totals and trends, ticket-type breakdowns, recent activity and distributions for selected registration fields. Those views refresh on a short cache rather than instantly, so treat them as a close-to-live operational picture and use the registration list itself when you need the exact current record.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "Event registration platform overview", href: "/event-registration/" },
      { label: "Call for Papers workflow", href: "/call-for-papers/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-registration/corporate-events": {
    metaTitle: "Event Registration for Corporate Events — Private & Approved | EventHex",
    metaDescription:
      "Run internal registration with private invitation links, department fields, manager approval and invoices — no public ticket page.",
    heroCopy:
      "Run internal event registration with private invitation links, custom department fields, manager approval and invoices — without publishing a public ticket page.",
    relatedBlurb: "Invitation-only employee registration with approvals, cost-centre fields and clean invoices.",
    operationalIntro:
      "An internal corporate event has a registration problem that public events do not: the audience is known, the budget is internal, and nobody wants a staff directory copied into a marketing tool. Employees expect a short form, managers expect to approve attendance before it is confirmed, and finance expects the cost to land against the right department. The flow has to feel like an internal process while still producing a real ticket, a real badge and a real attendance record.",
    workflowSections: [
      {
        heading: "Invite the right people without publishing the page",
        body: "Private, link-only tickets let you circulate a registration link to one business unit, leadership group or project team without listing the event publicly. Approval adds a second gate when attendance needs a manager's sign-off. Because the ticket type is private, the internal event does not appear in public search or on the public ticket list, yet the attendee still receives a normal e-ticket and badge.",
      },
      {
        heading: "Capture department, cost centre and billing details once",
        body: "Custom questions on the registration form collect department, cost centre, job grade or dietary needs as structured fields rather than free text. When the event is charged back, checkout can collect billing details and the invoice is emailed against the order. Those same fields become filters in reporting, so a finance review can start from a department chart instead of a spreadsheet rebuild.",
      },
      {
        heading: "Approve, confirm and report without a second system",
        body: "A registration waiting for approval has a clear status, and the manager receives the approval request while the employee receives the outcome. On confirmation, the e-ticket with QR code goes out by email or WhatsApp. At the venue, the Scanner app checks people in and the attendance views compare registrations with arrivals, which is the number HR usually asks for the day after the town hall.",
      },
    ],
    differentiatorNote:
      "EventHex does not ask employees to create a consumer account to attend an internal event. A private link, a short per-ticket form, an approval step and an invoice cover the corporate workflow, and the resulting ticket works with the same Scanner app and badge tools as any external event. Department fields stay available as reporting filters rather than being trapped in a form export.",
    useCases: [
      { title: "Private Invitation Links", desc: "Share registration by direct link with one team or business unit, outside the public page" },
      { title: "Manager Approval Step", desc: "Hold confirmation until the responsible manager approves attendance" },
      { title: "Department and Cost-Centre Fields", desc: "Capture structured reporting fields on the registration form" },
      { title: "Invoice and Billing Details", desc: "Collect buyer billing information and email an invoice against the order" },
      { title: "Registration-to-Attendance Reporting", desc: "Compare sign-ups with actual check-ins by team and ticket type" },
    ],
    faqs: [
      {
        q: "How do we restrict an internal event to one team?",
        a: "Issue a private, link-only ticket and circulate the link through the team's own channel. The ticket does not appear on the public event page, and approval can be added if the list needs a manager's confirmation before anyone is confirmed. Each approved employee still receives a personal e-ticket and badge.",
      },
      {
        q: "Can a manager approve attendance before the booking is confirmed?",
        a: "Approval is a ticket-level setting: the employee submits the registration, the manager receives the request, and the confirmation is held until a decision is recorded. Rejections have their own message, so the employee is not left guessing whether the request is still pending.",
      },
      {
        q: "How do we get department and cost-centre data into reporting?",
        a: "Add them as custom registration questions rather than free-text notes. Supported categorical fields can then be charted and filtered in the event dashboard, which means attendance and registration breakdowns can be read by department without exporting the registrant list and rebuilding the pivot yourself.",
      },
      {
        q: "Can HR receive an invoice for a block of employee registrations?",
        a: "Checkout can collect billing details and the invoice is generated against the order and emailed to the buyer. For a block booking, one buyer can register several employees in a single checkout, which keeps the invoice, the attendees and the payment record on one order instead of several receipts.",
      },
      {
        q: "What is the simplest way to run a free internal town hall?",
        a: "Use a private ticket with no payment step, a short form for department and accessibility needs, and an e-ticket with a QR code. On the day, scan at the door or use the Event Day Portal to mark attendance manually, then compare registrations with arrivals in the attendance view.",
      },
    ],
    contextualLinks: [
      { label: "Corporate event use case", href: "/use-cases/corporate-events/" },
      { label: "Event registration platform overview", href: "/event-registration/" },
      { label: "Event invoicing and tax", href: "/invoicing-gst/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-registration/workshops": {
    metaTitle: "Event Registration for Workshops — Cohorts & Certificates | EventHex",
    metaDescription:
      "Register workshop cohorts with per-session capacity, approval for gated places, private team links and certificates tied to check-in.",
    heroCopy:
      "Register workshop cohorts with per-session capacity, approval for gated places, private team links and certificates tied to real attendance.",
    relatedBlurb: "Cohort registration with per-session passes, approvals and certificates tied to attendance.",
    operationalIntro:
      "A workshop programme is a set of small rooms with hard limits, not one big event with a single headcount. Participants choose a track, some need approval because the session has prerequisites, and the organiser has to know who attended which room before certificates go out. Registration is where that structure is decided: if every participant buys a generic ticket, the capacity and the certificate record are already lost before the first session starts.",
    workflowSections: [
      {
        heading: "Model the programme as ticket types, not one pass",
        body: "Give each workshop or track its own ticket type with a price, capacity and sale window, so a full morning cohort cannot borrow seats from an afternoon one. Participants choose the session they want at registration, and the confirmation states exactly which room they are booked into. A bundle ticket can cover several sessions, with its own cap set to the smallest room in the programme.",
      },
      {
        heading: "Use approval where the room needs a gate",
        body: "Some workshops require a prerequisite, an employer nomination or a place on a waiting list. Approval holds those registrations until a human confirms the fit, with its own confirmation and rejection messages. Private links keep a cohort invitation out of the public list, and per-purchase limits stop one organisation taking a disproportionate share of a small room.",
      },
      {
        heading: "Connect registration to attendance and certificates",
        body: "Each session gets a named scanning instance, so the badge scan records attendance against the right room rather than the event as a whole. Certificate Builder sends a named PDF only to participants marked present, by email or WhatsApp, with a resume path if a large send stops halfway. The registration record, the session log and the certificate therefore describe the same person and the same session.",
      },
    ],
    differentiatorNote:
      "Workshop registration often ends at a confirmation email, leaving attendance and certificates to a spreadsheet. EventHex carries the registration into per-session check-in and certificate delivery, so a small training provider can prove who was in the room and issue the PDF from the same record. Payments run on your own gateway with 0% platform fees.",
    useCases: [
      { title: "Per-Session Registration", desc: "Sell each workshop or track as its own ticket with a room-specific capacity" },
      { title: "Approval for Gated Cohorts", desc: "Review nominations and prerequisite requests before confirming a place" },
      { title: "Private Cohort Links", desc: "Invite a specific team or intake without publishing the ticket publicly" },
      { title: "Custom Intake Questions", desc: "Collect experience level, accessibility needs or employer details per workshop" },
      { title: "Session Check-In and Certificates", desc: "Record attendance per room and issue certificates only to attendees" },
    ],
    faqs: [
      {
        q: "How do participants choose the right workshop session?",
        a: "Each session is presented as its own ticket type, so the choice happens at registration rather than in an email afterwards. The confirmation names the session, and the badge carries the ticket that the room scanner validates. If a participant needs to move, the organiser can adjust the registration instead of rebuilding the attendance list.",
      },
      {
        q: "Can we require approval before accepting someone into a workshop?",
        a: "Set approval on that ticket type and review each registration before it is confirmed. This suits cohorts with prerequisites, employer nominations or a limited number of funded places. Approval and rejection each have their own message, so applicants get a clear outcome rather than a pending status that never resolves.",
      },
      {
        q: "Is there a way to register a whole team for a private workshop?",
        a: "Share a private, link-only ticket with the team and let one buyer register several participants in a single checkout. The seats come out of that ticket's capacity, each participant receives their own e-ticket, and the organiser keeps one order and one invoice for the group.",
      },
      {
        q: "How does the organiser know who actually attended a session?",
        a: "Create a scanning instance for each room and scan badges at the door. Attendance is recorded against the participant and the session, not just the event, so a partial-day attendee is visible in the session log. The Event Day Portal can also mark attendance manually if a device is unavailable.",
      },
      {
        q: "When are certificates sent to workshop participants?",
        a: "After check-in has recorded attendance for the session. Certificate Builder generates a named PDF for each eligible participant and sends it by email or WhatsApp, and a large send can resume without resending to people already served. Participants who did not attend stay out of the certificate list.",
      },
    ],
    contextualLinks: [
      { label: "Workshop management use case", href: "/use-cases/workshops/" },
      { label: "Event registration platform overview", href: "/event-registration/" },
      { label: "Certificate Builder", href: "/certificate-builder/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  /* ── Event Check-In ──────────────────────────────────────────────────── */

  "event-check-in/conferences": {
    metaTitle: "Event Check-In for Conferences — Multi-Lane QR Scanning | EventHex",
    metaDescription:
      "Check in conference attendees across several lanes, validate each session room and keep scanning when the venue network drops.",
    heroCopy:
      "Check in thousands of conference attendees with the Scanner app, validate each session room separately, and keep a pending queue when the venue network drops.",
    relatedBlurb: "Multi-door QR check-in, session scans and an offline queue that keeps the queue moving.",
    operationalIntro:
      "Conference arrivals arrive in waves, and the wave is not evenly spread. The first keynote creates a ninety-minute spike at the main entrance, the coffee break moves a thousand people between rooms, and a workshop room needs its own validation without blocking the corridor. Add a venue network that drops under load and the check-in desk becomes the story of the event. The operational goal is simple to state and hard to hold: validate every badge quickly, in the right place, without depending on perfect connectivity.",
    workflowSections: [
      {
        heading: "Design the lanes before the first arrival",
        body: "Set up a named scanning instance for each entrance, desk or lane, and decide which ticket types are eligible at each one. A speaker fast lane can accept only speaker and VIP passes, while the main desk accepts every conference ticket. Because a scan is validated against the ticket's access rules, the volunteer at the door does not need to interpret a badge design or a printed list.",
      },
      {
        heading: "Scan sessions, meals and the main hall on one record",
        body: "Named instances are not limited to the front door. Create one for each session room, meal service or evening reception, then scan the same badge at each point. Attendance becomes a per-instance record, so you can see who attended the keynote, who came back after lunch and who never arrived, without issuing a second ticket or a wristband.",
      },
      {
        heading: "Keep checking in when the network drops",
        body: "The Scanner app holds scans in a pending queue during an outage and synchronises when connectivity returns. Duplicate detection still applies, so a badge cannot be quietly counted twice while the queue catches up. Live attendance counts show what each instance has processed, and the Event Day Portal gives the operations desk a search-and-mark fallback if a device needs to be taken out of service.",
      },
    ],
    differentiatorNote:
      "Check-in is where a ticketing system meets the venue. EventHex uses the same QR ticket across every entrance, session and meal, with eligibility checked at scan time and a pending queue for weak networks. There is no separate attendance app to reconcile afterwards, and the live counts come from the scans your team is already doing.",
    useCases: [
      { title: "Multi-Device Scanning", desc: "Run several entrance lanes from the Scanner app with live counts on each device" },
      { title: "Named Session Instances", desc: "Validate attendance separately for each keynote, breakout, meal or reception" },
      { title: "Eligibility at Scan Time", desc: "Accept only the ticket types a lane or room is configured to admit" },
      { title: "Offline-Resilient Queue", desc: "Keep scanning through a network drop and synchronise when the connection returns" },
      { title: "Duplicate Scan Detection", desc: "Flag a badge that has already been used so a screenshot cannot admit two people" },
    ],
    faqs: [
      {
        q: "How many devices can scan at the same conference?",
        a: "Several devices can work the same event at once, each assigned to a named scanning instance such as a door, desk or session room. The Scanner app runs on iOS and Android, so a mix of phones and tablets can cover the entrance while a second team handles the session rooms.",
      },
      {
        q: "Can we check attendees into individual sessions, not just the venue?",
        a: "Create a scanning instance for each room and scan the badge on entry. The record is attached to the attendee and the instance, which gives you per-session attendance without a separate sign-in sheet. That is how a main-hall check-in becomes a room-level attendance history.",
      },
      {
        q: "What happens if the venue Wi-Fi fails during the morning rush?",
        a: "Check-in continues in offline-resilient mode. Scans are queued on the device and synchronised when connectivity returns, and duplicate detection is applied as the queue is processed. The desk keeps moving, and the attendance record catches up rather than losing the arrivals made during the outage.",
      },
      {
        q: "Can a volunteer admit the wrong ticket type by mistake?",
        a: "Each scanning instance can be limited to the ticket types it is allowed to admit. When a badge is scanned, eligibility is checked against those rules, so a one-day pass does not validate at a full-conference lane. The volunteer sees the result rather than having to compare badge colours.",
      },
      {
        q: "Is there a fallback if a scanner device stops working?",
        a: "The Event Day Portal lets the operations desk search for an attendee and mark attendance manually. That keeps a single failed device from becoming a stopped lane, and the manual record sits alongside the scanned records in the same attendance view.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "Event check-in platform overview", href: "/event-check-in/" },
      { label: "Badge design and printing", href: "/badge-builder/" },
      { label: "Event analytics dashboard", href: "/event-analytics/" },
    ],
  },

  "event-check-in/trade-shows": {
    metaTitle: "Event Check-In for Trade Shows — Gate Lanes & Zones | EventHex",
    metaDescription:
      "Run audience-specific gate lanes, validate trade halls and lounges, and track multi-day re-entry from one QR badge.",
    heroCopy:
      "Manage trade show entry with audience-specific gate lanes, zone validation and multi-day re-entry from one QR badge.",
    relatedBlurb: "Gate lanes, zone validation and re-entry tracking for shows with several audiences.",
    operationalIntro:
      "A trade show gate has to make a judgement in under a second: is this person trade, press, exhibitor or public, and which parts of the hall may they enter? The answer cannot depend on a steward reading a lanyard across a crowded entrance. It also has to survive multi-day re-entry, a visitor who leaves for lunch and comes back, and an exhibitor whose badge was printed before the final hall plan was signed off. Access control is the product at the gate.",
    workflowSections: [
      {
        heading: "Separate the audiences at the gate",
        body: "Give exhibitor, trade buyer, press and public tickets their own access rules and badge designs, then assign each entrance lane the ticket types it may admit. A public visitor lane validates public and VIP tickets; a trade-only lane rejects anything that is not trade. The scan result is immediate, so the queue does not stall while someone checks a list.",
      },
      {
        heading: "Validate zone access inside the hall",
        body: "The gate is only the first boundary. Create named instances for trade-only halls, buyer lounges, the media room and the loading dock, and attach the eligible ticket types to each. Scanning at a zone entrance validates the badge against that zone, which keeps a public ticket out of a buyer lounge without a second wristband or a manual check.",
      },
      {
        heading: "Track re-entry and keep the gate count honest",
        body: "Every scan is recorded against the badge, so a visitor who leaves and returns produces another validated entry rather than a duplicate admission. Duplicate detection catches a badge reused by a different person in the same period, while live counts show arrivals per lane and per zone. Across show days, the same QR ticket remains the visitor's identity, which removes the need to reissue passes each morning.",
      },
    ],
    differentiatorNote:
      "Trade show access is a chain: ticket type, access rule, badge, gate scan and zone scan. EventHex keeps that chain in one record and validates eligibility at each point, with a pending queue for halls where the network is unreliable. Organisers get gate and zone counts from the scans the door team already performs, rather than a separate clicker count.",
    useCases: [
      { title: "Audience-Specific Gate Lanes", desc: "Limit each entrance lane to the ticket types it is allowed to admit" },
      { title: "Zone Validation Inside the Hall", desc: "Scan at trade halls, lounges and media rooms to enforce access rules" },
      { title: "Multi-Day Re-Entry", desc: "Keep one QR identity valid across show days and record each entry" },
      { title: "Duplicate Badge Detection", desc: "Flag a badge already used in the same period so screenshots cannot be shared" },
      { title: "Live Gate and Zone Counts", desc: "See arrivals per lane and per zone while the show is running" },
    ],
    faqs: [
      {
        q: "How do we stop a public ticket entering a trade-only hall?",
        a: "Attach an access rule to the public ticket that excludes the trade hall, then place a scanning instance at the hall entrance configured for trade, press and exhibitor tickets. The Scanner app validates the badge against that instance and rejects a public ticket before the visitor is inside the zone.",
      },
      {
        q: "Can exhibitor staff badges work across all show days?",
        a: "The QR ticket remains valid for the days its ticket type allows, so an exhibitor badge does not need to be reprinted each morning. Each entry is recorded as a scan, which gives you a multi-day attendance trail while duplicate detection still guards against the same badge being used by two people at once.",
      },
      {
        q: "What happens to a visitor who leaves and comes back after lunch?",
        a: "Re-entry is another validated scan on the same badge. The record shows the entry, and the gate count reflects the current arrivals rather than a single admission at the start of the day. There is no wristband to reissue and no manual list to initial.",
      },
      {
        q: "Can we register walk-ins at the door without a separate system?",
        a: "Use the Event Day Portal to create or find the visitor at the desk, take payment through the normal checkout if the ticket is paid, and issue the QR ticket and badge in the same flow. The walk-in then enters through the same lanes and appears in the same counts as a pre-registered visitor.",
      },
      {
        q: "How accurate are the zone counts during a busy show?",
        a: "They reflect the scans recorded at each named instance, which makes them an operational count rather than a full occupancy sensor. That is usually the right measure for gate management: you see how many validated entries a zone has processed and can compare lanes, rather than estimating from ticket sales.",
      },
    ],
    contextualLinks: [
      { label: "Trade show management use case", href: "/use-cases/trade-shows/" },
      { label: "Event check-in platform overview", href: "/event-check-in/" },
      { label: "Trade show ticketing", href: "/event-ticketing/trade-shows/" },
      { label: "Exhibitor management tools", href: "/exhibitor-management/" },
    ],
  },

  "event-check-in/workshops": {
    metaTitle: "Event Check-In for Workshops — Per-Room Attendance | EventHex",
    metaDescription:
      "Record per-room workshop attendance with late-arrival timestamps, manual fallback and certificate eligibility tied to scans.",
    heroCopy:
      "Run per-room workshop check-in with late-arrival timestamps, a manual fallback at the desk, and certificate eligibility tied to attendance.",
    relatedBlurb: "Per-room check-in with late-arrival logs and certificate eligibility tied to attendance.",
    useCases: [
      { title: "Per-Room Check-In", desc: "Give each workshop session its own scanning instance and attendance list" },
      { title: "No-Show Visibility", desc: "Compare registered and scanned lists so empty seats can be released deliberately" },
      { title: "Certificate on Check-In", desc: "Issue named certificates only to participants recorded present for the session" },
      { title: "Late-Arrival Timestamps", desc: "Record when a participant arrived, not just that they attended" },
      { title: "Manual Attendance Fallback", desc: "Mark attendance from the Event Day Portal when a scanner device is unavailable" },
    ],
    operationalIntro:
      "A workshop room is small enough that attendance feels obvious, which is exactly why it gets recorded badly. The instructor knows who came, but the certificate process needs a system record; a participant arrives twenty minutes late and still expects credit; a no-show leaves a seat empty while someone on the waitlist has gone home. Per-session check-in turns those informal judgements into a record the organiser can act on and defend.",
    workflowSections: [
      {
        heading: "Put a check-in point at the room, not the building",
        body: "Create a named scanning instance for each workshop session and scan the badge at the door. The record is attached to the session, so a participant who attended the morning practical and skipped the afternoon review is visible as two different attendance states. A single entrance scan for the whole venue cannot tell you that.",
      },
      {
        heading: "Record late arrivals and partial attendance",
        body: "Every scan carries a timestamp, so a late arrival appears in the session log rather than being silently counted as present from the start. The Event Day Portal allows a manual mark if a device is unavailable or a participant arrives through a side door. The organiser can then decide the eligibility rule for a certificate, using the record instead of reconstructing the morning from memory.",
      },
      {
        heading: "Use the attendance record to close the loop",
        body: "After the session, compare the registered list with the scanned list. Empty seats are visible, waitlist releases can be handled deliberately, and Certificate Builder sends a named PDF only to participants marked present. The same record answers the instructor's question about who attended and the administrator's question about who should receive proof.",
      },
    ],
    differentiatorNote:
      "EventHex treats a workshop as a set of rooms with their own attendance, not a single event with one door. Named instances, timestamps and manual fallback in the Event Day Portal give the organiser a per-session record, and that record is what decides certificate eligibility. The Scanner app keeps working through a venue network drop.",
    faqs: [
      {
        q: "Can attendance be recorded separately for each workshop session?",
        a: "Each session gets a named scanning instance, and a badge scan at that room is recorded against both the participant and the session. That gives you a per-room attendance list instead of one event-wide check-in that cannot distinguish a morning practical from an afternoon review.",
      },
      {
        q: "How are late arrivals handled in the attendance record?",
        a: "The scan carries a timestamp, so a participant who arrives after the start is visible as a late entry in the session log. The organiser can then apply the eligibility rule that fits the workshop, whether that means full attendance for a certificate or simply recording the partial session.",
      },
      {
        q: "What if the instructor's phone cannot connect at the door?",
        a: "The Scanner app continues in offline-resilient mode and queues the scans for synchronisation. If a device is unusable altogether, the Event Day Portal lets the desk search for the participant and mark attendance manually, so the session record is complete either way.",
      },
      {
        q: "Can we see who registered but never arrived?",
        a: "Compare the session's registration list with its scan list. Registered participants without a scan stay visible as no-shows, which is useful for releasing waitlist places and for deciding whether a repeated absence should affect future bookings. The attendance record is the source, not a separate register.",
      },
      {
        q: "Does check-in decide who gets a certificate?",
        a: "Certificate Builder sends to participants marked present, so the attendance record is the eligibility list. A participant who registered but did not attend stays out of the send, while a late arrival can still be included if your eligibility rule allows it. The certificate and the session log therefore agree.",
      },
    ],
    contextualLinks: [
      { label: "Workshop management use case", href: "/use-cases/workshops/" },
      { label: "Event check-in platform overview", href: "/event-check-in/" },
      { label: "Workshop ticketing", href: "/event-ticketing/workshops/" },
      { label: "Certificate Builder", href: "/certificate-builder/" },
    ],
  },

  /* ── Event Analytics ─────────────────────────────────────────────────── */

  "event-analytics/conferences": {
    metaTitle: "Event Analytics for Conferences — Registration & Attendance | EventHex",
    metaDescription:
      "Track registration trends, ticket revenue, attendance rates and app sessions, with cached views and limits stated plainly.",
    heroCopy:
      "Track conference registration trends, ticket revenue, attendance rates and app sessions from one dashboard — with the limits of each view stated plainly.",
    relatedBlurb: "Registration, revenue and attendance views that turn a conference into a stakeholder report.",
    operationalIntro:
      "A conference produces more numbers than a committee can absorb: registrations by pass, revenue by tier, attendance by session, app usage by day. The reporting problem is not a lack of data, it is that the data lives in the registration tool, the ticketing tool, the check-in app and the event app. Analytics for conferences has to start from a shared record and show the few views that answer the questions a programme committee, a finance lead and a sponsor actually ask.",
    workflowSections: [
      {
        heading: "Read registration and revenue before the event",
        body: "The event dashboard shows registration totals and trends, ticket revenue, ticket breakdowns, recent activity and repeat attendance. Selected registration fields can be turned into charts with a ticket filter, which is how you see the country mix on full passes without pulling the delegate list. These views run on a short cache rather than a live feed, so use them for direction during launch week and the registration list for exact counts.",
      },
      {
        heading: "Measure attendance by ticket type and session",
        body: "Check-in data gives attendance counts and rates, and named scanning instances let you separate the main hall from the session rooms. Comparing a session's scans with the ticket types eligible for it shows which parts of the programme actually pulled people away from the exhibition. That is a more useful planning input than a single event-wide attendance percentage.",
      },
      {
        heading: "Build the post-event picture without inventing it",
        body: "After the conference, combine registration, revenue and attendance views with app analytics: visitor and session summaries, screens and feature use, guest funnel, retention and live activity. The app-session list exports to CSV for a deeper review. EventHex does not claim a custom report builder or a built-in sponsor ROI model, so present the numbers you have and keep attribution assumptions explicit.",
      },
    ],
    differentiatorNote:
      "EventHex analytics is grounded in the same records that run the event: registrations, ticket sales, check-ins and app sessions. That means a conference report can move from a registration trend to a session attendance view without a manual reconciliation. Where a metric is cached or a report is not built in, the dashboard says so rather than implying a precision it does not have.",
    useCases: [
      { title: "Registration Trends", desc: "Track registration totals, recent activity and repeat attendance across the run-up" },
      { title: "Ticket Revenue Views", desc: "See revenue totals and breakdowns by ticket type alongside the sales record" },
      { title: "Attendance Rates", desc: "Compare checked-in attendees with registrations and eligible ticket types" },
      { title: "Registration-Field Charts", desc: "Chart selected categorical fields, with a ticket filter for a specific pass" },
      { title: "App and Session Analytics", desc: "Review app sessions, screens, feature use, guest funnel and retention" },
    ],
    faqs: [
      {
        q: "What can the conference dashboard show during the run-up?",
        a: "Registration totals and trends, ticket revenue, ticket breakdowns, recent activity, repeat attendance and charts for selected registration fields. Those views are cached for a short period rather than streaming live, so they are best used to spot direction and anomalies while the registration list remains the exact record.",
      },
      {
        q: "Can we compare attendance across different ticket types?",
        a: "Attendance counts and rates can be read alongside ticket breakdowns, and check-in instances can be limited to specific ticket types. That makes it possible to compare a full-conference pass with a day pass, or a workshop add-on with the main programme, without exporting both lists into a spreadsheet.",
      },
      {
        q: "Is there a built-in sponsor ROI report?",
        a: "No. EventHex does not ship a sponsor ROI model, because attribution terms differ by sponsor. The dashboard gives you the attendance, ticket and app numbers behind the conversation, and the sponsor agreement supplies the value per lead or impression. We would rather be explicit about that than present an invented score.",
      },
      {
        q: "How current are the numbers on the dashboard?",
        a: "Most event views refresh on a short cache and the app Live tab updates more frequently, so the dashboard is close to live rather than instantaneous. During a launch push or a busy arrival window, use the registration or attendance list for the exact current figure and treat the chart as the trend.",
      },
      {
        q: "Can we export the data for a committee pack?",
        a: "The app analytics session list exports to CSV, and the dashboard views can be read screen by screen for a stakeholder summary. A custom report builder that assembles every view into one branded export is not available today, so plan the pack around the views the dashboard actually provides.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "Event analytics platform overview", href: "/event-analytics/" },
      { label: "Best event management software", href: "/compare/best-event-management-software-2026/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-analytics/corporate-events": {
    metaTitle: "Event Analytics for Corporate Events — Department Reports | EventHex",
    metaDescription:
      "Report internal registrations and attendance by department and cost centre using structured fields and real check-in data.",
    heroCopy:
      "Report internal event registrations and attendance by department and cost centre, using structured registration fields and real check-in data.",
    relatedBlurb: "Department-level registration, attendance and app reporting for internal events.",
    operationalIntro:
      "An internal event is judged by whether the right people came, not by how many tickets were sold. Leadership wants attendance by department and grade, HR wants to know whether the town hall reached the teams it was meant for, and finance wants the cost attached to the right cost centre. The data exists at registration, but only if department and cost centre were captured as structured fields rather than notes in a free-text box.",
    workflowSections: [
      {
        heading: "Make the reporting fields part of the form",
        body: "Add department, cost centre and job grade as custom registration questions on the internal ticket. Structured categorical fields can become configurable charts with a ticket filter, so the same data supports an attendance review and a cost review without a second survey. Free-text fields cannot be charted reliably, which is why the form design decides the quality of the report.",
      },
      {
        heading: "Compare registration with attendance by team",
        body: "Check-in records attendance against each employee's registration, and counts can be filtered by ticket type or check-in instance. That makes a department-level no-show pattern visible: a team that registered heavily but did not arrive is a different signal from a team that never signed up. The comparison is the useful one, not the raw headcount.",
      },
      {
        heading: "Report upward without rebuilding the workbook",
        body: "Use the registration and attendance views for the leadership summary, the registration-field charts for the department mix, and the app analytics for session and feature use if the event ran in the EventHex app. The app-session list exports to CSV when a deeper cut is needed. Budget-versus-actual modelling is not a built-in report, so keep that calculation with finance and use EventHex for the attendance and registration facts.",
      },
    ],
    differentiatorNote:
      "Corporate reporting usually fails because the fields that matter are optional free text. EventHex lets you make department and cost centre structured registration questions, then chart and filter them against real check-in data. The result is an internal event report built on registrations and scans, not on a post-event survey sent to people who have already moved on.",
    useCases: [
      { title: "Structured Department Fields", desc: "Capture department, cost centre and grade as chartable registration questions" },
      { title: "Attendance vs Registration", desc: "Compare sign-ups with actual check-ins to surface team-level no-show patterns" },
      { title: "Ticket and Instance Filters", desc: "Read the numbers for one employee group, session or venue zone at a time" },
      { title: "App Usage Reporting", desc: "Review app sessions, screens and retention when the event runs in the EventHex app" },
      { title: "CSV Session Export", desc: "Export the app-session list when finance or HR needs a deeper cut" },
    ],
    faqs: [
      {
        q: "How do we report attendance by department?",
        a: "Capture department as a categorical registration question, then chart that field in the event dashboard and read it against attendance. Because check-in is recorded per employee, the attendance view can be filtered to the same group. The report is only as good as the field design, so make department required on the internal ticket.",
      },
      {
        q: "Can we see which teams registered but did not attend?",
        a: "Compare the registration list with the attendance view: employees without a check-in remain visible as no-shows. Filtering by department turns that into a team pattern, which is more actionable than an event-wide attendance rate when the goal is to understand whether a particular group was reached.",
      },
      {
        q: "Does EventHex calculate budget versus actual spend?",
        a: "There is no built-in budget-versus-actual report. EventHex records registration, ticket revenue and payment status, which finance can reconcile against the internal budget. Keeping that calculation in finance avoids presenting a project cost as an actual ledger figure when the two are built from different assumptions.",
      },
      {
        q: "What app metrics are available for an internal event?",
        a: "When the event runs in the EventHex app, analytics covers visitor and session summaries, audience breakdowns, screens and feature use, guest funnel, retention and live activity. The app-session list exports to CSV. These views describe engagement with the app, not sentiment, so pair them with whatever feedback process HR already runs.",
      },
      {
        q: "How current is the attendance view on the day?",
        a: "Scans appear as they are recorded, subject to the short cache used by the dashboard views. For a live room count, use the check-in instance view or the Event Day Portal rather than a cached chart. That distinction matters when a session is about to start and the room still has empty seats.",
      },
    ],
    contextualLinks: [
      { label: "Corporate event use case", href: "/use-cases/corporate-events/" },
      { label: "Event analytics platform overview", href: "/event-analytics/" },
      { label: "Corporate event registration", href: "/event-registration/corporate-events/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "event-analytics/trade-shows": {
    metaTitle: "Event Analytics for Trade Shows — Audience & Gate Counts | EventHex",
    metaDescription:
      "Report exhibitor, buyer and visitor numbers separately, then read gate and zone counts from your check-in instances.",
    heroCopy:
      "Report exhibitor, buyer and visitor numbers separately, then read gate and zone counts from the check-in instances the show already runs.",
    relatedBlurb: "Exhibitor, buyer and visitor numbers read from ticket types, gates and check-in instances.",
    operationalIntro:
      "A trade show is measured in segments. A single attendance figure hides whether the show grew its trade buyers or filled the hall with public visitors, and an exhibitor deciding whether to renew wants the number that matches their audience. The reporting job is to keep exhibitor, buyer, press and visitor counts separate from the first scan to the post-show review, without pretending the platform can attribute a sale that happened months later.",
    workflowSections: [
      {
        heading: "Keep the audiences separate in the data",
        body: "Ticket breakdowns show how many exhibitor, buyer, press and visitor tickets were sold, and registration-field charts can break those groups down further by company, country or sector. Because each audience has its own ticket type, the segmentation exists before the show opens. That is the difference between a visitor count and a buyer count that an exhibitor will recognise.",
      },
      {
        heading: "Read gates and zones as operational data",
        body: "Check-in counts can be filtered by named instance, so the main gate, a trade-only hall and a buyer lounge each have their own arrival figure. Comparing those instances over the show days shows where the flow concentrated and which zones were underused. It is a validated-entry count, not a heat map, so present it as gate and zone traffic rather than dwell time.",
      },
      {
        heading: "Give each exhibitor an honest post-show view",
        body: "Exhibitors care about the audience that reached their booth, and EventHex does not claim a built-in booth heat map or lead-quality score. What you can provide is the segmented attendance for the show, the ticket mix and any zone counts you chose to run, plus the exhibitor's own lead records. Keeping those sources labelled protects the organiser from overstating what the platform measured.",
      },
    ],
    differentiatorNote:
      "Trade show analytics starts with ticket segmentation: exhibitor, buyer, press and visitor are separate types, so every later count can be filtered to the audience that matters. Gate and zone instances add validated traffic. EventHex is deliberately clear that sponsor and booth ROI modelling sits outside the dashboard, which keeps the numbers you present defensible.",
    useCases: [
      { title: "Audience Ticket Breakdown", desc: "Report exhibitor, buyer, press and visitor numbers from separate ticket types" },
      { title: "Gate and Zone Counts", desc: "Filter attendance by named scanning instance to read traffic at each entrance" },
      { title: "Registration-Field Charts", desc: "Break the buyer audience down by company, country or sector" },
      { title: "Multi-Day Attendance", desc: "Compare arrivals across show days without reissuing badges" },
      { title: "App and Session Data", desc: "Review app sessions, screens and retention when the show uses the EventHex app" },
    ],
    faqs: [
      {
        q: "Can we report exhibitor and visitor attendance separately?",
        a: "Each audience has its own ticket type, so ticket breakdowns and attendance counts can be read per group. That lets you report trade buyers and public visitors as distinct numbers instead of one blended gate count, which is usually the first thing an exhibitor asks about when renewal season arrives.",
      },
      {
        q: "Does EventHex produce a floor plan heat map?",
        a: "No. The platform reports validated entries by scanning instance, so you can compare gates, halls and zones that have their own check-in points. It does not model dwell time across a floor plan. Presenting instance counts as traffic is accurate; calling them a heat map would overstate the measurement.",
      },
      {
        q: "Can exhibitors receive their own analytics?",
        a: "Exhibitors can receive the audience and zone figures you choose to share, along with their own lead records from the show. There is no built-in per-booth ROI report, so agree the attribution model with each exhibitor and keep EventHex's attendance data clearly separated from their sales outcome.",
      },
      {
        q: "How do we compare one edition of the show with the next?",
        a: "Keep the same ticket types and scanning instance names across editions, then compare the registration, revenue and attendance views side by side. Consistent naming is what makes the comparison meaningful; renaming a hall or merging two ticket types between years will make a real change look like a data change.",
      },
      {
        q: "What can we learn from multi-day attendance?",
        a: "Because the same QR ticket is scanned on each day, you can see how many visitors returned, which days carried the trade audience and whether a buyer came only for the opening. That is more useful for planning the next edition than a single unique-visitor total, and it comes from the scans already happening at the gate.",
      },
    ],
    contextualLinks: [
      { label: "Trade show management use case", href: "/use-cases/trade-shows/" },
      { label: "Event analytics platform overview", href: "/event-analytics/" },
      { label: "Trade show ticketing", href: "/event-ticketing/trade-shows/" },
      { label: "Best event management software", href: "/compare/best-event-management-software-2026/" },
    ],
  },

  /* ── AI Photo Gallery ────────────────────────────────────────────────── */

  "ai-photo-gallery/award-ceremonies": {
    metaTitle: "AI Photo Gallery for Award Ceremonies — Winner Photos | EventHex",
    metaDescription:
      "Deliver winner photos during the ceremony with selfie matching, award group albums, sponsor branding and personal gallery links.",
    heroCopy:
      "Deliver winner photos while the ceremony is still running — matched by selfie, grouped by award and branded for sponsors.",
    relatedBlurb: "Winner galleries, sponsor framing and same-night delivery from photos uploaded during the ceremony.",
    operationalIntro:
      "An award ceremony has a narrow window between the moment a winner leaves the stage and the moment they post the photo. The photographer is shooting continuously, the winners are moving between the stage, the press wall and dinner, and the organiser wants every category represented without asking a human to sort thousands of frames at midnight. The operational constraint is delivery speed with correct attribution: the right photo has to reach the right winner while the evening still has momentum.",
    workflowSections: [
      {
        heading: "Get photos into the gallery while the ceremony runs",
        body: "Upload batches during the event from a browser or connect a Google Drive folder, rather than waiting for the photographer to finish. Photos land in an event folder and can be marked as highlights as they arrive. InstaSnap runs matching on new uploads, so the gallery builds incrementally instead of appearing all at once after the event has ended.",
      },
      {
        heading: "Match winners without hand-sorting albums",
        body: "Attendees who submitted a selfie at registration are matched against the uploaded photos, and each person receives a personal gallery rather than a shared folder to search. Stage and trophy shots can be grouped by award category or session, so a winner's gallery carries their moment and the celebration around it. The organiser reviews the result instead of building it frame by frame.",
      },
      {
        heading: "Brand, permission and share in one flow",
        body: "Apply image or text watermarks and configure partner placements so sponsor branding travels with every shared photo. Choose whether the gallery is public or attendee-only, and moderate contributor uploads before they appear. Winners receive a link by email or WhatsApp, and the same link can be shared on LinkedIn while the category is still being discussed.",
      },
    ],
    differentiatorNote:
      "InstaSnap is built for the gap between photography and social sharing. Selfie matching creates personal galleries, while event folders, highlights and category grouping give the organiser structure without manual sorting. Watermarks and partner placements put sponsor branding on the image itself, and optional WhatsApp alerts reach winners where they are already looking.",
    useCases: [
      { title: "Live Batch Upload", desc: "Add photos during the ceremony from a browser or connected Google Drive folder" },
      { title: "Selfie-Based Winner Matching", desc: "Match nominees and winners to their photos from a selfie submitted at registration" },
      { title: "Category and Highlight Albums", desc: "Group stage, trophy and candid frames by award or event highlight" },
      { title: "Sponsor Watermarks", desc: "Apply image or text watermarks and partner placements to shared photos" },
      { title: "Attendee-Only Delivery", desc: "Send personal gallery links by email or WhatsApp to the people in the photos" },
    ],
    faqs: [
      {
        q: "How quickly can winners see their photos after the ceremony?",
        a: "Matching runs as photos are uploaded, so a winner can receive a personal gallery link while the event is still running or shortly after it ends. The limit is the photographer's upload cadence, not a nightly batch process. Uploading in batches through the evening is what makes same-night sharing realistic.",
      },
      {
        q: "Do winners need to download an app to find their photos?",
        a: "No. They open the gallery link they receive by email or WhatsApp in a browser. The link takes them to their own matched photos rather than the full event album, which is the difference between a usable gallery and a folder of thousands of images on a phone screen.",
      },
      {
        q: "Can sponsor branding appear on the photos themselves?",
        a: "Image or text watermarks and configurable partner placements can be applied to the gallery output, so a sponsor's mark travels with a photo when a winner shares it. That keeps the branding on the asset rather than relying on a caption the winner may not include.",
      },
      {
        q: "Can we keep the gallery private to nominees and guests?",
        a: "Choose attendee-only access rather than a public gallery, and send personal links to the people in the photos. Contributions from guests can be moderated before they appear. That combination keeps the ceremony's images inside the guest list while still letting winners share their own image externally.",
      },
      {
        q: "What happens to photos taken by multiple photographers?",
        a: "Upload each photographer's batch into the same event folder, or connect their Drive folder if that is how they deliver. Matching runs across the combined gallery, so a winner's personal album can include frames from the stage photographer, the press wall and a guest's phone without the organiser merging albums by hand.",
      },
    ],
    contextualLinks: [
      { label: "Award ceremony use case", href: "/use-cases/award-ceremonies/" },
      { label: "InstaSnap photo gallery overview", href: "/ai-photo-gallery/" },
      { label: "Fundraising gala ticketing", href: "/event-ticketing/fundraising-events/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "ai-photo-gallery/conferences": {
    metaTitle: "AI Photo Gallery for Conferences — Selfie Photo Matching | EventHex",
    metaDescription:
      "Match conference photos to each attendee from their registration selfie, with session albums, highlights and WhatsApp alerts.",
    relatedBlurb: "Selfie matching and session albums that replace the post-conference photo hunt.",
    operationalIntro:
      "A conference photo gallery has an odd job: it has to serve the attendee who wants one picture of themselves on stage and the organiser who wants a browsable record of three days of sessions. Upload everything into one album and the attendee gives up after twenty seconds. Sort it manually by session and speaker and the organiser spends a week on it. Face matching is the only approach that scales to both needs without a human in the middle.",
    workflowSections: [
      {
        heading: "Collect the selfie without slowing registration",
        body: "Ask for a selfie as part of the registration form or at the gallery entry point, and treat it as the key that links a person to their photos. The attendee does not need a separate gallery account, and the organiser does not need a roster of faces to maintain. Matching then works from the registration record that already exists for the ticket.",
      },
      {
        heading: "Organise by session, speaker and highlight",
        body: "Upload in batches throughout the conference and file photos into event folders, with highlights for the frames the marketing team will actually use. Session and speaker grouping gives the gallery a structure that matches the programme, while face matching still creates an individual view for each attendee. The same photo can serve the public album and a personal gallery without being duplicated.",
      },
      {
        heading: "Set access and moderation before the first upload",
        body: "Decide whether the gallery is public or attendee-only, and whether guest contributions are allowed with moderation. Apply image or text watermarks and partner placements so sponsor branding is consistent across every shared frame. Personal gallery links go out by email or WhatsApp, so attendees are notified when their photos appear rather than checking a folder on the off chance.",
      },
    ],
    differentiatorNote:
      "InstaSnap is designed for the messy middle of a conference: photos arriving in batches from several photographers, a programme that changes on the day, and attendees who will not hunt through an album. Selfie matching, event folders, highlights and optional WhatsApp alerts cover that workflow, and watermarks keep sponsor branding on the image when it is shared.",
    useCases: [
      { title: "Selfie-Based Matching", desc: "Link each attendee to their photos using the selfie captured at registration" },
      { title: "Session and Speaker Albums", desc: "File photos by programme structure so the gallery tells the conference story" },
      { title: "Batch Upload", desc: "Add photos through the event from a browser or a connected Google Drive folder" },
      { title: "Public or Attendee-Only Access", desc: "Choose the gallery audience and moderate guest contributions" },
      { title: "Personal Gallery Alerts", desc: "Notify attendees by email or WhatsApp when their matched photos are ready" },
    ],
    faqs: [
      {
        q: "How does the gallery know which attendee is in a photo?",
        a: "It uses the selfie the attendee supplied at registration. InstaSnap matches that face against the uploaded event photos and builds a personal gallery, so the attendee does not have to tag themselves or search the full album. The quality of the selfie matters, which is why the registration prompt should ask for a clear, front-facing image.",
      },
      {
        q: "Can we upload photos during the conference rather than after it?",
        a: "Photos can be added in batches throughout the event, from a browser or a connected Google Drive folder, and matching runs on each new upload. That lets attendees receive their gallery while the conference is still fresh, instead of waiting for the organiser to finish sorting everything after the closing keynote.",
      },
      {
        q: "Will sponsor logos appear on every shared photo?",
        a: "Image or text watermarks and partner placements can be configured for the gallery output, so sponsor branding is applied consistently rather than added by whoever shares the image. The organiser sets that up once, which is more reliable than asking attendees to include a logo in a caption.",
      },
      {
        q: "Can attendees contribute their own photos?",
        a: "Contributions can be enabled with moderation, so guest photos are reviewed before they appear in the gallery. That gives the organiser more coverage of the informal moments without handing over the public gallery. The same access setting decides whether the result is public or limited to attendees.",
      },
      {
        q: "Do attendees need another account to view their gallery?",
        a: "No. They receive a personal link by email or WhatsApp and open it in a browser. The link is tied to their matched gallery, so there is no password to create and no app to install. The organiser keeps control of the gallery access setting and the delivery message.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "InstaSnap photo gallery overview", href: "/ai-photo-gallery/" },
      { label: "Conference registration", href: "/event-registration/conferences/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "ai-photo-gallery/trade-shows": {
    metaTitle: "AI Photo Gallery for Trade Shows — Exhibitor Albums | EventHex",
    metaDescription:
      "Organise show-floor photos by exhibitor, match attendees by selfie and apply sponsor branding before sharing.",
    heroCopy:
      "Give exhibitors and attendees their show-floor photos — organised by exhibitor, matched by selfie and branded for sponsors.",
    relatedBlurb: "Exhibitor albums, sponsor framing and attendee matching for photos taken across the show floor.",
    operationalIntro:
      "Trade show photography is spread across the floor. The official photographer covers the aisles, exhibitors shoot their own booths, and a sponsor wants the moments where their branding was visible. By the time the show closes, those images sit in three different drives and the organiser is asked for a per-exhibitor album. The gallery has to organise by the show's commercial structure, not just by the time a photo was taken.",
    workflowSections: [
      {
        heading: "Organise by exhibitor and show zone",
        body: "Create an event folder for each exhibitor or hall and upload the relevant photos into it, whether they come from the official photographer or the exhibitor's own team. Attendees who appear in those photos are still matched by selfie, so a visitor can find their booth conversation without browsing the whole floor. This gives the organiser two views of the same library: commercial and personal.",
      },
      {
        heading: "Deliver to attendees and exhibitors from one gallery",
        body: "Attendees receive a personal gallery link by email or WhatsApp when their matched photos are ready. Exhibitors can be given access to their own album rather than the entire show library. Because the gallery access setting is explicit, the organiser can keep some albums public for marketing and others limited to the people who were there.",
      },
      {
        heading: "Apply sponsor branding and reuse the assets",
        body: "Watermarks and partner placements keep sponsor and show branding on every shared image. Highlights surface the frames worth using in the post-show recap, and the same assets can be reused in next year's exhibitor pack. A gallery that is organised by booth and zone is far easier to hand back to the sales team than a single chronological dump.",
      },
    ],
    differentiatorNote:
      "InstaSnap gives a trade show two ways to find a photo: by the exhibitor or zone it belongs to, and by the attendee whose selfie it matches. That dual structure is what makes the gallery useful to the marketing team and the visitor at the same time, without duplicating files or running two separate photo workflows.",
    useCases: [
      { title: "Exhibitor Albums", desc: "Create a folder per exhibitor or booth and deliver access to that album" },
      { title: "Zone and Hall Grouping", desc: "Organise floor photography by the show's physical structure" },
      { title: "Attendee Selfie Matching", desc: "Let visitors find their own photos across the whole show floor" },
      { title: "Sponsor Watermarks", desc: "Apply image or text watermarks and partner placements to shared images" },
      { title: "Highlight Selection", desc: "Mark the frames worth reusing in the post-show recap and next year's pack" },
    ],
    faqs: [
      {
        q: "Can each exhibitor receive only their own booth photos?",
        a: "Organise the uploads into a folder per exhibitor and share access to that album rather than the whole show library. The exhibitor gets the images that belong to their booth, while the organiser keeps a single event gallery behind the scenes and can still publish a public selection.",
      },
      {
        q: "How do visitors find photos taken at a booth they stopped at?",
        a: "If the visitor supplied a selfie at registration, matching links them to the photos they appear in across the show floor. They do not need to remember the booth number or browse every album. The exhibitor album and the personal gallery are two views of the same set of images.",
      },
      {
        q: "Can sponsor branding be applied across the whole gallery?",
        a: "Image or text watermarks and partner placements can be configured for the gallery, so the show's sponsor marks appear on output rather than being added image by image. That keeps the branding consistent when exhibitors, attendees and the marketing team all share from the same library.",
      },
      {
        q: "Do exhibitors need an account to access their album?",
        a: "You can share an album link with the exhibitor's nominated contact without asking them to create a separate gallery account. Access is controlled by the link you send, and the organiser decides whether the album is public, attendee-only or limited to that exhibitor.",
      },
      {
        q: "What is the best upload rhythm during a multi-day show?",
        a: "Upload at the end of each show day or in a morning and evening batch, filing each batch into the right exhibitor or zone folder. Matching runs as photos arrive, so attendees can receive their gallery before the show ends, and the marketing team has a usable set of highlights before the closing day.",
      },
    ],
    contextualLinks: [
      { label: "Trade show management use case", href: "/use-cases/trade-shows/" },
      { label: "InstaSnap photo gallery overview", href: "/ai-photo-gallery/" },
      { label: "Exhibitor management tools", href: "/exhibitor-management/" },
      { label: "Sponsor management tools", href: "/sponsor-management/" },
    ],
  },

  /* ── Live Polling & Q&A ──────────────────────────────────────────────── */

  "live-polling-qa/conferences": {
    metaTitle: "Live Polling & Q&A for Conferences — Keynote Polls | EventHex",
    metaDescription:
      "Run keynote polls, word clouds, moderated Q&A and session feedback from the session workflow, with no app download.",
    relatedBlurb: "Keynote polls, moderated Q&A and session feedback that run from the presenter's own laptop.",
    operationalIntro:
      "A conference session has one chance to hear the room. The keynote is running long, the moderator has a queue of questions on paper, and the audience is more willing to type a question than raise a hand. If the interaction depends on a second laptop, a separate slide deck and a microphone runner, it will be dropped when the programme runs late. Polling and Q&A have to be part of the session workflow rather than a production add-on.",
    workflowSections: [
      {
        heading: "Run the poll from the session you are already presenting",
        body: "Create a multiple-choice poll in the session, show the QR code or share link, and let attendees vote from a browser without installing an app. Results can display on the venue screen while responses arrive. A word cloud works the same way for an opening prompt, giving the room a shared artefact in the first two minutes instead of a slow warm-up.",
      },
      {
        heading: "Moderate the queue instead of opening the floor",
        body: "Attendees submit questions from their phones and can upvote the ones they want answered. The moderator reviews each question before it reaches the presenter's spotlight, which keeps the queue on topic and protects the speaker from a surprise. Anonymous submission can be enabled when the topic is sensitive, and the spotlight shows one question at a time on screen.",
      },
      {
        heading: "Capture the feedback before the room empties",
        body: "A feedback prompt with written comments, a reaction value and an optional one-to-five rating can run at the end of the session while people are still seated. Because the responses are attached to the session, the programme team can compare sessions rather than reading a single event-wide average. The facilitator sees participation as it happens and can nudge the room if the response rate is low.",
      },
    ],
    differentiatorNote:
      "EventHex polling lives inside the session workflow, so the poll, the Q&A queue and the feedback prompt belong to the same programme item as the speaker and the room. Attendees join by QR code or link without an app, and the facilitator controls the queue from a phone. That is what keeps interaction alive when the schedule slips.",
    useCases: [
      { title: "Keynote Polls", desc: "Launch multiple-choice polls from the session and show results on the venue screen" },
      { title: "Moderated Q&A", desc: "Collect questions by phone, let attendees upvote and approve what reaches the stage" },
      { title: "Word Clouds", desc: "Open a session with a one-word prompt and build a live word cloud" },
      { title: "Session Feedback", desc: "Collect written feedback, a reaction and an optional 1–5 rating at the end" },
      { title: "Participation Visibility", desc: "See response rates while the session is running, not only afterwards" },
    ],
    faqs: [
      {
        q: "Do attendees need to install an app to vote or ask a question?",
        a: "No. They scan the QR code or open the share link in a browser, then vote or submit a question from the page. That removes the download step that kills participation in a room where people are already switching between email, calendars and the event app.",
      },
      {
        q: "Can the presenter see questions before they appear on screen?",
        a: "The moderator reviews the queue and approves a question before it reaches the presenter's spotlight. Upvotes help the moderator see what the room cares about, but they do not bypass review. For sensitive topics, anonymous submission lets people ask without attaching their name.",
      },
      {
        q: "Can different conference tracks run polls at the same time?",
        a: "Each session has its own polling context, so parallel tracks can run independent polls without mixing results. A facilitator in one room does not see or control another room's queue. That separation is what makes the feature usable across a multi-track programme rather than only in the opening keynote.",
      },
      {
        q: "What does the end-of-session feedback capture?",
        a: "Written comments, a reaction value and an optional one-to-five rating, with organiser review in the session workspace. Because the data is attached to the session, the programme team can compare sessions and speakers instead of relying on a single post-event survey that arrives days later.",
      },
      {
        q: "Does a poll need a venue screen to work?",
        a: "No. The poll and Q&A links work on attendee phones without a stage display, which suits a workshop room or a hybrid audience. A venue screen makes the results more visible, but the interaction and the response data are the same whether or not the room has a projector.",
      },
    ],
    contextualLinks: [
      { label: "Conference management use case", href: "/use-cases/conferences/" },
      { label: "Live polling and Q&A overview", href: "/live-polling-qa/" },
      { label: "Session management tools", href: "/session-management/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "live-polling-qa/corporate-events": {
    useCases: [
      { title: "Anonymous Town Hall Q&A", desc: "Collect questions without names attached and let the moderator approve what reaches the screen" },
      { title: "Live Town Hall Polls", desc: "Ask a multiple-choice question and show totals while the meeting is running" },
      { title: "Pulse Checks", desc: "Run a short registered or anonymous vote to read the room mid-session" },
      { title: "Strategy Alignment Votes", desc: "Compare options with a recorded vote instead of a show of hands" },
      { title: "Session Feedback Roll-Up", desc: "Review comments, reactions and optional ratings per session after the meeting" },
    ],
    metaTitle: "Live Polling & Q&A for Corporate Events — Anonymous Q&A | EventHex",
    metaDescription:
      "Make town halls two-way with anonymous questions, live polls, pulse checks and aggregate session feedback.",
    relatedBlurb: "Anonymous town-hall Q&A and pulse polls that surface sentiment without exposing individuals.",
    operationalIntro:
      "An all-hands meeting has a participation problem that is not about technology. Employees are cautious about asking a question in front of leadership, the same three voices fill the room, and the people who most need to be heard stay quiet. A live poll helps only if the response is genuinely anonymous and the leadership team can see the result without seeing the person behind it. Psychological safety is the design constraint, not a feature label.",
    workflowSections: [
      {
        heading: "Make anonymity the default for the question queue",
        body: "Open the Q&A in anonymous mode so employees submit without their name attached, and let the moderator review the queue before anything is spotlighted. Upvoting shows which questions colleagues share, which is often more useful to leadership than the raw count. The facilitator can still keep the discussion on topic without revealing who asked.",
      },
      {
        heading: "Use pulse polls to read the room in real time",
        body: "A short multiple-choice poll during a town hall gives leadership a directional read while the meeting is still live. Registered voting can be used where a named result is appropriate, while anonymous voting keeps the answer honest for sensitive topics. Results display as totals and percentages, so the presenter can respond to the room rather than waiting for a post-event survey.",
      },
      {
        heading: "Report sentiment without turning it into surveillance",
        body: "Session feedback adds written comments, a reaction value and an optional one-to-five rating, reviewed in the session workspace. Use the aggregate to judge how the meeting landed and keep individual responses out of the leadership summary. A read-only participation view is enough for the facilitator; the HR team needs the aggregate, not a list of who said what.",
      },
    ],
    differentiatorNote:
      "EventHex gives a town hall a structured interaction path that does not require employees to speak up in front of leadership. Anonymous questions, registered or anonymous votes and a moderated queue are controlled by the facilitator, while the organiser keeps aggregate feedback. The tool supports the culture; it does not decide the anonymity policy for you.",
    faqs: [
      {
        q: "Are employee questions really anonymous?",
        a: "Anonymous mode removes the name from the submission, so the moderator and the leadership team see the question without the author. You should still tell employees which mode is active and how long responses are retained. The platform enforces the mode; the internal policy decides when it is appropriate.",
      },
      {
        q: "How do live polls work during a town hall?",
        a: "The presenter opens a multiple-choice poll in the session and shares the QR code or link. Employees vote from a browser, and the result appears as totals and percentages on the presentation screen. No app installation is needed, which matters when the audience is joining from a desk, a factory floor or a phone.",
      },
      {
        q: "Can we run a quick pulse check without interrupting the speaker?",
        a: "A single focused question can run while the session continues, and employees answer from their own device. The facilitator decides when to show the result. Keeping it to one question is usually the difference between a useful signal and a distraction in the middle of a leadership presentation.",
      },
      {
        q: "What sentiment data reaches HR after the meeting?",
        a: "The session's written feedback, reaction value and optional rating are available in the session workspace. They are aggregate inputs for reviewing how the meeting landed. If you need individual follow-up, collect it through a separate named channel rather than compromising the anonymity of the live Q&A.",
      },
      {
        q: "Can different departments have separate polls in one event?",
        a: "Create a separate session for each department or break-out and run its poll inside that session. Results stay attached to the session, so a leadership review can compare teams without mixing the queues. The facilitator of each room controls its own poll and Q&A.",
      },
    ],
    contextualLinks: [
      { label: "Corporate event use case", href: "/use-cases/corporate-events/" },
      { label: "Live polling and Q&A overview", href: "/live-polling-qa/" },
      { label: "Corporate event analytics", href: "/event-analytics/corporate-events/" },
      { label: "Plans and platform fees", href: "/pricing/" },
    ],
  },

  "live-polling-qa/workshops": {
    heroCopy:
      "Keep workshop participants engaged with knowledge-check polls, word clouds and a moderated Q&A that instructors can manage from their phone.",
    metaTitle: "Live Polling & Q&A for Workshops — Knowledge Checks | EventHex",
    metaDescription:
      "Run knowledge-check polls, word clouds and moderated Q&A in a training room, and see participation rates after the session.",
    relatedBlurb: "Knowledge-check polls, word clouds and participation data for small training rooms.",
    useCases: [
      { title: "Knowledge-Check Polls", desc: "Ask a quick multiple-choice question after each module and show the distribution" },
      { title: "Icebreaker Word Clouds", desc: "Start with a one-word prompt that every participant can answer from a phone" },
      { title: "Live Opinion Polls", desc: "Replace the show of hands with a recorded vote that includes quieter participants" },
      { title: "Instructor Q&A Management", desc: "Let the facilitator approve questions from a phone without stopping the session" },
      { title: "Participation Rates", desc: "See response rates per question and follow up with the people who disengaged" },
    ],
    operationalIntro:
      "A workshop facilitator reads the room constantly: who is following, who has gone quiet, whether the last exercise landed. In a room of twelve that is possible by eye; in a room of sixty it is guesswork. Live polling gives the facilitator a lightweight signal without turning the workshop into an exam, and it leaves a participation record that can inform the next cohort rather than disappearing when the room empties.",
    workflowSections: [
      {
        heading: "Check understanding without a formal test",
        body: "Run a quick multiple-choice question after a module and show the distribution before moving on. It is a knowledge check, not a graded quiz: the facilitator uses the result to decide whether to repeat an example, not to score individuals. Anonymous voting keeps the pressure low in a room where people may not want to admit they are lost.",
      },
      {
        heading: "Open with a word cloud and keep the room contributing",
        body: "A one-word prompt in the first few minutes gets every participant to type something, which is a lower bar than asking for a spoken answer. The cloud builds live and gives the facilitator a shared artefact to refer back to. Short polls later in the session can test a decision or compare two approaches without a show of hands.",
      },
      {
        heading: "Use participation data to improve the next cohort",
        body: "Response rates show which questions the room engaged with and which fell flat. That is a facilitation signal, not a performance rating. Pair it with the per-session attendance record and the certificate list so the workshop report covers who came, who participated and who completed the work, without inventing a score that the platform does not calculate.",
      },
    ],
    differentiatorNote:
      "EventHex polling is lightweight enough for a training room: QR or link access, no app, multiple-choice polls, word clouds and a moderated Q&A queue controlled from a phone. Participation data stays attached to the session, so a facilitator can compare cohorts and a programme lead can see engagement without a separate survey tool.",
    faqs: [
      {
        q: "Can a facilitator run a knowledge check in the middle of a workshop?",
        a: "Create a multiple-choice poll in the session, share the QR code or link, and show the result before moving on. It is designed as a quick check rather than a graded assessment: the value is in the immediate distribution, which tells the facilitator whether to reinforce the concept or continue.",
      },
      {
        q: "Do participants need an app to join a workshop poll?",
        a: "No. They scan the QR code or open the share link in a browser. That matters in a training room where asking people to install software costs five minutes and several drop-offs. The same link works on a phone, tablet or laptop, so a mixed-device room is not a problem.",
      },
      {
        q: "Can the facilitator keep the Q&A on topic?",
        a: "The facilitator reviews each submitted question before it is spotlighted and can approve, hold or skip it. Upvoting shows what the room wants to hear without handing the queue to the loudest voice. Anonymous submission is available when the topic is sensitive, and the facilitator still controls what appears.",
      },
      {
        q: "What participation data is available after the workshop?",
        a: "Response rates per question and the votes or comments attached to the session. That shows which prompts landed and which were ignored, which is useful for revising the programme. It is a facilitation signal, not an individual performance score, and it should be presented that way to participants.",
      },
      {
        q: "Can different workshop rooms run their own polls at the same time?",
        a: "Each session has its own polling and Q&A context, so parallel rooms do not share a queue or a result. A facilitator in one room controls that room only. That makes the feature usable across a multi-track training day without a central operator coordinating every question.",
      },
    ],
    contextualLinks: [
      { label: "Workshop management use case", href: "/use-cases/workshops/" },
      { label: "Live polling and Q&A overview", href: "/live-polling-qa/" },
      { label: "Workshop check-in", href: "/event-check-in/workshops/" },
      { label: "Certificate Builder", href: "/certificate-builder/" },
    ],
  },

  /* ── NOINDEX (13) ────────────────────────────────────────────────────── */
  /* Kept live for sales and ads, excluded from the sitemap and from every
     related-card list. These routes must never be consolidated by the 301
     helper — the URL stays resolvable while the search index ignores it. */

  "event-ticketing/award-ceremonies": { noindex: true },
  "event-ticketing/product-launches": { noindex: true },
  "event-registration/award-ceremonies": { noindex: true },
  "event-registration/product-launches": { noindex: true },
  "event-check-in/product-launches": { noindex: true },
  "event-analytics/award-ceremonies": { noindex: true },
  "event-analytics/product-launches": { noindex: true },
  "ai-photo-gallery/academic-conferences": { noindex: true },
  "ai-photo-gallery/hybrid-events": { noindex: true },
  "ai-photo-gallery/product-launches": { noindex: true },
  "live-polling-qa/award-ceremonies": { noindex: true },
  "live-polling-qa/product-launches": { noindex: true },
  "live-polling-qa/trade-shows": { noindex: true },
};
