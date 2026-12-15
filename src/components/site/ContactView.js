import { ChevronDown, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { FaFacebookF, FaFacebookMessenger, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { Button, Card, IconBox, Reveal, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import { RichText } from "./RichText";
import FaqCall from "./FaqCall";
import ContactForm from "./contact/ContactForm";
import LazyMap from "./contact/LazyMap";

// Brand icons come from react-icons (lucide has none).
const SOCIALS = [
  ["instagram", "Instagram", FaInstagram],
  ["facebook", "Facebook", FaFacebookF],
  ["twitter", "X / Twitter", FaXTwitter],
  ["linkedin", "LinkedIn", FaLinkedinIn],
  ["messenger", "Messenger", FaFacebookMessenger],
];

const directionsUrl = (addressLines) => {
  const query = String(addressLines ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(", ");
  return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : "";
};

function DetailCard({ icon, label, children, delay = 0 }) {
  return (
    <Reveal delay={delay} y={14}>
      <Card padding="sm" className="flex gap-4 sm:p-5">
        <IconBox tone="brand" size="md">
          {icon}
        </IconBox>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">{label}</h3>
          <div className="mt-1.5 text-base text-ink-900">{children}</div>
        </div>
      </Card>
    </Reveal>
  );
}

// The public contact page. Server-safe: all data comes in through props, so
// the admin preview can mount it on the client as well.
export default function ContactView({ content, site }) {
  const contact = site?.contact ?? {};
  const social = site?.social ?? {};
  const form = content.form ?? {};
  const phones = (contact.phones ?? []).filter((p) => p?.number);
  const whatsapp = contact.whatsapp ? toWhatsApp(contact.whatsapp) : "";
  const socials = SOCIALS.filter(([key]) => social[key]);
  const directions = directionsUrl(contact.addressLines);
  const faq = (content.faq ?? []).filter((f) => f?.question);
  const firstHoursLine = String(contact.hours ?? "").split("\n")[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-ink-200">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[40rem] translate-x-1/3 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            size="lg"
            tone="dark"
            align="left"
            eyebrow={content.eyebrow}
            title={content.title}
            subtitle={content.subtitle}
            className="max-w-3xl"
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {contact.primaryPhone && (
              <Button href={toTel(contact.primaryPhone)} size="lg" icon={<Phone />} className="w-full sm:w-auto">
                {contact.primaryPhone}
              </Button>
            )}
            {whatsapp && content.whatsappLabel && (
              <Button href={whatsapp} variant="whatsapp" size="lg" icon={<FaWhatsapp />} className="w-full sm:w-auto">
                {content.whatsappLabel}
              </Button>
            )}
          </div>
          {firstHoursLine && (
            <p className="mt-8 inline-flex items-center gap-2 text-sm text-ink-300">
              <Clock className="size-4 text-brand-400" aria-hidden="true" />
              {firstHoursLine}
            </p>
          )}
        </div>
      </section>

      {/* Form + details */}
      <Section tone="muted" size="md" id="enquiry">
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <Reveal className="lg:col-span-3" y={16}>
            <Card padding="none" className="p-5 sm:p-8">
              <ContactForm title={content.formTitle} submitLabel={content.submitLabel} labels={form} whatsapp={contact.whatsapp} />
            </Card>
          </Reveal>

          <div className="lg:col-span-2">
            {content.detailsTitle && <h2 className="mb-5 text-2xl text-ink-950">{content.detailsTitle}</h2>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {phones.length > 0 && (
                <DetailCard icon={<Phone />} label={content.callLabel || "Call us"}>
                  <ul className="space-y-1">
                    {phones.map((phone, i) => (
                      <li key={i}>
                        <a href={toTel(phone.number)} className="font-semibold text-ink-950 underline-offset-4 transition hover:text-brand-600 hover:underline">
                          {phone.number}
                        </a>
                      </li>
                    ))}
                  </ul>
                </DetailCard>
              )}

              {whatsapp && (
                <DetailCard icon={<FaWhatsapp />} label={content.whatsappCardLabel || "WhatsApp"} delay={0.05}>
                  {content.whatsappCardText && <p className="text-sm text-ink-500">{content.whatsappCardText}</p>}
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-10 items-center gap-2 font-semibold text-[#128C4A] underline-offset-4 hover:underline"
                  >
                    <FaWhatsapp className="size-4" aria-hidden="true" />
                    {content.whatsappLabel || "WhatsApp us"}
                  </a>
                </DetailCard>
              )}

              {contact.email && (
                <DetailCard icon={<Mail />} label={content.emailLabel || "Email us"} delay={0.1}>
                  <a href={`mailto:${contact.email}`} className="break-all text-sm font-semibold text-ink-950 underline-offset-4 transition hover:text-brand-600 hover:underline sm:text-base">
                    {contact.email}
                  </a>
                </DetailCard>
              )}

              {contact.addressLines && (
                <DetailCard icon={<MapPin />} label={content.locationLabel || "Visit the shop"} delay={0.15}>
                  <p className="leading-relaxed">
                    <RichText text={contact.addressLines} lines />
                  </p>
                  {directions && content.directionsLabel && (
                    <a
                      href={directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-brand-600 underline-offset-4 hover:underline"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      {content.directionsLabel}
                    </a>
                  )}
                </DetailCard>
              )}

              {contact.hours && (
                <DetailCard icon={<Clock />} label={content.hoursLabel || "Opening hours"} delay={0.2}>
                  <p className="leading-relaxed">
                    <RichText text={contact.hours} lines />
                  </p>
                </DetailCard>
              )}

              {socials.length > 0 && (
                <DetailCard icon={<FaInstagram />} label={content.followLabel || "Follow us"} delay={0.25}>
                  <div className="flex flex-wrap gap-2">
                    {socials.map(([key, label, SocialIcon]) => (
                      <a
                        key={key}
                        href={social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                      >
                        <SocialIcon className="size-4" />
                      </a>
                    ))}
                  </div>
                </DetailCard>
              )}
            </div>
          </div>
        </div>

        <Reveal className="mt-10 lg:mt-14" y={16}>
          {content.mapTitle && <h2 className="mb-4 text-xl text-ink-950 sm:text-2xl">{content.mapTitle}</h2>}
          <LazyMap
            src={content.mapEmbedUrl}
            title={content.mapTitle}
            loadLabel={content.mapLoadLabel}
            fallbackText={content.mapFallbackText}
            className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/8]"
          />
        </Reveal>
      </Section>

      {/* FAQ */}
      {faq.length > 0 && (
        <Section tone="white" size="md" id="faq">
          <SectionHeading eyebrow="FAQ" title={content.faqTitle} subtitle={content.faqSubtitle} />
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white shadow-card">
            {faq.map((item, i) => (
              <details key={i} className="group px-5 sm:px-6">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-ink-950 marker:content-none sm:text-lg [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown className="size-5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                {item.answer && <p className="pb-4 text-base leading-relaxed text-ink-600">{item.answer}</p>}
                <FaqCall contact={contact} className="pb-5" />
              </details>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
