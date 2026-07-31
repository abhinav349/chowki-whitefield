import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { MenuHighlights } from "@/components/home/menu-highlights";
import { FlavorMarquee } from "@/components/home/flavor-marquee";
import { AmbienceStrip } from "@/components/home/ambience-strip";
import { Testimonials } from "@/components/home/testimonials";
import { ReservationCta } from "@/components/home/reservation-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <MenuHighlights />
      <FlavorMarquee />
      <AmbienceStrip />
      <Testimonials />
      <ReservationCta />
    </>
  );
}
