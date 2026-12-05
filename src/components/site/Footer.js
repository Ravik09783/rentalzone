import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SmartLink, toTel } from "@/components/ui";
import { RichText } from "./RichText";

// Brand icons come from react-icons (lucide has none).
const SOCIALS = [
  ["facebook", "Facebook", FaFacebookF],
  ["instagram", "Instagram", FaInstagram],
  ["twitter", "X / Twitter", FaXTwitter],
  ["linkedin", "LinkedIn", FaLinkedinIn],
];

function Heading({ children }) {
  return <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{children}</h3>;
}

export default function Footer({ site }) {
  const { footer, contact, social } = site;
  const socials = SOCIALS.filter(([key]) => social[key]);

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">

            <img src={site.logo} alt={site.logoAlt} className="h-9 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">{footer.about}</p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(([key, label, SocialIcon]) => (
                  <a
                    key={key}
                    href={social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  >
                    <SocialIcon className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <Heading>{footer.quickLinksTitle}</Heading>
            <ul className="space-y-3 text-sm">
              {footer.quickLinks.map((item, i) => (
                <li key={i}>
                  <SmartLink href={item.href} className="text-ink-300 transition hover:text-white">
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <Heading>{footer.contactTitle}</Heading>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" />
                <span>
                  <RichText text={contact.addressLines} lines />
                </span>
              </li>
              {contact.phones.map((phone, i) => (
                <li key={i} className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <a href={toTel(phone.number)} className="transition hover:text-white">
                    {phone.number}
                  </a>
                </li>
              ))}
              {contact.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <a href={`mailto:${contact.email}`} className="break-all transition hover:text-white">
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <Heading>{footer.hoursTitle}</Heading>
            <p className="flex gap-3 text-sm">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <span className="leading-relaxed">
                <RichText text={contact.hours} lines />
              </span>
            </p>
          </div>
        </div>

        {footer.categories.length > 0 && (
          <div className="mt-14 border-t border-white/10 pt-8">
            <Heading>{footer.categoriesTitle}</Heading>
            <div className="flex flex-wrap gap-2">
              {footer.categories.map((item, i) => (
                <Link
                  key={i}
                  href="/products"
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-ink-300 transition hover:border-white/30 hover:text-white"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footer.bottomLinks.map((item, i) => (
              <SmartLink key={i} href={item.href} className="transition hover:text-white">
                {item.label}
              </SmartLink>
            ))}
            {/* Plain link: the admin is a separate app shell. */}
            <a href="/admin" className="transition hover:text-white">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
