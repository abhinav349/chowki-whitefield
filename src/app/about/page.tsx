import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Story } from "@/components/about/story";
import { Pillars } from "@/components/about/pillars";
import { Spotlight } from "@/components/about/spotlight";
import { Stats } from "@/components/about/stats";
import { ReservationCta } from "@/components/home/reservation-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Chowki Multicuisine Coastal Kitchen & Bar in Whitefield, Bengaluru — coastal cooking, live fire, and a considered bar.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Cooking the coast, unhurried"
        subtitle="Chowki brings Mangalorean, Malabar and Goan traditions to a dark, candlelit room in Whitefield — built for evenings that take their time."
        image="darkGoldInterior"
      />
      <Story />
      <Stats />
      <Pillars />
      <Spotlight />
      <ReservationCta />
    </>
  );
}
