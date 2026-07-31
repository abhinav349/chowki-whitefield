export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: "signature" | "chef's pick" | "spicy" | "vegetarian";
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters",
    subtitle: "Small plates from the coast, built to share",
    items: [
      {
        name: "Mangalorean Ghee Roast Prawns",
        description: "Wild-caught prawns, byadgi chilli, garlic, clarified butter",
        price: "₹495",
        tag: "signature",
      },
      {
        name: "Koliwada Fish Fry",
        description: "Coastal-spiced surmai, semolina crust, curry leaf, lime",
        price: "₹450",
      },
      {
        name: "Chilli Basil Calamari",
        description: "Crisp squid rings, Thai basil, dark soy, bird's eye chilli",
        price: "₹425",
        tag: "spicy",
      },
      {
        name: "Beetroot & Feta Tikki",
        description: "Roasted beetroot, whipped feta, toasted seeds",
        price: "₹340",
        tag: "vegetarian",
      },
      {
        name: "Smoked Chicken Tangdi",
        description: "Charcoal-smoked leg, kasundi mustard glaze",
        price: "₹410",
      },
    ],
  },
  {
    id: "coastal-seafood",
    title: "Coastal Seafood",
    subtitle: "The catch of the day, cooked the way the coast intended",
    items: [
      {
        name: "Chowki Malabar Fish Curry",
        description: "Kingfish, kokum, coconut milk, curry leaf tempering",
        price: "₹650",
        tag: "signature",
      },
      {
        name: "Karwar Crab Sukka",
        description: "Whole crab, roasted coconut masala, dry-tossed",
        price: "Market price",
        tag: "chef's pick",
      },
      {
        name: "Tandoori Pomfret",
        description: "Whole pomfret, coastal marinade, clay oven char",
        price: "₹825",
      },
      {
        name: "Prawns Gassi",
        description: "Mangalorean red curry, tamarind, roasted spice",
        price: "₹595",
        tag: "spicy",
      },
      {
        name: "Butter Garlic Lobster",
        description: "Half lobster, brown butter, roasted garlic, chives",
        price: "Market price",
      },
    ],
  },
  {
    id: "tandoor-grill",
    title: "Tandoor & Grill",
    subtitle: "Live fire, slow smoke, straight from the clay oven",
    items: [
      {
        name: "Chowki Signature Tandoori Prawns",
        description: "Jumbo prawns, house masala, clay oven finish",
        price: "₹725",
        tag: "signature",
      },
      {
        name: "Guntur Chicken Tikka",
        description: "Andhra chilli marinade, char-grilled",
        price: "₹465",
        tag: "spicy",
      },
      {
        name: "Kasundi Paneer Tikka",
        description: "Bengali mustard, charred bell pepper, mint chutney",
        price: "₹385",
        tag: "vegetarian",
      },
      {
        name: "Coastal Mutton Chops",
        description: "Slow-marinated chops, black pepper glaze",
        price: "₹695",
      },
    ],
  },
  {
    id: "mains",
    title: "Mains & Biryani",
    subtitle: "Curries, rice and comfort from across the coast",
    items: [
      {
        name: "Chowki Coastal Fish Biryani",
        description: "Layered basmati, catch of the day, coastal spice",
        price: "₹575",
        tag: "signature",
      },
      {
        name: "Prawns Ghee Roast Biryani",
        description: "Slow-cooked prawns, dum-sealed, fried onions",
        price: "₹625",
      },
      {
        name: "Butter Chicken",
        description: "Tandoor chicken, tomato-butter gravy, kasuri methi",
        price: "₹475",
      },
      {
        name: "Kori Gassi",
        description: "Mangalorean chicken curry, coconut, neer dosa",
        price: "₹450",
        tag: "spicy",
      },
      {
        name: "Goan Vegetable Xacuti",
        description: "Mixed vegetables, roasted coconut-spice masala",
        price: "₹385",
        tag: "vegetarian",
      },
    ],
  },
  {
    id: "bar",
    title: "The Bar",
    subtitle: "Coastal-inspired cocktails, classics, and craft pours",
    items: [
      {
        name: "Whitefield Old Fashioned",
        description: "Bourbon, jaggery, coastal bitters, orange oil",
        price: "₹525",
        tag: "signature",
      },
      {
        name: "Kokum Sour",
        description: "Gin, kokum, egg white, lime",
        price: "₹495",
      },
      {
        name: "Toddy Shop Mule",
        description: "Spiced rum, ginger beer, curry leaf, lime",
        price: "₹475",
      },
      {
        name: "Coastal Negroni",
        description: "Gin, coconut vermouth, bitter aperitivo",
        price: "₹550",
        tag: "chef's pick",
      },
      {
        name: "Chowki Sunset Mocktail",
        description: "Passionfruit, lime, tonic, mint",
        price: "₹320",
        tag: "vegetarian",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "A sweet finish, coastal and continental",
    items: [
      {
        name: "Coconut Panna Cotta",
        description: "Toasted coconut, jaggery caramel, sea salt",
        price: "₹295",
        tag: "signature",
      },
      {
        name: "Dark Chocolate Fondant",
        description: "Molten centre, vanilla bean ice cream",
        price: "₹340",
      },
      {
        name: "Mango & Cardamom Kulfi",
        description: "House-churned kulfi, pistachio, saffron",
        price: "₹260",
        tag: "vegetarian",
      },
    ],
  },
];
