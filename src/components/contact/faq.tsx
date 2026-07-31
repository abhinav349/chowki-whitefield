import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/lib/site-config";

const faqs = [
  {
    q: "Do you take walk-ins?",
    a: "Yes — the bar and a portion of the dining room are held for walk-ins every day. For weekend evenings, a reservation is strongly recommended.",
  },
  {
    q: "Is there parking available?",
    a: "Chowki is located within Sri Udupi Food Hub on Main Road, Whitefield, with parking available on-site and along the street.",
  },
  {
    q: "Can you accommodate large groups or private events?",
    a: "Yes. For parties of 8 or more, or full-room buyouts, call us ahead and we'll help plan seating, menu and timing.",
  },
  {
    q: "Do you have vegetarian and non-spicy options?",
    a: "Our menu spans seafood, tandoor, and vegetarian coastal dishes, with spice levels noted — ask your server to adjust to taste.",
  },
  {
    q: "What are your last order timings?",
    a: `We're open daily, ${siteConfig.hours.display}, with last kitchen and bar orders around 12:30 AM.`,
  },
];

export function Faq() {
  return (
    <section className="border-t border-white/10 bg-ink py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently asked"
          align="center"
          className="mx-auto"
        />
        <Accordion type="single" collapsible className="mt-12 w-full">
          {faqs.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border-white/10"
            >
              <AccordionTrigger className="text-left font-display text-lg sm:text-xl hover:text-gold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
