import { Reveal, Section, SectionHeading, Stat } from "@/components/ui";

export default function StatsBand({ eyebrow, title, stats = [] }) {
  if (stats.length === 0) return null;
  return (
    <Section tone="dark" size="sm" id="stats" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(60%_80%_at_50%_50%,black,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-1/2 size-[420px] -translate-y-1/2 rounded-full bg-brand-600/15 blur-3xl" aria-hidden="true" />
      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={eyebrow} title={title} tone="dark" align="left" />
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:col-span-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={i} as="li" delay={i * 0.07} y={12}>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 backdrop-blur-sm">
                <Stat value={stat.value} label={stat.label} tone="dark" />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
