import { Phone, Star } from "lucide-react";
import { toTel } from "@/components/ui";
import { phoneText } from "./local/utils";

// The thin bar above the header: every phone number, tap to call, on every
// screen size, plus the Google rating. Content: Site settings → Top bar and
// Google Business Profile.
export default function TopBar({ site }) {
  const bar = site?.topBar ?? {};
  if (!bar.show) return null;
  const phones = (site.contact?.phones ?? []).map((p) => p?.number).filter(Boolean);
  const google = site.google ?? {};
  const ratingText = google.rating ? `${google.rating}${google.reviewCount ? ` (${google.reviewCount} reviews)` : ""} ${google.label ?? ""}`.trim() : "";

  return (
    <div className="bg-brand-700 text-white">
      <div className="container-x flex h-9 items-center justify-center gap-4 text-xs font-medium sm:text-sm md:justify-between">
        {bar.text && <p className="hidden truncate text-brand-50 md:block">{bar.text}</p>}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {phones.map((number, i) => (
            <a key={i} href={toTel(number)} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold hover:text-brand-100">
              <Phone className="size-3.5" aria-hidden="true" />
              {phoneText(number)}
            </a>
          ))}
          {ratingText &&
            (google.profileUrl ? (
              <a
                href={google.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 whitespace-nowrap hover:text-brand-100 lg:inline-flex"
              >
                <Star className="size-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
                {ratingText}
              </a>
            ) : (
              <span className="hidden items-center gap-1 whitespace-nowrap lg:inline-flex">
                <Star className="size-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
                {ratingText}
              </span>
            ))}
          {google.reviewUrl && (
            <a
              href={google.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-white/15 px-2.5 py-0.5 hover:bg-white/25 xl:inline-block"
            >
              Review us
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
