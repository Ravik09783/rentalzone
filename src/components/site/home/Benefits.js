import { Card, IconBox, Reveal } from "@/components/ui";
import { Icon } from "@/content/icons";

// Four short promises, pulled up over the bottom edge of the hero.
export default function Benefits({ benefits = [] }) {
  if (benefits.length === 0) return null;
  return (
    <div className="relative z-10 bg-white">
      <ul className="container-x -mt-20 grid gap-4 sm:grid-cols-2 lg:-mt-24 lg:grid-cols-4">
        {benefits.map((item, i) => (
          <Reveal key={i} as="li" delay={i * 0.07} y={16} className="flex">
            <Card hover className="flex w-full gap-4 p-5">
              <IconBox tone="brand" size="md">
                <Icon name={item.icon} />
              </IconBox>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink-950">{item.title}</h3>
                {item.description && <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.description}</p>}
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
