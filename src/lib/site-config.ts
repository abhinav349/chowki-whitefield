export const siteConfig = {
  name: "Chowki",
  fullName: "Chowki Multicuisine Coastal Kitchen & Bar",
  tagline: "Coastal Kitchen & Bar",
  locality: "Whitefield",
  city: "Bengaluru",
  description:
    "A multicuisine coastal kitchen and bar in Whitefield, Bengaluru — coastal seafood, tandoor classics, and craft cocktails in a dark, candlelit dining room.",
  url: "https://chowki-whitefield.example.com",

  address: {
    line1: "61, Main Road",
    line2: "Nallurhalli, Whitefield",
    locatedIn: "Sri Udupi Food Hub Whitefield",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560066",
    plusCode: "XP9P+G5 Bengaluru, Karnataka",
    mapsQuery: "Chowki Multicuisine Coastal Kitchen and Bar, 61 Main Road, Whitefield, Nallurhalli, Bengaluru, Karnataka 560066",
  },

  phone: {
    display: "085508 22963",
    href: "tel:+918550822963",
  },

  hours: {
    label: "Open daily",
    display: "12:00 PM – 1:00 AM",
    note: "Kitchen & bar open every day, last orders 12:30 AM",
    rows: [
      { day: "Monday – Thursday", time: "12:00 PM – 1:00 AM" },
      { day: "Friday – Sunday", time: "12:00 PM – 1:00 AM" },
    ],
  },

  priceRange: {
    display: "₹400 – ₹1,200",
    note: "per person, approx. for two with drinks",
  },

  social: {
    instagram: "#",
    facebook: "#",
  },

  reservation: {
    phone: "tel:+918550822963",
    partySizes: [1, 2, 3, 4, 5, 6, 7, 8],
  },
} as const;
