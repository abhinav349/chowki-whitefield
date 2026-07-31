import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CategoryNav } from "@/components/menu/category-nav";
import { MenuSection } from "@/components/menu/menu-section";
import { ReservationCta } from "@/components/home/reservation-cta";
import { menu } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Coastal seafood, tandoor classics, biryani and a full bar menu at Chowki Multicuisine Coastal Kitchen & Bar, Whitefield.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title="Coastal, fire-kissed, unhurried"
        subtitle="From the day's catch to the tandoor to the bar — every section is built around slow, deliberate flavour."
        image="fineDiningPlate"
      />
      <CategoryNav />
      <div>
        {menu.map((category) => (
          <MenuSection key={category.id} category={category} />
        ))}
      </div>
      <ReservationCta />
    </>
  );
}
