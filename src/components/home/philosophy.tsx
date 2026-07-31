"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { img } from "@/lib/images";

const steps = [
  {
    number: "01",
    title: "From the coast, direct",
    body: "Our catch arrives daily — kingfish, pomfret, crab and prawns sourced through trusted coastal suppliers, never frozen, never rushed.",
  },
  {
    number: "02",
    title: "Fire, smoke, clay",
    body: "The tandoor and open flame do the heavy lifting. We season with restraint and let live fire finish what good ingredients start.",
  },
  {
    number: "03",
    title: "A bar that takes its time",
    body: "Slow-built cocktails with coastal ingredients — kokum, curry leaf, toddy — poured at a pace that matches the room.",
  },
];

export function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    // useLayoutEffect (not useEffect) is required here: GSAP's `pin: true`
    // inserts a "pin-spacer" wrapper directly into the DOM, outside React's
    // knowledge. useEffect cleanup runs asynchronously (after React has
    // already committed its own DOM removals on unmount/route change), so
    // ctx.revert() would run too late and React would try to remove a node
    // GSAP had already relocated, throwing NotFoundError on removeChild.
    // useLayoutEffect cleanup runs synchronously in the correct order.
    const mm = gsap.matchMedia();

    // Pinning is only enabled at lg+ (1024px). On phones, mobile browsers
    // resize the viewport as the address bar hides/shows and touch scroll
    // momentum fights GSAP's pin recalculation, which can leave the section
    // stuck mid-pin. Below lg, the steps just render in normal document flow.
    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const items = stepRefs.current.filter(Boolean) as HTMLDivElement[];

        gsap.set(items.slice(1), { opacity: 0.25 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=140%",
            scrub: 0.6,
            pin: true,
            // The page-transition wrapper animates transform/filter, which makes it
            // a new containing block for `position: fixed` descendants. Pin via
            // transform instead so it isn't positioned relative to that ancestor.
            pinType: "transform",
          },
        });

        items.forEach((item, i) => {
          if (i === 0) return;
          tl.to(
            items[i - 1],
            { opacity: 0.25, duration: 0.3 },
            i * 0.6
          ).to(
            item,
            { opacity: 1, duration: 0.3 },
            i * 0.6
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const image = img("rooftopCoastalDining", 1400, 78);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background lg:h-[100svh] lg:min-h-[600px]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 lg:h-full lg:grid-cols-2 lg:items-center lg:px-10 lg:py-0">
        <div className="relative order-2 lg:order-1 flex flex-col gap-10">
          <span className="eyebrow">Our Philosophy</span>
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className="max-w-md"
            >
              <span className="font-display italic text-gold text-2xl">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl leading-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="relative order-1 lg:order-2 h-[46vh] lg:h-[72vh] w-full overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          <div className="absolute inset-0 border border-white/10" />
        </div>
      </div>
    </section>
  );
}
