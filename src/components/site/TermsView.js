import { CalendarDays, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Badge, Button, Card, Reveal, Section, toWhatsApp } from "@/components/ui";
import { RichText } from "./RichText";
import DarkHero from "./services/DarkHero";
import TermsNav from "./services/TermsNav";
import { slugify } from "./services/slugify";

// Terms & rental agreement: a dark banner, then a document with a sticky
// on-page nav on large screens and a chip row on smaller ones.
export default function TermsView({ content, site }) {
  const { eyebrow, title, intro, lastUpdated, navTitle, sections = [], help } = content;
  const contact = site?.contact ?? {};

  const blocks = sections
    .filter((s) => s?.heading || s?.body)
    .map((s, i) => ({ ...s, id: slugify(s.heading, `section-${i + 1}`) }));
  const navItems = blocks.map((b) => ({ id: b.id, label: b.heading || `Section ${blocks.indexOf(b) + 1}` }));
  const whatsappHref = help?.whatsappLabel && contact.whatsapp ? toWhatsApp(contact.whatsapp, help.whatsappMessage) : "";

  return (
    <>
      <DarkHero eyebrow={eyebrow} title={title} subtitle={intro} size="sm" className="pt-20 sm:pt-24">
        {lastUpdated && (
          <Badge tone="light" size="md" className="mt-6">
            <CalendarDays className="size-3.5 text-brand-300" aria-hidden="true" />
            {lastUpdated}
          </Badge>
        )}
      </DarkHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <TermsNav title={navTitle} items={navItems} />
            </div>
          </aside>

          <div className="lg:col-span-8 xl:col-span-9">
            <article className="max-w-3xl">
              {blocks.map((block, i) => (
                <Reveal key={block.id} as="section" id={block.id} y={12} className="scroll-mt-28 border-b border-ink-100 py-10 first:pt-0 last:border-b-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-semibold tabular-nums text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="text-2xl sm:text-3xl">{block.heading}</h2>
                  </div>
                  {block.body && (
                    <div className="mt-5 space-y-3 text-base leading-relaxed text-ink-600 sm:pl-10">
                      {String(block.body)
                        .split("\n")
                        .filter((line) => line.trim())
                        .map((line, j) => (
                          <p key={j}>
                            <RichText text={line} boldClassName="font-semibold text-ink-950" />
                          </p>
                        ))}
                    </div>
                  )}
                </Reveal>
              ))}

              {help && (help.title || help.text) && (
                <Reveal className="mt-12">
                  <Card tone="muted" padding="lg">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                      <div>
                        {help.title && <h2 className="text-xl">{help.title}</h2>}
                        {help.text && <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-500">{help.text}</p>}
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
                        {help.button?.label && help.button?.href && (
                          <Button href={help.button.href} variant="dark" icon={<Phone />} className="w-full sm:w-auto">
                            {help.button.label}
                          </Button>
                        )}
                        {whatsappHref && (
                          <Button href={whatsappHref} variant="whatsapp" icon={<FaWhatsapp />} className="w-full sm:w-auto">
                            {help.whatsappLabel}
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </Reveal>
              )}
            </article>
          </div>
        </div>
      </Section>
    </>
  );
}
