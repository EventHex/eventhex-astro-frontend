/** Canonical, evidence-backed EventHex brand metrics. Keep this in sync with docs/BRAND_METRICS.md. */
export const BRAND_METRICS = {
  g2Rating: "4.7/5",
  g2Label: "G2 Rating",
  g2Url: "https://www.g2.com/sellers/eventhex-ai",
  eventsPowered: "500+",
  countriesServed: "35+",
  attendeesCheckedIn: "1M+",
  aiPhotosDelivered: "2M+",
  productModules: "30+",
  checkInScanSpeed: "< 2s",
  badgePrintSla: "< 5s",
  platformFee: "0%",
  instaRecapLanguages: "60+",
  uiLanguages: "3+",
  badgeTemplates: "20+",
  supportedPrinters: "10+",
} as const;

export type BrandMetricKey = keyof typeof BRAND_METRICS;
