// Shared vocabulary for enquiries (table public.enquiries). Safe in the
// browser and on the server.

export const ENQUIRY_STATUSES = {
  new: { label: "New", tone: "brand" },
  contacted: { label: "Contacted", tone: "info" },
  quoted: { label: "Quoted", tone: "warning" },
  closed: { label: "Closed", tone: "success" },
  spam: { label: "Spam", tone: "neutral" },
};

export const ENQUIRY_SOURCES = {
  contact: "Message form",
  quote: "Quote list",
};

export const EVENT_TYPES = ["Wedding", "Corporate event", "Conference", "Exhibition", "Birthday / party", "Concert / DJ night", "Religious function", "Other"];

// Normalises an Indian phone number for display / tel: links.
export const formatPhone = (value) => {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  return String(value ?? "");
};

// The text of a WhatsApp message for an enquiry, used as the fallback when the
// database can't be reached and as the "send on WhatsApp instead" option.
export function buildWhatsAppMessage({ name, phone, event_date, event_type, venue, message, items = [] }) {
  const lines = [`Hi, I'd like to enquire about equipment rental.`, ""];
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (event_type) lines.push(`Event: ${event_type}`);
  if (event_date) lines.push(`Date: ${event_date}`);
  if (venue) lines.push(`Venue: ${venue}`);
  if (items.length) {
    lines.push("", "Equipment:");
    for (const it of items) {
      const qty = it.qty ? ` × ${it.qty}` : "";
      const days = it.days ? ` for ${it.days} day${it.days > 1 ? "s" : ""}` : "";
      lines.push(`• ${it.name}${qty}${days}`);
    }
  }
  if (message) lines.push("", message);
  return lines.join("\n");
}
