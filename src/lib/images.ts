type CuratedImage = {
  id: string;
  alt: string;
};

function unsplash(id: string, alt: string): CuratedImage {
  return { id, alt };
}

function url(id: string, w: number, q = 80) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const images = {
  heroOceanAerial: unsplash(
    "1505118380757-91f5f5632de0",
    "Aerial view of turquoise waves breaking on the coastline"
  ),
  darkGoldInterior: unsplash(
    "1517248135467-4c7edcad34c4",
    "Dark, gold-lit dining room with a wine wall at Chowki"
  ),
  oceanDuskMoody: unsplash(
    "1439405326854-014607f694d7",
    "Moody dusk over open ocean water"
  ),
  oceanSunsetDramatic: unsplash(
    "1616036740257-9449ea1f6605",
    "Dramatic amber sunset over the ocean horizon"
  ),
  oceanTealClose: unsplash(
    "1518837695005-2083093ee35b",
    "Close-up texture of a deep teal ocean wave"
  ),
  rooftopCoastalDining: unsplash(
    "1559339352-11d035aa65de",
    "Open-air rooftop dining deck overlooking the water at dusk"
  ),
  fineDiningPlate: unsplash(
    "1414235077428-338989a2e8c0",
    "Candlelit table setting with a plated coastal dish and wine"
  ),
  fishDishMacro: unsplash(
    "1467003909585-2f8a72700288",
    "Close-up of a pan-seared fish dish on a dark teal plate"
  ),
  indianThali: unsplash(
    "1546833999-b9f581a1996d",
    "Traditional coastal thali with curries, rice and accompaniments"
  ),
  steakFrites: unsplash(
    "1600891964092-4316c288032e",
    "Grilled steak with fries, elegantly plated"
  ),
  dessertCaramel: unsplash(
    "1551024506-0bccd828d307",
    "Caramel-drizzled dessert plated for fine dining"
  ),
  watermelonFetaSalad: unsplash(
    "1518779578993-ec3579fee39f",
    "Fresh salad with herbs plated as a starter"
  ),
  spiceFlatlay: unsplash(
    "1596040033229-a9821ebd058d",
    "Overhead flat-lay of whole coastal spices"
  ),
  curryCooking: unsplash(
    "1596797038530-2c107229654b",
    "Coastal curry simmering in a pan with fresh herbs"
  ),
  cocktailPourDark: unsplash(
    "1470337458703-46ad1756a187",
    "Craft cocktail being strained into a glass at a dark bar"
  ),
  coffeeFlatlay: unsplash(
    "1497935586351-b67a49e012bf",
    "Overhead flat-lay of coffee grounds, beans and a latte on a wooden board"
  ),
  threeCocktailsColorful: unsplash(
    "1544145945-f90425340c7e",
    "Three signature cocktails lined up on the bar"
  ),
  sunsetCheersSilhouette: unsplash(
    "1436076863939-06870fe779c2",
    "Two hands toasting with drinks in silhouette at sunset"
  ),
  neonBarNight: unsplash(
    "1481833761820-0509d3217039",
    "Bar entrance glowing with a neon sign at night"
  ),
  chefKitchen: unsplash(
    "1428515613728-6b4607e44363",
    "Chef at work in an open kitchen"
  ),
  tealPendantRestaurant: unsplash(
    "1590846406792-0adc7f938f1d",
    "Restaurant dining room lit by teal pendant lights"
  ),
  lakesideSunsetDeck: unsplash(
    "1560624052-449f5ddf0c31",
    "Outdoor dining deck at sunset with teal seating"
  ),
  barCounterDim: unsplash(
    "1497644083578-611b798c60f3",
    "Dimly lit bar counter with guests seated"
  ),
  espressoCraft: unsplash(
    "1509315811345-672d83ef2fbc",
    "Bartender crafting a drink with precision"
  ),
} as const;

export type ImageKey = keyof typeof images;

export function img(key: ImageKey, w: number, q?: number) {
  const entry = images[key];
  return { src: url(entry.id, w, q), alt: entry.alt };
}

export function imgSrcSet(key: ImageKey) {
  const entry = images[key];
  return {
    src: url(entry.id, 1600),
    alt: entry.alt,
  };
}
