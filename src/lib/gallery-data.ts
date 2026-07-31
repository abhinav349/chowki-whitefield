import type { ImageKey } from "@/lib/images";

export type GalleryItem = {
  image: ImageKey;
  category: "Food" | "Bar" | "Interior" | "Coast";
  tall?: boolean;
};

export const galleryItems: GalleryItem[] = [
  { image: "darkGoldInterior", category: "Interior", tall: true },
  { image: "fishDishMacro", category: "Food" },
  { image: "cocktailPourDark", category: "Bar" },
  { image: "rooftopCoastalDining", category: "Interior" },
  { image: "indianThali", category: "Food", tall: true },
  { image: "heroOceanAerial", category: "Coast" },
  { image: "tealPendantRestaurant", category: "Interior" },
  { image: "threeCocktailsColorful", category: "Bar", tall: true },
  { image: "curryCooking", category: "Food" },
  { image: "neonBarNight", category: "Interior" },
  { image: "oceanDuskMoody", category: "Coast", tall: true },
  { image: "steakFrites", category: "Food" },
  { image: "barCounterDim", category: "Bar" },
  { image: "chefKitchen", category: "Food" },
  { image: "lakesideSunsetDeck", category: "Interior", tall: true },
  { image: "dessertCaramel", category: "Food" },
  { image: "coffeeFlatlay", category: "Bar" },
  { image: "sunsetCheersSilhouette", category: "Coast" },
];
