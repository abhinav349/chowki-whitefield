import { Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";

const testimonials = [
  {
    quote:
      "The crab sukka alone is worth the trip across town. Dim lighting, slow service in the best way, and a bar list that actually understands coastal flavours.",
    name: "Ananya R.",
    context: "Whitefield local",
  },
  {
    quote:
      "Booked a table for eight on a Friday and they made it feel intimate. The tandoori prawns and the Old Fashioned were both standouts.",
    name: "Karthik M.",
    context: "Repeat guest",
  },
  {
    quote:
      "Rare to find a coastal menu this serious paired with a proper cocktail programme. The fish curry tastes like it was made by someone's grandmother.",
    name: "Priya D.",
    context: "Food writer",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Guests"
          title="What the table says"
          align="center"
          className="mx-auto max-w-xl"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <StaggerItem
              key={t.name}
              className="flex flex-col gap-5 border border-white/10 p-8 bg-background/40"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold" />
                ))}
              </div>
              <p className="font-display text-xl leading-relaxed italic text-foreground/90 text-balance">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-auto pt-2">
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.context}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
