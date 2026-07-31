import { Flame, Leaf, Sparkles, ChefHat } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import type { MenuCategory } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

const tagConfig = {
  signature: { icon: Sparkles, label: "Signature" },
  "chef's pick": { icon: ChefHat, label: "Chef's Pick" },
  spicy: { icon: Flame, label: "Spicy" },
  vegetarian: { icon: Leaf, label: "Vegetarian" },
} as const;

export function MenuSection({ category }: { category: MenuCategory }) {
  return (
    <section
      id={category.id}
      className="scroll-mt-40 border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading
          eyebrow={`${category.items.length} dishes`}
          title={category.title}
          subtitle={category.subtitle}
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {category.items.map((item) => {
            const tag = item.tag ? tagConfig[item.tag] : null;
            const TagIcon = tag?.icon;
            return (
              <StaggerItem key={item.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl leading-snug text-foreground">
                    {item.name}
                  </h3>
                  <span
                    className={cn(
                      "shrink-0 text-sm font-medium",
                      item.price === "Market price" ? "text-gold-soft" : "text-gold"
                    )}
                  >
                    {item.price}
                  </span>
                </div>
                <div className="mt-1.5 flex items-start justify-between gap-4 border-b border-dashed border-white/10 pb-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {tag && TagIcon && (
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-wide uppercase text-gold-soft/80">
                    <TagIcon className="size-3" />
                    {tag.label}
                  </span>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
