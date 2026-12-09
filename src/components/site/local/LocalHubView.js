import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Reveal, Section, SectionHeading, toTel, toWhatsApp } from "@/components/ui";
import DarkHero from "../services/DarkHero";
import PageCta from "../services/PageCta";
import { areaPath, fillTemplate, localPages, servicePath } from "./utils";

// /areas: every service page and every area page in one place, so visitors
// (and Google) can reach each of them in one click.
export default function LocalHubView({ content, site }) {
  const hub = content?.hub ?? {};
  const labels = content?.labels ?? {};
  const contact = site?.contact ?? {};
  const services = localPages(content?.services);
  const areas = localPages(content?.areas);

  const callHref = contact.primaryPhone ? toTel(contact.primaryPhone) : "";
  const whatsappHref = contact.whatsapp
    ? toWhatsApp(contact.whatsapp, fillTemplate(labels.whatsappMessage, { name: "an event", area: "" }))
    : "";

  return (
    <>
      <DarkHero eyebrow={hub.eyebrow} title={hub.title} subtitle={hub.intro} />

      {areas.length > 0 && (
        <Section tone="white">
          <SectionHeading title={hub.areasTitle} subtitle={hub.areasSubtitle} align="left" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={areaPath(a.slug)}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-lg font-semibold text-ink-950">{a.name}</span>
                    {a.intro && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-ink-500">{a.intro}</span>}
                  </span>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {services.length > 0 && (
        <Section tone="muted">
          <SectionHeading title={hub.servicesTitle} subtitle={hub.servicesSubtitle} align="left" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={servicePath(s.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
                >
                  <span className="font-display text-lg font-semibold text-ink-950">{s.name}</span>
                  {s.intro && <span className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-ink-500">{s.intro}</span>}
                  {labels.viewLabel && (
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-600">
                      {labels.viewLabel}
                      <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                    </span>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <PageCta
        title={labels.ctaTitle}
        subtitle={labels.ctaText}
        buttons={[
          { label: labels.callLabel, href: callHref, icon: <Phone /> },
          { label: labels.whatsappLabel, href: whatsappHref, icon: <FaWhatsapp /> },
          { label: labels.quoteButton?.label, href: labels.quoteButton?.href },
        ]}
      />
    </>
  );
}
