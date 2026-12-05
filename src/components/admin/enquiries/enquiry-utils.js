import { Badge } from "@/components/ui";
import { ENQUIRY_STATUSES, ENQUIRY_SOURCES } from "@/lib/enquiries";

// Small shared pieces for enquiry rows (dashboard + enquiries screen).

export function StatusBadge({ status, className }) {
  const meta = ENQUIRY_STATUSES[status] ?? { label: status ?? "Unknown", tone: "neutral" };
  return (
    <Badge tone={meta.tone} dot className={className}>
      {meta.label}
    </Badge>
  );
}

export function SourceBadge({ source, className }) {
  return (
    <Badge tone={source === "quote" ? "info" : "neutral"} className={className}>
      {ENQUIRY_SOURCES[source] ?? source ?? "Website"}
    </Badge>
  );
}

export const normaliseItems = (items) => (Array.isArray(items) ? items.filter((it) => it && typeof it === "object") : []);

// "Speaker ×2, Projector, +3 more" for a list cell.
export const summariseItems = (items, max = 2) => {
  const list = normaliseItems(items);
  if (!list.length) return "";
  const parts = list.slice(0, max).map((it) => `${it.name ?? "Item"}${it.qty > 1 ? ` ×${it.qty}` : ""}`);
  const rest = list.length - max;
  return rest > 0 ? `${parts.join(", ")} +${rest} more` : parts.join(", ");
};

export const greeting = (enquiry) => {
  const first = String(enquiry.name ?? "").trim().split(/\s+/)[0];
  return `Hi${first ? ` ${first}` : ""}, this is Rental Zone (Bhardwaj Electricals). Thanks for your enquiry${
    enquiry.event_type ? ` about your ${enquiry.event_type.toLowerCase()}` : ""
  }. How can we help?`;
};
