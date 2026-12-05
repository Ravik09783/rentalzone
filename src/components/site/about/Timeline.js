import { Reveal } from "@/components/ui";

// Vertical timeline of milestones: a rail on the left, a year pill at each
// stop, the title and text beside it. `items`: [{ year, title, text }].
export default function Timeline({ items }) {
  const stops = items.filter((item) => item?.title || item?.year);
  return (
    <ol className="relative border-l border-ink-100 sm:ml-3">
      {stops.map((item, i) => {
        const last = i === stops.length - 1;
        return (
          <Reveal key={i} as="li" delay={i * 0.06} className={last ? "relative pl-8 sm:pl-12" : "relative pb-10 pl-8 sm:pb-12 sm:pl-12"}>
            <span
              className={`absolute -left-[9px] top-1.5 size-[17px] rounded-full border-[3px] border-white ring-1 ring-ink-100 ${
                last ? "bg-brand-600 shadow-glow" : "bg-ink-300"
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
              {item.year && (
                <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-brand-50 px-3 py-1 font-display text-sm font-semibold tabular-nums text-brand-700 ring-1 ring-inset ring-brand-100 sm:w-20 sm:justify-center">
                  {item.year}
                </span>
              )}
              <div>
                <h3 className="text-xl">{item.title}</h3>
                {item.text && <p className="mt-2 max-w-xl leading-relaxed text-ink-500">{item.text}</p>}
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
