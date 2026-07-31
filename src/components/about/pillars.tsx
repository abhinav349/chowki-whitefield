import { Fish, Flame, GlassWater, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";

const pillars = [
  {
    icon: Fish,
    title: "Sourced Daily",
    body: "Seafood arrives every morning through trusted coastal suppliers — nothing frozen, nothing held over.",
  },
  {
    icon: Flame,
    title: "Live Fire",
    body: "The tandoor and open flame anchor the kitchen. We season with restraint and let good ingredients lead.",
  },
  {
    icon: GlassWater,
    title: "A Considered Bar",
    body: "Cocktails built around coastal ingredients, poured at a pace that matches a long dinner.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    body: "A room designed for lingering — dim light, low music, and service that never rushes the table.",
  },
];

export function Pillars() {
  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="What Guides Us"
          title="Four ideas behind every plate"
          align="center"
          className="mx-auto max-w-xl"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <StaggerItem
              key={pillar.title}
              className="flex flex-col items-start gap-4 border-t border-white/10 pt-6"
            >
              <pillar.icon className="size-6 text-gold" strokeWidth={1.4} />
              <h3 className="font-display text-xl">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
