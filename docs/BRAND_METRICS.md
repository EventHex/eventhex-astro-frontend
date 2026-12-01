# EventHex Brand Metrics — Single Source of Truth

This document is the human-readable layer of the EventHex brand-metrics source of truth. The typed runtime layer is `src/data/brandMetrics.ts`; tests are in `test/brand-metrics.test.ts`.

## Canonical truth table

| Key | Canonical value | Allowed phrasing / scope |
| --- | --- | --- |
| `g2Rating` | `4.7/5` | `4.7/5 G2 Rating`; link to `https://www.g2.com/sellers/eventhex-ai` |
| `g2Label` | `G2 Rating` | Label paired with `g2Rating` |
| `g2Url` | `https://www.g2.com/sellers/eventhex-ai` | Canonical G2 seller profile link |
| `eventsPowered` | `500+` | `500+ Events Powered` or `Events Run on EventHex` |
| `countriesServed` | `35+` | `35+ Countries` where EventHex-powered events ran |
| `attendeesCheckedIn` | `1M+` | `1M+ Attendees Checked In` |
| `aiPhotosDelivered` | `2M+` | `2M+ Photos Delivered by AI` |
| `productModules` | `30+` | `30+ Event Modules` |
| `checkInScanSpeed` | `< 2s` | `Under 2 seconds` QR check-in scan and thermal-print trigger |
| `badgePrintSla` | `< 5s` | `Under 5 seconds` arrival-to-badge |
| `platformFee` | `0%` | `0% platform fee with your own payment gateway` |
| `instaRecapLanguages` | `60+` | `60+ Languages` via Soniox Speech-to-Text |
| `uiLanguages` | `3+` | `3+ UI Languages (incl. Arabic RTL)`; platform UI localization only |
| `badgeTemplates` | `20+` | `20+ Badge Templates` |
| `supportedPrinters` | `10+` | `10+ Printer Models` (thermal and inkjet) |

## Retired and banned claims

Do not reintroduce `4.8/5`, `400+`, `200+`, `50+ Countries`, `15+ Countries`, `4M+`, `100K+ Registrations`, `25+ languages`, `100+ Templates`, `50+ Templates`, `20+ Printer Models`, `50K+`, `2,000+`, `500+ Artists`, `400+ Websites`, `200+ Gamified`, `1K+ Recapped`, `50+ Reports`, `40+ Website Templates`, `78%`, `85%`, `98% WhatsApp`, `99%+ deliverability`, `99.9%`, `3x`, `3.2x`, `< 3s`, `< 10s`, `< 30s`, or `< 2min` as EventHex proof points.

Demo screenshot `alt` text and template example timetables are illustrative fixtures and are excluded from this policy.

## Qualitative-card standard

When a component needs a proof point without a canonical number, use a precise capability statement such as `Real-Time Reporting`, `Custom Dashboards`, `Real-Time Participation`, `AI Launch in Minutes`, `Custom Branded Templates`, `Cloud-Backed Reliability`, `High-Visibility WhatsApp Delivery`, `multilingual event content`, or `instant AI answers`. Never invent a replacement percentage, multiplier, volume, rating, or SLA.

## Update workflow

Always update `docs/BRAND_METRICS.md` and `src/data/brandMetrics.ts` together; run `npm test` and `npm run build` before committing. Use imports from `src/data/brandMetrics.ts` in source components instead of inline hardcoded brand metrics.
