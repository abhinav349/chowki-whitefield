import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ReservationCta } from "@/components/home/reservation-cta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Chowki Multicuisine Coastal Kitchen & Bar — the room, the kitchen, the bar, and the coast that inspires it.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside the room"
        subtitle="A closer look at the kitchen, the bar, and the coastal details that shape every table."
        image="lakesideSunsetDeck"
      />
      <GalleryGrid />
      <ReservationCta />
    </>
  );
}
