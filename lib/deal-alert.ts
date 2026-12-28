/** Deal details collected by any of the site forms (see app/api/contact/route.ts). */
export interface DealInquiry {
  name: string;
  email: string;
  phone: string;
  role: string;
  service: string;
  assetType: string;
  dealSize: string;
  location: string;
  revenueRange: string;
  timeline: string;
  source: string;
  message: string;
}

export const DEAL_ALERT_SUBJECT = "Urgent-Deal Review Request";

const DEAL_ROLES = new Set([
  "Broker / Deal Source", // broker form
  "listing-agent",
  "buyer-agent",
  "broker",
  "property-seller",
  "business-seller",
]);

/** True when the inquiry is about a specific deal, not a partnership or general question. */
export function isDealRequest(inquiry: DealInquiry): boolean {
  return DEAL_ROLES.has(inquiry.role) || inquiry.service === "screening";
}

/** Plain-text alert: what the sender told us, and what is still needed to start the review. */
export function buildDealAlert(inquiry: DealInquiry): string {
  const fields: [string, string][] = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Role", inquiry.role],
    ["Service requested", inquiry.service],
    ["Asset type", inquiry.assetType],
    ["Deal size", inquiry.dealSize],
    ["Location", inquiry.location],
    ["Revenue / EBITDA", inquiry.revenueRange],
    ["Timeline", inquiry.timeline],
    ["Heard about us", inquiry.source],
  ];
  const known = fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);

  // The broker form puts the location in the message, so it is not a gap there.
  const isBrokerForm = inquiry.role === "Broker / Deal Source";
  const gaps = [
    !inquiry.phone && "Phone number",
    !inquiry.assetType && "Asset type",
    !inquiry.dealSize && "Deal size",
    !inquiry.location && !isBrokerForm && "Location (unless it is in the message)",
  ].filter((gap): gap is string => Boolean(gap));

  const documents =
    inquiry.role === "property-seller"
      ? [
          "Either 12 months of financials and a rent roll,",
          "or an OM or CIM with a T-12 or P&L, and the rent roll if there are tenants",
        ]
      : ["OM or CIM", "T-12 or P&L", "Rent roll, if there are tenants"];

  return [
    "A deal request just came in through the website.",
    "",
    "WHAT THEY SENT (in their own words, not verified)",
    ...known,
    "",
    "Message:",
    inquiry.message,
    "",
    "STILL MISSING",
    "Documents (the website forms cannot carry attachments):",
    ...documents.map((doc) => `- ${doc}`),
    ...(gaps.length ? ["Details left blank:", ...gaps.map((gap) => `- ${gap}`)] : []),
    "",
    "The one business day review clock starts when the complete package arrives.",
    "If that is after 3 PM Central, or on a weekend or holiday, it starts the next business day in the morning.",
    "Replying to this email writes to the sender.",
  ].join("\n");
}
