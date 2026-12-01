/**
 * Single source of truth for the /event-analytics/ FAQ answers.
 *
 * The visible FAQ accordion and the FAQPage JSON-LD must always match, so both
 * are rendered from this list. Every answer here is limited to behaviour that
 * is documented in the analytics dashboards themselves.
 */
export const eventAnalyticsFaqs: ReadonlyArray<readonly [string, string]> = [
  [
    "What can the main event dashboard track?",
    "Verified views cover registration totals and trends, ticket revenue totals, attendance counts and rates, ticket breakdowns, recent activity, repeat attendance, and selected registration-field distributions.",
  ],
  [
    "Can we analyze registration fields?",
    "Yes. Supported categorical fields can become configurable charts with visibility, order, chart type, answered count, and optional ticket filtering.",
  ],
  [
    "What does app analytics include?",
    "It includes visitor and session summaries, audience breakdowns, screens and feature use, guest funnel, retention, live activity, and a filtered app-session list.",
  ],
  [
    "Is every metric real time?",
    "Not every view. Event dashboards refresh on a short cache that varies by view, while the app Live tab updates every 15 seconds.",
  ],
  [
    "Can we export reports?",
    "Yes. The App Analytics session list exports to CSV. A custom report builder or export for every dashboard is not available today.",
  ],
  [
    "Does EventHex calculate sponsor ROI?",
    "There is no built-in sponsor ROI report today. Sponsor ROI depends on the attribution model you agree with each sponsor, which we can scope with you in a demo.",
  ],
];
