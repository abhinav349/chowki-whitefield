import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { InfoPanel } from "@/components/reservations/info-panel";
import { Faq } from "@/components/contact/faq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Chowki Multicuisine Coastal Kitchen & Bar in Whitefield, Bengaluru — general enquiries, private events and press.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        subtitle="Questions about the menu, private events, or press enquiries — reach out and we'll get back to you."
        image="neonBarNight"
      />
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14">
          <Reveal y={20}>
            <ContactForm />
          </Reveal>
          <Reveal y={20} delay={0.1}>
            <InfoPanel />
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  );
}
