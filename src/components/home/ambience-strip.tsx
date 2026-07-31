import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { img, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

const tiles: { image: ImageKey; span: string }[] = [
  { image: "darkGoldInterior", span: "sm:col-span-2 sm:row-span-2" },
  { image: "tealPendantRestaurant", span: "" },
  { image: "neonBarNight", span: "" },
  { image: "lakesideSunsetDeck", span: "" },
  { image: "barCounterDim", span: "" },
];

export function AmbienceStrip() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="The Room"
            title="A dark, candlelit dining room built for slow evenings"
            className="max-w-lg"
          />
          <Link
            href="/gallery"
            className="group flex items-center gap-2 text-sm tracking-wide uppercase text-foreground/80 hover:text-gold transition-colors shrink-0"
          >
            View Gallery
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <StaggerGroup className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[160px] sm:auto-rows-[180px] gap-4">
          {tiles.map((tile) => {
            const image = img(tile.image, 900, 75);
            return (
              <StaggerItem
                key={tile.image}
                className={cn("relative overflow-hidden group", tile.span)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                <div className="absolute inset-0 border border-white/10" />
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
