import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { ReservationForm } from "@/components/reservations/reservation-form";
import { InfoPanel } from "@/components/reservations/info-panel";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve a table at Chowki Multicuisine Coastal Kitchen & Bar in Whitefield, Bengaluru.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title="Save your table"
        subtitle="Tell us when you'd like to visit — for large parties or same-day requests, a call is always fastest."
        image="oceanSunsetDramatic"
      />
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14">
          <Reveal y={20}>
            <ReservationForm />
          </Reveal>
          <Reveal y={20} delay={0.1}>
            <InfoPanel />
          </Reveal>
        </div>
      </section>
    </>
  );
}
