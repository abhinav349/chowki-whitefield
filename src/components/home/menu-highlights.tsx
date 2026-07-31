import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { img, type ImageKey } from "@/lib/images";

const highlights: {
  name: string;
  category: string;
  price: string;
  description: string;
  image: ImageKey;
}[] = [
  {
    name: "Chowki Malabar Fish Curry",
    category: "Coastal Seafood",
    price: "₹650",
    description: "Kingfish, kokum, coconut milk, curry leaf tempering",
    image: "fishDishMacro",
  },
  {
    name: "Karwar Crab Sukka",
    category: "Coastal Seafood",
    price: "Market price",
    description: "Whole crab, roasted coconut masala, dry-tossed",
    image: "curryCooking",
  },
  {
    name: "Whitefield Old Fashioned",
    category: "The Bar",
    price: "₹525",
    description: "Bourbon, jaggery, coastal bitters, orange oil",
    image: "cocktailPourDark",
  },
  {
    name: "Coconut Panna Cotta",
    category: "Dessert",
    price: "₹295",
    description: "Toasted coconut, jaggery caramel, sea salt",
    image: "dessertCaramel",
  },
];

export function MenuHighlights() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="From the Kitchen"
            title="Signature dishes worth the drive"
            className="max-w-lg"
          />
          <Button
            asChild
            variant="outline"
            className="rounded-none border-white/20 hover:bg-white/5 shrink-0"
          >
            <Link href="/menu" className="flex items-center gap-2">
              Full Menu <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const image = img(item.image, 800, 75);
            return (
              <StaggerItem key={item.name} className="group">
                <Link href="/menu" className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute top-4 left-4 eyebrow !text-[10px] text-gold-soft">
                      {item.category}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-xl leading-tight text-white">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-white/60 leading-snug line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {item.category}
                    </span>
                    <span className="text-sm text-gold font-medium">
                      {item.price}
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
