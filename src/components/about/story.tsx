import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { img } from "@/lib/images";

export function Story() {
  const image = img("tealPendantRestaurant", 1200, 78);

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center px-6 lg:px-10">
        <div>
          <Reveal y={14}>
            <span className="eyebrow">Our Story</span>
          </Reveal>
          <Reveal y={26} delay={0.05}>
            <h2 className="mt-4 font-display font-medium text-4xl sm:text-5xl leading-[1.08] text-balance">
              A coastal table, built for Whitefield
            </h2>
          </Reveal>
          <Reveal y={18} delay={0.12}>
            <div className="mt-6 flex flex-col gap-5 text-muted-foreground leading-relaxed text-base sm:text-lg">
              <p>
                Chowki opened with a simple idea: the coast of India — its
                seafood, its spice, its unhurried evenings — deserved a proper
                room in Whitefield. Not a quick-service thali counter, and
                not a formal fine-dining stage. Something in between, dark
                and warm, where the kitchen and the bar carry equal weight.
              </p>
              <p>
                Our chefs draw from Mangalorean, Malabar and Goan traditions —
                ghee roasts, coconut-based curries, tandoor-fired seafood —
                while the bar builds cocktails around the same coastal
                pantry: kokum, curry leaf, toddy, tamarind.
              </p>
              <p>
                Every table is set for a long evening. That&apos;s the whole
                point.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal y={30} className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 border border-white/10" />
        </Reveal>
      </div>
    </section>
  );
}
