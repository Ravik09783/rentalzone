import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { toTel, toWhatsApp } from "@/components/ui";
import { phoneText } from "./local/utils";

// The call and WhatsApp links under every FAQ answer, so a visitor who just
// read the answer can call straight away.
export default function FaqCall({ contact, className = "px-5 pb-6 sm:px-6" }) {
  const phone = contact?.primaryPhone;
  if (!phone) return null;
  const whatsapp = contact.whatsapp ? toWhatsApp(contact.whatsapp) : "";
  return (
    <p className={`flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={toTel(phone)}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-brand-500"
      >
        <Phone className="size-3.5" aria-hidden="true" />
        Call {phoneText(phone)}
      </a>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-[#1fbe5a]"
        >
          <FaWhatsapp className="size-3.5" aria-hidden="true" />
          WhatsApp
        </a>
      )}
    </p>
  );
}

// The answer text as sent to Google (FAQ structured data), ending with the
// number when the answer doesn't already mention it.
export const answerWithPhone = (answer, phone) => {
  const text = String(answer ?? "").trim();
  const number = phoneText(phone);
  if (!number || text.includes(number)) return text;
  return `${text}${text && !/[.!?]$/.test(text) ? "." : ""} Call ${number}.`.trim();
};
