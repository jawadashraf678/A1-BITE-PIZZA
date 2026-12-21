/* ==========================================================================
   A1 Bite Pizza – Complete Interactive Menu, Pizza Builder, Cart & WhatsApp
   ========================================================================== */

const WHATSAPP_NUMBER = "923285182505";
const MIN_ORDER_RS = 500;

/* --------------------------------------------------------------------------
   1. DATA CATALOG (100% from A1 Bite Pizza Content)
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "pizza",
    name: "Pizza",
    desc: "Classic, Stuffed Crust, Crown Crust and Special Flavours.",
    img: "assets/hero-pizza-cutout.png",
    cutout: true
  },
  {
    id: "burgers",
    name: "Burgers",
    desc: "Zinger, Patty, Chicken Boti, Chief, Tower and Mighty Burgers.",
    img: "assets/hero-burger-cutout.png",
    cutout: true
  },
  {
    id: "shawarma",
    name: "Shawarma",
    desc: "Chicken, Chicken Cheese, Zinger and Platter Shawarma.",
    img: "assets/user-chicken-shawarma.png",
    cutout: true
  },
  {
    id: "chicken",
    name: "Fried Chicken",
    desc: "Crispy Fried Chicken, Nuggets and Hot Wings.",
    img: "assets/hero-wings-cutout.png",
    cutout: true
  },
  {
    id: "more",
    name: "Sandwiches & Wraps",
    desc: "Chicken Club, Fajita, Tikka and Crispy Chicken Wraps.",
    img: "assets/user-club-sandwich.jpeg",
    tabTarget: "more"
  },
  {
    id: "fries",
    name: "Fries & Sides",
    desc: "Regular, Large, Family and Loaded Fries.",
    img: "assets/user-fries.jpg"
  },
  {
    id: "more",
    name: "Pasta",
    desc: "Crunchy Chicken Pasta and Creamy Pasta.",
    img: "assets/user-pasta.jpg"
  },
  {
    id: "more",
    name: "Beverages",
    desc: "Refreshing drinks and bottled water.",
    img: "assets/user-cola-next.jpg"
  }
];

const PIZZA_SIZES = [
  { id: "small", name: "Small Pizza", price: 300, img: "assets/pizza-tikka-new.jpg", desc: "Freshly baked classic small pizza with melted mozzarella and rich sauce." },
  { id: "medium", name: "Medium Pizza", price: 500, img: "assets/pizza-fajita-new.jpg", desc: "Perfect medium pan pizza loaded with tender toppings and golden cheese." },
  { id: "large", name: "Large Pizza", price: 800, img: "assets/pizza-supreme-new.jpg", desc: "Generous large sharing pizza crafted for friends and family." },
  { id: "malai-boti", name: "Malai Boti", price: 1100, img: "assets/pizza-malai-boti.jpg", desc: "Large Malai Boti pizza with creamy sauce drizzle and melted cheese." },
  { id: "royal-kabab", name: "Royal Kabab", price: 1100, img: "assets/user-royal-kabab.png", cutout: true, desc: "Large Royal Kabab pizza with bell peppers, onions and smoky cheese blend." },
  { id: "crown-crust", name: "Crown Crust", price: 1100, img: "assets/hero-pizza-cutout.png", cutout: true, desc: "Large Crown Crust stuffed with crispy bites and molten cheese." },
  { id: "stuff-crust", name: "Stuff Crust", price: 1100, img: "assets/pizza-stuff-crust.jpg", desc: "Large Stuff Crust rim stuffed end-to-end with rich, stretchy mozzarella." }
];

const PIZZA_FLAVOURS = [
  { name: "Chicken Tikka", img: "assets/pizza-tikka-new.jpg" },
  { name: "Chicken Fajita", img: "assets/pizza-fajita-new.jpg" },
  { name: "Chicken Achari", img: "assets/pizza-a1-special-new.jpg" },
  { name: "Vegi Lover", img: "assets/pizza-royal-kabab.jpg" },
  { name: "Cheese Lover", img: "assets/pizza-stuff-crust.jpg" },
  { name: "Chicken Supreme", img: "assets/pizza-supreme-new.jpg" },
  { name: "Kabab Crust", img: "assets/hero-pizza-cutout.png", cutout: true },
  { name: "Chicken Malai Boti", img: "assets/pizza-malai-boti.jpg" },
  { name: "Royal Kabab", img: "assets/user-royal-kabab.png", cutout: true },
  { name: "Seekh Kabab", img: "assets/user-royal-kabab.png", cutout: true }
];

const MENU_ITEMS = [
  // 4 Signature Pizzas (matched with clean DSLR photography)
  {
    id: "pizza-tikka",
    cat: "pizza",
    catLabel: "Pizza",
    name: "Chicken Tikka Pizza",
    img: "assets/pizza-tikka-new.jpg",
    desc: "Freshly baked classic Chicken Tikka pizza with smoky tikka chunks and melted cheese.",
    variants: [
      { label: "Small", price: 300 },
      { label: "Medium", price: 500 },
      { label: "Large", price: 800 }
    ]
  },
  {
    id: "pizza-fajita-supreme",
    cat: "pizza",
    catLabel: "Pizza",
    name: "Chicken Fajita, Supreme & A1 Special",
    img: "assets/pizza-fajita-new.jpg",
    desc: "Select Chicken Fajita (R), Supreme (L), A1 Special (L), or Lazania/Peproni.",
    variants: [
      { label: "Fajita (M)", price: 500, img: "assets/pizza-fajita-new.jpg", cutout: false },
      { label: "Supreme (L)", price: 1200, img: "assets/pizza-supreme-new.jpg", cutout: false },
      { label: "A1 Special (L)", price: 1200, img: "assets/pizza-a1-special-new.jpg", cutout: false }
    ]
  },
  {
    id: "pizza-royal-kabab",
    cat: "pizza",
    catLabel: "Pizza",
    name: "Royal Kabab & Malai Boti Pizza",
    img: "assets/user-royal-kabab.png",
    cutout: true,
    desc: "Large Royal Kabab or creamy Chicken Malai Boti topped with rich sauces.",
    variants: [
      { label: "Royal Kabab (L)", price: 1100, img: "assets/user-royal-kabab.png", cutout: true },
      { label: "Malai Boti (L)", price: 1100, img: "assets/pizza-malai-boti.jpg", cutout: false }
    ]
  },
  {
    id: "pizza-crust-special",
    cat: "pizza",
    catLabel: "Pizza",
    name: "Crown & Stuff Crust Pizza",
    img: "assets/hero-pizza-cutout.png",
    cutout: true,
    desc: "Signature Crown Crust or Stuff Crust loaded with premium chicken toppings.",
    variants: [
      { label: "Crown Crust", price: 1100, img: "assets/hero-pizza-cutout.png", cutout: true },
      { label: "Stuff Crust", price: 1100, img: "assets/pizza-stuff-crust.jpg", cutout: false }
    ]
  },

  // 4 Best-Selling Burgers (exact prices from menu card)
  { id: "burger-patty", cat: "burgers", catLabel: "Burgers", name: "Patty Burger", price: 250, img: "assets/user-patty-burger.png", cutout: true, desc: "Classic juicy patty burger with crisp lettuce, tomato, cheese and signature sauce." },
  { id: "burger-zinger", cat: "burgers", catLabel: "Burgers", name: "Zinger Burger", price: 320, img: "assets/hero-burger-cutout.png", cutout: true, desc: "Crunchy golden zinger fillet with creamy mayo, cheddar cheese and fresh greens." },
  { id: "burger-boti", cat: "burgers", catLabel: "Burgers", name: "Chicken Boti Burger", price: 340, img: "assets/user-boti-burger.jpg", desc: "Spiced grilled chicken boti layered with melted cheese and sauce." },
  {
    id: "burger-signature",
    cat: "burgers",
    catLabel: "Burgers",
    name: "Chief / Tower / Mighty Burger",
    img: "assets/zinger-burger.jpg",
    desc: "Our bigger, bolder signature burgers built for serious cravings.",
    variants: [
      { label: "Chief", price: 400 },
      { label: "Tower", price: 500 },
      { label: "Mighty", price: 580 }
    ]
  },

  // 1 Combined Hot Wings & Crispy Chicken Card
  {
    id: "crispy-wings-combo",
    cat: "chicken",
    catLabel: "Wings & Chicken",
    name: "Hot Wings & Crispy Chicken",
    img: "assets/hero-wings-cutout.png",
    cutout: true,
    desc: "Crispy fried chicken pieces, spicy hot wings, and golden nuggets.",
    variants: [
      { label: "1 Pc Chicken", price: 250 },
      { label: "2 Pcs Chicken", price: 440 },
      { label: "3 Pcs Chicken", price: 660 },
      { label: "4 Pcs Chicken", price: 880 },
      { label: "5 Hot Wings", price: 380 },
      { label: "10 Hot Wings", price: 700 },
      { label: "5 Nuggets", price: 270 },
      { label: "10 Nuggets", price: 500 }
    ]
  },

  // Shawarma & Wraps (exact prices from menu card)
  {
    id: "shawarma-special",
    cat: "shawarma",
    catLabel: "Shawarma",
    name: "Special Shawarma",
    img: "assets/user-chicken-shawarma.png",
    cutout: true,
    desc: "Freshly grilled chicken, zinger, cheese and platter shawarma options.",
    variants: [
      { label: "Chicken", price: 250 },
      { label: "Chicken Cheese", price: 300 },
      { label: "Zinger", price: 350 },
      { label: "Zinger Cheese", price: 400 },
      { label: "Platter", price: 600 }
    ]
  },
  {
    id: "wraps-special",
    cat: "shawarma",
    catLabel: "Wraps",
    name: "Chicken & Crispy Wraps",
    img: "assets/user-wrap.jpg",
    desc: "Toasted tortilla wraps packed with tender chicken, cheese and sauces.",
    variants: [
      { label: "Chicken Cheese", price: 400 },
      { label: "Crispy Chicken", price: 500 }
    ]
  },

  // 2 Separate Sandwiches (exact Just Sandwich & With Meal prices from menu card)
  {
    id: "sandwich-chicken",
    cat: "more",
    catLabel: "Sandwiches",
    name: "Chicken Sandwich (Fajita / Tikka)",
    img: "assets/user-chicken-sandwich.jpg",
    desc: "Toasted Fajita or Tikka Chicken sandwich — choose just sandwich or meal with fries & drink.",
    variants: [
      { label: "Fajita / Tikka", price: 400 },
      { label: "With Meal", price: 600 }
    ]
  },
  {
    id: "sandwich-club",
    cat: "more",
    catLabel: "Sandwiches",
    name: "Club Sandwich",
    img: "assets/user-club-sandwich.jpeg",
    desc: "Triple-layer toasted Chicken Club sandwich — choose just sandwich or meal.",
    variants: [
      { label: "Club Sandwich", price: 450 },
      { label: "With Meal", price: 650 }
    ]
  },

  // Fries & Pasta (exact Half/Full & Regular/Large/Family prices from menu card)
  {
    id: "fries-all",
    cat: "fries",
    catLabel: "Fries & Sides",
    name: "Crispy & Loaded Fries",
    img: "assets/user-fries.jpg",
    desc: "Golden salted fries, creamy loaded fries and crispy loaded fries.",
    variants: [
      { label: "Regular", price: 200 },
      { label: "Large", price: 300 },
      { label: "Family", price: 400 },
      { label: "Creamy (Half)", price: 500 },
      { label: "Creamy (Full)", price: 700 },
      { label: "Crispy (Half)", price: 500 },
      { label: "Crispy (Full)", price: 700 }
    ]
  },
  {
    id: "more-pasta",
    cat: "more",
    catLabel: "Pasta",
    name: "Crunchy Chicken & Creamy Pasta",
    img: "assets/user-pasta.jpg",
    desc: "Crunchy Chicken Pasta or Creamy Pasta baked fresh to order.",
    variants: [
      { label: "Crunchy (Half)", price: 500 },
      { label: "Crunchy (Full)", price: 700 },
      { label: "Creamy (Half)", price: 500 },
      { label: "Creamy (Full)", price: 700 }
    ]
  },

  // 2 Separate Drinks (updated prices & sizes)
  {
    id: "drink-coke",
    cat: "more",
    catLabel: "Drinks",
    name: "Cola Next / Soft Drinks",
    img: "assets/user-cola-next.jpg",
    contain: true,
    bgColor: "#D60B32",
    desc: "Chilled Cola Next and refreshing soft drinks served cold with your meal.",
    variants: [
      { label: "Reg. Drink", price: 80 },
      { label: "Half Ltr.", price: 100 },
      { label: "1 Ltr.", price: 150 },
      { label: "1.5 Ltr.", price: 200 }
    ]
  },
  {
    id: "drink-water",
    cat: "more",
    catLabel: "Drinks",
    name: "Bottled Mineral Water",
    img: "assets/user-mineral-water.jpg",
    desc: "Pure chilled New Spring bottled mineral water.",
    variants: [
      { label: "Half Ltr.", price: 60 },
      { label: "1.5 Ltr.", price: 100 }
    ]
  },
  {
    id: "family-deal-crown-crust",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Crown Crust",
    price: 2200,
    img: "assets/family-deal-2200.jpg",
    poster: true,
    bgColor: "#C40507",
    desc: "1 L Crown Crust Pizza, 10 Pc Hot Wings, 1 L Fries & 1 Cold Drink 1.5 Ltr."
  },
  {
    id: "family-deal-fajita-zinger",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Fajita & Zingers",
    price: 1800,
    img: "assets/family-deal-1800.jpg",
    poster: true,
    bgColor: "#FCF3E3",
    desc: "1 L Chicken Fajita Pizza, 2 Zinger Burgers, 1 Fries (R) & 1 Cold Drink 1.5 Ltr."
  },
  {
    id: "family-deal-malai-boti",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Malai Boti",
    price: 2000,
    img: "assets/family-deal-2000.jpg",
    poster: true,
    bgColor: "#F6A600",
    desc: "1 L Malai Boti Pizza, 1 Malai Club Sandwich, 1 Malai Boti Cheese Wrap & 1 Cold Drink 1.5 Ltr."
  }
];

const DEALS_CATALOG = {
  student: [
    {
      id: "deal-st-1",
      label: "Student Deal",
      name: "Student Deal 1",
      price: 470,
      img: "assets/deal-drop-student-470.jpg",
      posterMedia: true,
      bgColor: "#241911",
      desc: "Value combo deal made for student cravings.",
      items: ["1 Zinger Burger", "1 Fries (R)", "1 Reg. Drink"]
    },
    {
      id: "deal-st-2",
      label: "Student Deal",
      name: "Student Deal 2",
      price: 900,
      img: "assets/combo-st-2.jpg",
      desc: "Bigger student meal combo for friends.",
      items: ["1 Zinger Burger", "1 Small Pizza (R)", "1 Fries (R)", "1 Drink 500ml"]
    },
    {
      id: "deal-st-3",
      label: "Student Deal",
      name: "Student Deal 3",
      price: 1250,
      img: "assets/combo-st-3.jpg",
      desc: "Sharing student combo packed with favourites.",
      items: ["1 Zinger Burger", "1 Small Pizza (R)", "2 Chicken Pcs", "1 Fries (R)", "1 Drink 500ml"]
    },
    {
      id: "deal-st-4",
      label: "Student Deal",
      name: "Student Deal 4",
      price: 1900,
      img: "assets/combo-st-4.jpg",
      desc: "Mega student group combo feast.",
      items: ["2 Zinger Burgers", "2 Small Pizzas (R)", "1 Fries (R)", "5 Hot Wings", "1 Drink 1.5 Ltr"]
    }
  ],
  a1special: [
    {
      id: "deal-a1-1",
      label: "A1 Special",
      name: "A1 Deal 1",
      price: 1650,
      img: "assets/combo-a1-1.jpg",
      desc: "A1 Bite signature family & friends special combo.",
      items: ["1 Crown Crust (M)", "1 Malai Boti (M)", "1 Drink 1.5 Ltr"]
    },
    {
      id: "deal-a1-2",
      label: "A1 Special",
      name: "A1 Deal 2",
      price: 1700,
      img: "assets/combo-a1-2.jpg",
      desc: "Specially prepared A1 combo deal.",
      items: ["1 Crown Crust (M)", "2 Zinger Burgers", "1 Fries (R)", "1 Drink 1.5 Ltr"]
    },
    {
      id: "deal-a1-3",
      label: "A1 Special",
      name: "A1 Deal 3",
      price: 1800,
      img: "assets/combo-a1-3.jpg",
      desc: "Great value A1 signature meal deal.",
      items: ["2 Zinger Burgers", "2 Boti Burgers", "2 Fries (R)", "1 Drink 1.5 Ltr"]
    },
    {
      id: "deal-a1-4",
      label: "A1 Special",
      name: "A1 Deal 4",
      price: 1900,
      img: "assets/deal-big-bite-combo-1900.jpg",
      posterMedia: true,
      bgColor: "#D12E00",
      desc: "Generous A1 Bite special combo feast.",
      items: ["2 Chicken Shawarmas", "3 Zinger Burgers", "2 Fries (R)", "1 Drink 1.5 Ltr"]
    },
    {
      id: "deal-a1-5",
      label: "A1 Special",
      name: "A1 Deal 5",
      price: 1850,
      img: "assets/deal-crunch-bite-1850.jpg",
      posterMedia: true,
      bgColor: "#B71C04",
      desc: "Packed A1 Bite favourites combo.",
      items: ["1 Royal Kabab (M)", "2 Chicken Pcs", "2 Zinger Burgers", "1 Drink 1.5 Ltr"]
    },
    {
      id: "deal-a1-6",
      label: "A1 Special",
      name: "A1 Deal 6",
      price: 2200,
      img: "assets/deal-ultimate-pizza-2200.jpg",
      posterMedia: true,
      bgColor: "#3D4442",
      desc: "Grand A1 Bite feast for family gatherings.",
      items: ["1 Royal Kabab (M)", "1 Malai Boti (M)", "1 Fajita (M)", "1 Drink 1.5 Ltr"]
    }
  ],
  crispy: [
    {
      id: "deal-cr-1",
      label: "Crispy Deal",
      name: "Crispy Deal 1",
      price: 1190,
      img: "assets/combo-cr-1.jpg",
      desc: "Crispy chicken & fast-food combo deal.",
      items: ["2 Zinger Burgers", "5 Hot Wings", "1 Reg Fries", "1 Half Drink"]
    },
    {
      id: "deal-cr-2",
      label: "Crispy Deal",
      name: "Crispy Deal 2",
      price: 1250,
      img: "assets/combo-cr-2.jpg",
      desc: "Golden crispy favourites combo.",
      items: ["1 Zinger Burger", "1 Zinger Wrap", "5 Hot Wings", "1 Reg Fries", "1 Half Drink"]
    },
    {
      id: "deal-cr-3",
      label: "Crispy Deal",
      name: "Crispy Deal 3",
      price: 1450,
      img: "assets/deal-drop-combo-1450.jpg",
      posterMedia: true,
      bgColor: "#1A120E",
      desc: "Extra-crispy combo meal for sharing.",
      items: ["1 Zinger Burger", "2 Small Pizzas (R)", "2 Chicken Pcs", "1 Reg Fries", "1 Half Drink"]
    },
    {
      id: "deal-cr-4",
      label: "Crispy Deal",
      name: "Crispy Deal 4",
      price: 1590,
      img: "assets/deal-drop-feast-1590.jpg",
      posterMedia: true,
      bgColor: "#2D231B",
      desc: "Loaded crispy platter combo.",
      items: ["2 Small Pizzas (R)", "5 Hot Wings", "1 Half Pasta", "1 Half Drink"]
    },
    {
      id: "deal-cr-5",
      label: "Crispy Deal",
      name: "Crispy Deal 5",
      price: 1990,
      img: "assets/combo-cr-5.jpg",
      desc: "Family-friendly crispy deal feast.",
      items: ["1 Medium Pizza (R)", "2 Zinger Burgers", "5 Hot Wings", "1 Reg Fries", "1 1.5 Ltr Drink"]
    },
    {
      id: "deal-cr-6",
      label: "Crispy Deal",
      name: "Crispy Deal 6",
      price: 2490,
      img: "assets/combo-cr-6.jpg",
      desc: "Party-sized crispy chicken & favourites.",
      items: ["1 Medium Pizza (R)", "1 Small Pizza (R)", "2 Zinger Burgers", "3 Chicken Pcs", "1 Reg Fries", "1 1.5 Ltr Drink"]
    },
    {
      id: "deal-cr-7",
      label: "Crispy Deal",
      name: "Crispy Deal 7",
      price: 2690,
      img: "assets/combo-cr-7.jpg",
      desc: "Mega crispy gathering combo.",
      items: ["5 Chicken Pcs", "10 Hot Wings", "10 Nuggets", "1 Large Fries", "1 1.5 Ltr Drink"]
    },
    {
      id: "deal-cr-8",
      label: "Crispy Deal",
      name: "Crispy Deal 8",
      price: 3190,
      img: "assets/deal-drop-feast-3190.jpg",
      posterMedia: true,
      bgColor: "#FAF7F2",
      desc: "Ultimate Crispy Deal 8 super feast.",
      items: ["1 Large Pizza (R)", "1 Large Pasta", "2 Zinger Burgers", "3 Chicken Pcs", "1 Large Fries", "1 1.5 Ltr Drink"]
    }
  ],
  fourinone: [
    {
      id: "deal-4in1-sh",
      label: "4-in-1 Offer",
      name: "4 Chicken Shawarma",
      price: 900,
      img: "assets/combo-4in1-sh.jpg",
      desc: "Includes 4 freshly grilled Chicken Shawarmas.",
      items: ["4 × Chicken Shawarmas", "Fresh Garlic & Chili Sauces"]
    },
    {
      id: "deal-4in1-zg",
      label: "4-in-1 Offer",
      name: "4 Zinger Burgers",
      price: 1200,
      img: "assets/combo-4in1-zg.jpg",
      desc: "Includes 4 crispy Zinger Burgers.",
      items: ["4 × Crispy Zinger Burgers", "Fresh Lettuce & Mayo"]
    },
    {
      id: "deal-4in1-bt",
      label: "4-in-1 Offer",
      name: "4 Boti Burgers",
      price: 1260,
      img: "assets/combo-4in1-bt.jpg",
      desc: "Includes 4 flavourful Chicken Boti Burgers.",
      items: ["4 × Chicken Boti Burgers", "Signature Cheese & Sauce"]
    },
    {
      id: "deal-4in1-ch",
      label: "4-in-1 Offer",
      name: "4 Chief Burgers",
      price: 1500,
      img: "assets/zinger-burger.jpg",
      desc: "Includes 4 loaded Chief Burgers.",
      items: ["4 × Loaded Chief Burgers", "Rich Sauce & Veggies"]
    }
  ]
};

const POSTER_DEALS = [
  {
    id: "poster-wednesday-1500",
    cat: "daily",
    catLabel: "Wednesday Deal",
    name: "Wednesday Deal of the Day",
    price: 1500,
    img: "assets/deal-wednesday-1500.jpg",
    bgColor: "#2C0327",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Zinger Roll", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-tuesday-1500",
    cat: "daily",
    catLabel: "Tuesday Deal",
    name: "Tuesday Deal of the Day",
    price: 1500,
    img: "assets/deal-tuesday-1500.jpg",
    bgColor: "#1B0407",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Ch. Chapli Kabab Burger", "1 Chicken Chest Piece", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-sunday-1450",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day",
    price: 1450,
    img: "assets/deal-sunday-1450.jpg",
    bgColor: "#2C0B5A",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Zinger Roll", "1 Pc Chicken Drumstick", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-wednesday-1100",
    cat: "daily",
    catLabel: "Wednesday Deal",
    name: "Wednesday Special Deal",
    price: 1100,
    img: "assets/deal-wednesday-1100.jpg",
    bgColor: "#332200",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-wednesday-1850",
    cat: "daily",
    catLabel: "Wednesday Mega",
    name: "Wednesday Mega Deal of the Day",
    price: 1850,
    img: "assets/deal-wednesday-1850.jpg",
    bgColor: "#2A063B",
    items: ["1 Small Pizza", "1 Zinger Burger", "2 Pc Leg Broast", "1 Half Pizza Fries", "1 Dinner Roll", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-double-trouble-950",
    cat: "daily",
    catLabel: "Special Deal",
    name: "Double Trouble Burger Deal",
    price: 950,
    img: "assets/deal-double-trouble-950.jpg",
    bgColor: "#191A1D",
    items: ["2 Zinger Burgers", "Fries", "2 Drinks (345 ml)"]
  },
  {
    id: "poster-special-offer-2-1200",
    cat: "daily",
    catLabel: "Special Offer",
    name: "Special Offer — Deal 2",
    price: 1200,
    img: "assets/deal-special-offer-2-1200.jpg",
    bgColor: "#FFF9EE",
    items: ["1 Zinger Burger", "1 Chief Burger", "1 Patty Burger", "1 Half Fries", "1 Drink Half"]
  },
  {
    id: "poster-crown-crust-1100",
    cat: "daily",
    catLabel: "Special Offer",
    name: "Large Crown Crust Pizza Offer",
    price: 1100,
    img: "assets/deal-crown-crust-1100.jpg",
    bgColor: "#191A1D",
    items: ["1 Large Crown Crust Pizza (Special Offer)"]
  },
  {
    id: "poster-special-1850",
    cat: "daily",
    catLabel: "Special Deal",
    name: "Twin Large Pizza Special Deal",
    price: 1850,
    img: "assets/deal-special-1850.jpg",
    bgColor: "#FBF7EE",
    items: ["1 L Crown Crust Pizza", "1 L Chicken Fajita Pizza"]
  },
  {
    id: "poster-family-1800",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Fajita & Zingers",
    price: 1800,
    img: "assets/family-deal-1800.jpg",
    bgColor: "#FCF3E3",
    items: ["1 L Chicken Fajita Pizza", "2 Zinger Burgers", "1 Fries (R)", "1 Cold Drink 1.5 Ltr"]
  },
  {
    id: "poster-family-2000-malai",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Malai Boti",
    price: 2000,
    img: "assets/deal-family-2000-malai.jpg",
    bgColor: "#F6A600",
    items: ["1 L Malai Boti Pizza", "1 Malai Club Sandwich", "1 Malai Boti Cheese Wrap", "1 Cold Drink 1.5 Ltr"]
  },
  {
    id: "poster-family-2200",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Crown Crust",
    price: 2200,
    img: "assets/family-deal-2200.jpg",
    bgColor: "#C40507",
    items: ["1 L Crown Crust Pizza", "10 Pc Hot Wings", "1 L Fries", "1 Cold Drink 1.5 Ltr"]
  },
  {
    id: "poster-family-2300",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — A1 Special",
    price: 2300,
    img: "assets/deal-family-2300.jpg",
    bgColor: "#EA6A00",
    items: ["1 L A1 Special Crust", "1 Crispy Wrap Roll", "10 Pc Nuggets", "1 L Fries", "1 Cold Drink 1.5 Ltr"]
  },
  {
    id: "poster-family-2-2500",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 — Deal 2 (4 Medium Pizzas)",
    price: 2500,
    img: "assets/deal-family-2-2500.jpg",
    bgColor: "#A7060C",
    items: ["1 M Tikka Pizza", "1 M Fajita Pizza", "1 M Crown Crust Pizza", "1 M Hot & Spicy Pizza", "2 Soft Drinks 1 Ltr"]
  },
  {
    id: "poster-family-4000-red",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — 4 Large Pizza Feast",
    price: 4000,
    img: "assets/deal-family-4000-red.jpg",
    bgColor: "#BA090B",
    items: ["1 L Chicken Fajita Pizza", "1 L Lasagna Pizza", "1 L Royal Kabab Pizza", "1 L Chicken Tikka Pizza", "2 Soft Drinks 1.5 Ltr"]
  },
  {
    id: "poster-family-4000-cream",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Party Pizza Edition",
    price: 4000,
    img: "assets/deal-family-4000-cream.jpg",
    bgColor: "#FAF4E4",
    items: ["1 L Chicken Fajita Pizza", "1 L Lasagna Pizza", "1 L Royal Kabab Pizza", "1 L Chicken Tikka Pizza", "2 Soft Drinks 1.5 Ltr"]
  },
  {
    id: "poster-family-4500",
    cat: "family",
    catLabel: "Family 4 in 1",
    name: "Family 4 in 1 Deal — Royal Gathering",
    price: 4500,
    img: "assets/deal-family-4500.jpg",
    bgColor: "#1D1B22",
    items: ["1 L A1 Special Pizza", "1 L Crown Crust Pizza", "1 L Malai Boti Pizza", "1 L Chicken Fajita Pizza", "2 Soft Drinks 1.5 Ltr"]
  },
  {
    id: "poster-friday-1400",
    cat: "daily",
    catLabel: "Friday Deal",
    name: "Friday Deal of the Day — Broast Feast",
    price: 1400,
    img: "assets/deal-friday-1400.jpg",
    bgColor: "#0E2D16",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Qtr Chest Broast", "1 Dinner Roll", "1 Coleslaw", "With Fries"]
  },
  {
    id: "poster-saturday-1350",
    cat: "daily",
    catLabel: "Saturday Deal",
    name: "Saturday Deal of the Day — Double Burger",
    price: 1350,
    img: "assets/deal-saturday-1350.jpg",
    bgColor: "#5E2302",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Patty Burger", "1 Chicken Chest Piece", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-friday-1100-wings2",
    cat: "daily",
    catLabel: "Friday Deal",
    name: "Friday Deal of the Day — Value Combo",
    price: 1100,
    img: "assets/deal-friday-1100-wings2.jpg",
    bgColor: "#F5B800",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "With Fries", "2 Reg Cola Next"]
  },
  {
    id: "poster-sunday-1350-qeema",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day — Qeema Roll Combo",
    price: 1350,
    img: "assets/deal-sunday-1350-qeema.jpg",
    bgColor: "#48039B",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Chicken Qeema Roll", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-pizza-trio-1600",
    cat: "family",
    catLabel: "Pizza Trio Deal",
    name: "A1 Bite Pizza Trio (S + M + L)",
    price: 1600,
    img: "assets/deal-pizza-trio-1600.jpg",
    bgColor: "#0E2D16",
    items: ["1 Small Pizza", "1 Medium Pizza", "1 Large Pizza", "1 L Cola Next"]
  },
  {
    id: "poster-friday-1100-broast",
    cat: "daily",
    catLabel: "Friday Deal",
    name: "Friday Deal of the Day — Chest Broast",
    price: 1100,
    img: "assets/deal-friday-1100-broast.jpg",
    bgColor: "#141414",
    items: ["1 Small Pizza", "1 Qtr Chest Broast", "1 Zinger Burger", "1 Dinner Roll & Coleslaw", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-sunday-1250-zingers",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day — 3 Zingers",
    price: 1250,
    img: "assets/deal-sunday-1250-zingers.jpg",
    bgColor: "#4D0206",
    items: ["3 Zinger Burgers", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-110-family-2499",
    cat: "family",
    catLabel: "Big Family Deal",
    name: "Deal 110 — Big Family Deal",
    price: 2499,
    img: "assets/deal-110-family-2499.jpg",
    bgColor: "#240238",
    items: ["1 Large Pizza", "4 Zinger Burgers", "2 Fries", "1.5 L Cola Next"]
  },
  {
    id: "poster-saturday-1250",
    cat: "daily",
    catLabel: "Saturday Deal",
    name: "Saturday Deal of the Day — Classic",
    price: 1250,
    img: "assets/deal-saturday-1250.jpg",
    bgColor: "#041664",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Patty Burger", "1 Chicken Chest Piece", "With Fries"]
  },
  {
    id: "poster-wednesday-1500-wings",
    cat: "daily",
    catLabel: "Wednesday Deal",
    name: "Wednesday Deal of the Day — Crispy Wings",
    price: 1500,
    img: "assets/deal-wednesday-1500-wings.jpg",
    bgColor: "#7E4800",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Mayo Zinger Roll", "3 Pcs Crispy Wings", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-tuesday-1100",
    cat: "daily",
    catLabel: "Tuesday Deal",
    name: "Tuesday Deal of the Day — Drumstick",
    price: 1100,
    img: "assets/deal-tuesday-1100.jpg",
    bgColor: "#041E6B",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Pc Chicken Drumstick", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-large-pizza-800",
    cat: "daily",
    catLabel: "Special Offer",
    name: "Large Pizza Special Offer",
    price: 800,
    img: "assets/deal-large-pizza-800.jpg",
    bgColor: "#141414",
    items: ["1 Large Pizza (Special Offer)"]
  },
  {
    id: "poster-saturday-1450",
    cat: "daily",
    catLabel: "Saturday Deal",
    name: "Saturday Deal of the Day — 2 Zingers & Wings",
    price: 1450,
    img: "assets/deal-saturday-1450.jpg",
    bgColor: "#3A0104",
    items: ["1 Small Pizza", "2 Zinger Burgers", "2 Pcs Crispy Chicken Wings", "Served With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-sunday-1400-qeema",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day — Special Feast",
    price: 1400,
    img: "assets/deal-sunday-1400-qeema.jpg",
    bgColor: "#040846",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Chicken Qeema Roll", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-malai-boti-1100",
    cat: "daily",
    catLabel: "Special Offer",
    name: "Malai Boti Large Pizza Offer",
    price: 1100,
    img: "assets/deal-malai-boti-1100.jpg",
    bgColor: "#26282A",
    items: ["1 Large Malai Boti Pizza (Was Rs. 1,400)"]
  },
  {
    id: "poster-thursday-1200",
    cat: "daily",
    catLabel: "Thursday Deal",
    name: "Thursday Deal of the Day — 3 Zingers",
    price: 1200,
    img: "assets/deal-thursday-1200.jpg",
    bgColor: "#530464",
    items: ["3 Zinger Burgers", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-sunday-1600",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day — Pizza Fries Feast",
    price: 1600,
    img: "assets/deal-sunday-1600.jpg",
    bgColor: "#330221",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Pizza Fries (Half)", "1 Pcs Chicken Drumstick", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-thursday-1300",
    cat: "daily",
    catLabel: "Thursday Deal",
    name: "Thursday Deal of the Day — Masala Fries & Drumsticks",
    price: 1300,
    img: "assets/deal-thursday-1300.jpg",
    bgColor: "#270405",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Half Masala Fries", "2 Pc Chicken Drumsticks", "1 Half L Cola Next"]
  },
  {
    id: "poster-tuesday-1100-red",
    cat: "daily",
    catLabel: "Tuesday Deal",
    name: "Tuesday Deal of the Day — Classic Broast",
    price: 1100,
    img: "assets/deal-tuesday-1100-red.jpg",
    bgColor: "#8A0505",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Pc Chicken Drumstick", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-saturday-1500",
    cat: "daily",
    catLabel: "Saturday Deal",
    name: "Saturday Deal of the Day — Chapli Kabab & Zinger",
    price: 1500,
    img: "assets/deal-saturday-1500.jpg",
    bgColor: "#A66A12",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chapli Kabab Burger", "1 Crispy Chest Piece", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-friday-1500",
    cat: "daily",
    catLabel: "Friday Deal",
    name: "Friday Deal of the Day — Mega Broast",
    price: 1500,
    img: "assets/deal-friday-1500.jpg",
    bgColor: "#042E0B",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Qtr Chest Broast", "1 Dinner Roll", "1 Coleslaw", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-tuesday-1100-white",
    cat: "daily",
    catLabel: "Tuesday Deal",
    name: "Tuesday Deal of the Day — 1 L Cola Combo",
    price: 1100,
    img: "assets/deal-tuesday-1100-white.jpg",
    bgColor: "#E4E4E4",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Pc Chicken Drumstick", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-wednesday-1450",
    cat: "daily",
    catLabel: "Wednesday Deal",
    name: "Wednesday Deal of the Day — Mayo Roll & Wings",
    price: 1450,
    img: "assets/deal-wednesday-1450.jpg",
    bgColor: "#06043A",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Zinger Mayo Roll", "3 Pcs Crispy Wings", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-sunday-1350-zingers",
    cat: "daily",
    catLabel: "Sunday Deal",
    name: "Sunday Deal of the Day — Double Zinger",
    price: 1350,
    img: "assets/deal-sunday-1350-zingers.jpg",
    bgColor: "#630203",
    items: ["1 Small Pizza", "2 Zinger Burgers", "1 Pc Drumsticks", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-saturday-1100",
    cat: "daily",
    catLabel: "Saturday Deal",
    name: "Saturday Deal of the Day — 2 Small Pizzas",
    price: 1100,
    img: "assets/deal-saturday-1100.jpg",
    bgColor: "#530205",
    items: ["2 Small Pizzas", "1 Zinger Burger", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-tuesday-1100-dark",
    cat: "daily",
    catLabel: "Tuesday Deal",
    name: "Tuesday Deal of the Day — Midnight Special",
    price: 1100,
    img: "assets/deal-tuesday-1100-dark.jpg",
    bgColor: "#0B0B0D",
    items: ["1 Small Pizza", "1 Zinger Burger", "1 Chicken Chest Piece", "1 Pcs Chicken Drumstick", "With Fries", "1 Half L Cola Next"]
  },
  {
    id: "poster-family-burgers-shawarma-2000",
    cat: "family",
    catLabel: "Family Combo",
    name: "A1 Bite Family Mega Combo (Burgers & Shawarma)",
    price: 2000,
    img: "assets/deal-family-burgers-shawarma-2000.jpg",
    bgColor: "#140404",
    items: ["2 Boti Burgers", "2 Zinger Burgers", "2 Chicken Shawarmas", "Fries", "Drink 1.5 L"]
  },
  {
    id: "poster-monday-1700",
    cat: "daily",
    catLabel: "Monday Deal",
    name: "Monday Deal of the Day — Full Feast",
    price: 1700,
    img: "assets/deal-monday-1700.jpg",
    bgColor: "#1E0505",
    items: ["1 Small Pizza", "1 Qtr Leg Broast", "1 Zinger Burger", "1 Zinger Roll", "1 Dinner Roll", "1 Coleslaw", "With Fries", "1 L Cola Next"]
  },
  {
    id: "poster-takeaway-850",
    cat: "daily",
    catLabel: "Take Away Deal",
    name: "Take Away Double Crunch Deal",
    price: 850,
    img: "assets/deal-takeaway-850.jpg",
    bgColor: "#1D0A06",
    items: ["2 Crispy Zinger Burgers", "Fries", "Cola Next Drink"]
  },
  {
    id: "poster-mega-crown-1700",
    cat: "daily",
    catLabel: "Mega Deal",
    name: "Mega Deal of the Day — Crown Crust & 2 Zingers",
    price: 1700,
    img: "assets/deal-mega-crown-1700.jpg",
    bgColor: "#2C2E2B",
    items: ["1 Crown Crust Pizza", "2 Zinger Burgers", "1 Large Fries", "1 Drink"]
  },
  {
    id: "poster-crown-crust-l-1100",
    cat: "daily",
    catLabel: "Special Offer",
    name: "Crown Crust Pizza (L) Special Offer",
    price: 1100,
    img: "assets/deal-crown-crust-l-1100.jpg",
    bgColor: "#2A2B26",
    items: ["1 Large Crown Crust Pizza (Was Rs. 1,400)"]
  },
  {
    id: "poster-fries-pasta-1250",
    cat: "daily",
    catLabel: "Fries & Pasta",
    name: "Loaded Fries & Pasta Combo",
    price: 1250,
    img: "assets/deal-fries-pasta-1250.jpg",
    bgColor: "#460103",
    items: ["Full Creamy Loaded Fries", "Pasta (Half)", "500 ml Drink"]
  },
  {
    id: "poster-shawarma-combo-400",
    cat: "daily",
    catLabel: "Quick Combo",
    name: "Shawarma, Fries & Drink Combo",
    price: 400,
    img: "assets/deal-shawarma-combo-400.jpg",
    bgColor: "#541111",
    items: ["1 Chicken Shawarma", "Fries", "345 ml Drink"]
  },
  {
    id: "poster-club-sandwich-600",
    cat: "daily",
    catLabel: "Best Value Combo",
    name: "Club Sandwich Best Value Combo",
    price: 600,
    img: "assets/deal-club-sandwich-600.jpg",
    bgColor: "#0B0B0D",
    items: ["1 Club Sandwich", "Fries", "Drink (R)"]
  },
  {
    id: "poster-4-shawarma-1500",
    cat: "family",
    catLabel: "Group Deal",
    name: "4 Chicken Shawarma & Nuggets Combo",
    price: 1500,
    img: "assets/deal-4-shawarma-1500.jpg",
    bgColor: "#FAECD9",
    items: ["4 Chicken Shawarmas", "5 Nuggets", "Fries", "1.5 L Drink"]
  },
  {
    id: "poster-pizza-trio-1750",
    cat: "family",
    catLabel: "Pizza Trio",
    name: "3-Pizza Flavour Trio (L + M + S)",
    price: 1750,
    img: "assets/deal-pizza-trio-1750.jpg",
    bgColor: "#BA4F00",
    items: ["1 Large Tikka Pizza", "1 Medium Fajita Pizza", "1 Small Hot & Spicy Pizza", "1.5 L Cola Next"]
  },
  {
    id: "poster-pizza-combo-1650",
    cat: "family",
    catLabel: "Pizza Combo",
    name: "Pizza Combo! (Tikka L + Fajita M)",
    price: 1650,
    img: "assets/deal-pizza-combo-1650.jpg",
    bgColor: "#48140C",
    items: ["1 Large Tikka Pizza", "1 Medium Fajita Pizza", "Fries", "1.5 L Drink"]
  },
  {
    id: "poster-best-pizzas-1950",
    cat: "family",
    catLabel: "Today Best Deal",
    name: "Twin Large Pizzas (Malai Boti + Fajita)",
    price: 1950,
    img: "assets/deal-best-pizzas-1950.jpg",
    bgColor: "#F29C0F",
    items: ["1 L Malai Boti Pizza", "1 L Fajita Pizza", "1.5 L Drink"]
  },
  {
    id: "poster-big-bite-combo-1900",
    cat: "family",
    catLabel: "Big Bite Combo",
    name: "Big Bite Combo (3 Zingers + 2 Shawarma)",
    price: 1900,
    img: "assets/deal-big-bite-combo-1900.jpg",
    bgColor: "#D12E00",
    items: ["3 Zinger Burgers", "2 Chicken Shawarmas", "2 Fries", "1 Drink 1.5 L"]
  },
  {
    id: "poster-burger-feast-1650",
    cat: "family",
    catLabel: "Burger Deal",
    name: "4-Burger Deal (2 Zingers + 2 Boti)",
    price: 1650,
    img: "assets/deal-burger-feast-1650.jpg",
    bgColor: "#750205",
    items: ["2 Zinger Burgers", "2 Boti Burgers", "2 Fries", "1 Drink 1.5 L"]
  },
  {
    id: "poster-mega-pizzas-1650",
    cat: "family",
    catLabel: "Mega Deal",
    name: "Twin Medium Pizzas (Malai Boti + Crown Crust)",
    price: 1650,
    img: "assets/deal-mega-pizzas-1650.jpg",
    bgColor: "#211E1D",
    items: ["1 Malai Boti Pizza (M)", "1 Crown Crust Pizza (M)", "1 Drink 1.5 L"]
  },
  {
    id: "poster-crunch-bite-1850",
    cat: "family",
    catLabel: "Crunch Bite & Sip",
    name: "Crunch Bite & Sip Family Deal",
    price: 1850,
    img: "assets/deal-crunch-bite-1850.jpg",
    bgColor: "#B71C04",
    items: ["1 Royal Kabab Pizza", "2 Zinger Burgers", "2 Chicken Pcs", "1 Drink 1.5 L"]
  },
  {
    id: "poster-ultimate-pizza-2200",
    cat: "family",
    catLabel: "Ultimate Deal",
    name: "The Ultimate 3-Medium Pizza Deal",
    price: 2200,
    img: "assets/deal-ultimate-pizza-2200.jpg",
    bgColor: "#3D4442",
    items: ["1 Malai Boti Pizza (M)", "1 Chicken Fajita (M)", "1 Royal Kabab Pizza (M)", "1 Drink 1.5 L"]
  },
  {
    id: "poster-classic-pizza-sizes",
    cat: "daily",
    catLabel: "Pizza Size Offer",
    name: "Classic Pizza Special Sizes",
    price: 300,
    img: "assets/deal-classic-pizza-sizes.jpg",
    bgColor: "#141414",
    items: ["Small Pizza — Rs. 300", "Medium Pizza — Rs. 500", "Large Pizza — Rs. 800"],
    variants: [
      { label: "Small", price: 300 },
      { label: "Medium", price: 500 },
      { label: "Large", price: 800 }
    ]
  }
];

const DROPDOWN_DEALS = [
  {
    id: "drop-student-1250",
    catLabel: "Student Deal 3",
    name: "Student Deal 3 — Pizza & 2 Chicken Pc",
    price: 1250,
    img: "assets/deal-drop-student-1250.jpg",
    bgColor: "#B30404",
    items: ["1 Zinger Burger", "1 Small Pizza", "2 Chicken Pc", "1 Fries", "1 Drink 500 ml"]
  },
  {
    id: "drop-student-470",
    catLabel: "Student Deal 1",
    name: "Student Deal 1 — Zinger Combo",
    price: 470,
    img: "assets/deal-drop-student-470.jpg",
    bgColor: "#241911",
    items: ["1 Zinger Burger", "1 Fries", "1 Drink"]
  },
  {
    id: "drop-crispy-1190",
    catLabel: "Crispy Deal 1",
    name: "Crispy Deal 1 — 2 Zingers & 5 Wings",
    price: 1190,
    img: "assets/deal-drop-crispy-1190.jpg",
    bgColor: "#F2B613",
    items: ["2 Zinger Burgers", "5 Hot Wings", "1 Fries", "1 Drink 500 ml"]
  },
  {
    id: "drop-mega-1900",
    catLabel: "Mega Deal",
    name: "Mega Deal — 2 Zingers & 2 Small Pizzas",
    price: 1900,
    img: "assets/deal-drop-mega-1900.jpg",
    bgColor: "#1B1B1B",
    items: ["2 Zinger Burgers", "2 Small Pizza", "5 Hot Wings", "1 Fries", "1 Drink 1.5L"]
  },
  {
    id: "drop-wrap-1250",
    catLabel: "Crispy Deal 2",
    name: "Wrap Up Your Hunger — Zinger & Wrap",
    price: 1250,
    img: "assets/deal-drop-wrap-1250.jpg",
    bgColor: "#1F2625",
    items: ["1 Zinger Burger", "1 Zinger Wrap", "5 Hot Wings", "1 R Fries", "1 Drink 500 ml"]
  },
  {
    id: "drop-combo-1450",
    catLabel: "Crispy Deal 3",
    name: "Combo Deal — Zinger, 2 Pizzas & 2 Chicken Pc",
    price: 1450,
    img: "assets/deal-drop-combo-1450.jpg",
    bgColor: "#1A120E",
    items: ["1 Zinger Burger", "2 Small Pizza", "2 Chicken Pc", "1 Fries R", "1 Drink 500 ml"]
  },
  {
    id: "drop-cravings-470",
    catLabel: "Cravings Combo",
    name: "Cravings Combo — Burger, Fries & Drink",
    price: 470,
    img: "assets/deal-drop-cravings-470.jpg",
    bgColor: "#1D1F21",
    items: ["1 Burger", "1 Reg Drink", "1 Reg Fries"]
  },
  {
    id: "drop-stuffed-2250",
    catLabel: "Twin Crust Deal",
    name: "Large Stuffed Crust & Malai Boti Deal",
    price: 2250,
    img: "assets/deal-drop-stuffed-2250.jpg",
    bgColor: "#0D0D0F",
    items: ["1 Large Stuffed Crust Pizza", "1 L Malai Boti Pizza", "1.5 L Drink"]
  },
  {
    id: "drop-pizza-fries",
    catLabel: "Loaded Fries",
    name: "Loaded Pizza Fries Special",
    price: 500,
    img: "assets/deal-drop-pizza-fries.jpg",
    bgColor: "#E5A10B",
    items: ["Half Plate — Rs. 500", "Full Plate — Rs. 700"],
    variants: [
      { label: "Half", price: 500 },
      { label: "Full", price: 700 }
    ]
  },
  {
    id: "drop-crunch-2690",
    catLabel: "Mega Crunch",
    name: "Mega Crunch Combo — Family Feast",
    price: 2690,
    img: "assets/deal-drop-crunch-2690.jpg",
    bgColor: "#F25C05",
    items: ["5 Chicken Pcs", "10 Hot Wings", "10 Nuggets", "1 Large Fries", "1 Drink 1.5 L"]
  },
  {
    id: "drop-feast-3190",
    catLabel: "Crispy Deal 8",
    name: "Family Special Feast — Large Pizza & Pasta",
    price: 3190,
    img: "assets/deal-drop-feast-3190.jpg",
    bgColor: "#FAF7F2",
    items: ["1 Large Pizza", "1 Larger Pasta", "2 Zinger Burgers", "3 Chicken Pcs", "1 Large Fries", "1 Drink 1.5 L"]
  },
  {
    id: "drop-combo-2490",
    catLabel: "Crispy Deal 6",
    name: "Pizza & Zinger Party Deal",
    price: 2490,
    img: "assets/deal-drop-combo-2490.jpg",
    bgColor: "#222426",
    items: ["1 Medium Pizza", "1 Small Pizza", "2 Zinger Burgers", "3 Chicken Pcs", "1 Fries (R)", "1 Drink 1.5 L"]
  },
  {
    id: "drop-family-1900",
    catLabel: "Family Deal",
    name: "Family Deal — 2 Zingers, 2 Pizzas & Wings",
    price: 1900,
    img: "assets/deal-drop-family-1900.jpg",
    bgColor: "#AE0505",
    items: ["2 Zinger Burgers", "2 Small Pizzas", "1 Fries", "5 Hot Wings", "1 Drink 1.5 L"]
  },
  {
    id: "drop-student-900",
    catLabel: "Student Deal 2",
    name: "Student Deal 2 — Zinger & Small Pizza",
    price: 900,
    img: "assets/deal-drop-student-900.jpg",
    bgColor: "#231B13",
    items: ["1 Zinger Burger", "1 Small Pizza (R)", "1 Fries", "1 Drink 500 ml"]
  },
  {
    id: "drop-feast-1590",
    catLabel: "Family Feast",
    name: "Family Feast Deal — Pasta, Pizzas & Wings",
    price: 1590,
    img: "assets/deal-drop-feast-1590.jpg",
    bgColor: "#2D231B",
    items: ["Half Pasta", "2 Small Pizza", "5 Hot Wings", "1 Drink 500 ml"]
  },
  {
    id: "drop-big-bites-999",
    catLabel: "Big Bites",
    name: "Big Bites Deal — 2 Zingers & 5 Hot Wings",
    price: 999,
    img: "assets/deal-drop-big-bites-999.jpg",
    bgColor: "#3D0103",
    items: ["2 Zinger Burgers", "5 Hot Wings", "1 Reg Drink"]
  },
  {
    id: "drop-nuggets-500",
    catLabel: "Kids & Snacks",
    name: "Nuggets, Fries & Mango Juice Combo",
    price: 500,
    img: "assets/deal-drop-nuggets-500.jpg",
    bgColor: "#141414",
    items: ["5 Nuggets", "1 Reg Fries", "1 Fruit Drink"]
  },
  {
    id: "drop-royal-pizza-sizes",
    catLabel: "Royal Pizza",
    name: "The Royal Pizza Special Sizes",
    price: 600,
    img: "assets/deal-drop-royal-pizza-sizes.jpg",
    bgColor: "#9B1D00",
    items: ["Small — Rs. 600", "Medium — Rs. 800", "Large — Rs. 1,100"],
    variants: [
      { label: "Small", price: 600 },
      { label: "Medium", price: 800 },
      { label: "Large", price: 1100 }
    ]
  },
  {
    id: "drop-mighty-580",
    catLabel: "Signature Burger",
    name: "Mighty Burger Special",
    price: 580,
    img: "assets/deal-drop-mighty-580.jpg",
    bgColor: "#0D0D0D",
    items: ["1 Double Crispy Mighty Zinger Burger"]
  },
  {
    id: "drop-2person-1450",
    catLabel: "2 Person Deal",
    name: "2 Person Deal — 2 Small Pizzas & Zinger",
    price: 1450,
    img: "assets/deal-drop-2person-1450.jpg",
    bgColor: "#BA2002",
    items: ["1 Zinger Burger", "2 Small Pizzas", "2 Chicken Pcs", "1 Reg Fries", "1 Half L Drink"]
  },
  {
    id: "drop-special-family-2500",
    catLabel: "Special Family Deal",
    name: "Special Family Deal — 4 Zingers & 2 Loaded Fries",
    price: 2500,
    img: "assets/deal-drop-special-family-2500.jpg",
    bgColor: "#222426",
    items: ["4 Zinger Burgers", "2 Loaded Fries (Half)", "1.5 L Drink"]
  },
  {
    id: "drop-4zingers-pizza-2200",
    catLabel: "Family Deal",
    name: "Family Combo — 4 Zingers & Large Pizza",
    price: 2200,
    img: "assets/deal-drop-4zingers-pizza-2200.jpg",
    bgColor: "#1D1E20",
    items: ["4 Zinger Burgers", "1 Large Pizza", "1.5 L Drink"]
  },
  {
    id: "drop-3zingers-1100",
    catLabel: "Group Burger Deal",
    name: "3 Zinger Burgers & 3 Drinks",
    price: 1100,
    img: "assets/deal-drop-3zingers-1100.jpg",
    bgColor: "#48021A",
    items: ["3 Zinger Burgers", "3 Regular Drinks"]
  },
  {
    id: "drop-wings-pizza-850",
    catLabel: "Snack Feast",
    name: "Small Pizza, 5 Hot Wings & 2 Drinks",
    price: 850,
    img: "assets/deal-drop-wings-pizza-850.jpg",
    bgColor: "#430114",
    items: ["1 Small Pizza", "5 Hot Wings", "2 Regular Drinks"]
  },
  {
    id: "drop-tuesday-1650",
    catLabel: "Tuesday Offer",
    name: "Tuesday Offer — 5 Zinger Burgers & 1.5L Drink",
    price: 1650,
    img: "assets/deal-drop-tuesday-1650.jpg",
    bgColor: "#283931",
    items: ["5 Zinger Burgers", "1.5 Ltr Drink"]
  },
  {
    id: "drop-choice-pizzas-1250",
    catLabel: "Choice Pizza Deal",
    name: "1 Large + 1 Small Pizza (Your Choice Flavour)",
    price: 1250,
    img: "assets/deal-drop-choice-pizzas-1250.jpg",
    bgColor: "#1C1C1C",
    items: ["1 Large Pizza (Choice Flavour)", "1 Small Pizza", "1 Ltr Drink"]
  },
  {
    id: "drop-8zingers-2500",
    catLabel: "Mega Family Deal",
    name: "Mega Family Deal — 8 Zinger Burgers & 1.5L Coke",
    price: 2500,
    img: "assets/deal-drop-8zingers-2500.jpg",
    bgColor: "#4B170E",
    items: ["8 Zinger Burgers", "1.5 Ltr Coke"]
  },
  {
    id: "drop-fried-chicken-pcs",
    catLabel: "Crispy Fried Chicken",
    name: "Crispy Fried Chicken Piece Offers",
    price: 250,
    img: "assets/deal-drop-fried-chicken-pcs.jpg",
    bgColor: "#FAF6EE",
    items: ["1 Piece — Rs. 250", "2 Pieces — Rs. 440", "3 Pieces — Rs. 660", "4 Pieces — Rs. 880"],
    variants: [
      { label: "1 Piece", price: 250 },
      { label: "2 Pieces", price: 440 },
      { label: "3 Pieces", price: 660 },
      { label: "4 Pieces", price: 880 }
    ]
  },
  {
    id: "drop-cheese-rolls-1350",
    catLabel: "Rolls & Wings Deal",
    name: "4 Cheese Rolls, 5 Spicy Hot Wings & Fries",
    price: 1350,
    img: "assets/deal-drop-cheese-rolls-1350.jpg",
    bgColor: "#48021D",
    items: ["4 Cheese Rolls", "5 Spicy Hot Wings", "1 Fries", "2 Drinks"]
  },
  {
    id: "drop-bigger-bites-999",
    catLabel: "Bigger Bites",
    name: "Bigger Bites Smaller Price Deal",
    price: 999,
    img: "assets/deal-drop-bigger-bites-999.jpg",
    bgColor: "#2C0A02",
    items: ["1 Zinger Burger", "1 Small Pizza (Supreme, Fajita, Tikka or Mughlai)", "5 Nuggets", "500 ml Drink"]
  },
  {
    id: "drop-2zingers-2pc-1200",
    catLabel: "Combo Deal",
    name: "2 Zingers, 2 Chicken Pc & 2 Drinks",
    price: 1200,
    img: "assets/deal-drop-2zingers-2pc-1200.jpg",
    bgColor: "#141414",
    items: ["2 Zinger Burgers", "2 Chicken Pc", "2 Reg Drinks"]
  },
  {
    id: "drop-kabab-pizza-sizes",
    catLabel: "Kabab Pizza",
    name: "Kabab Pizza Special Sizes",
    price: 600,
    img: "assets/deal-drop-kabab-pizza-sizes.jpg",
    bgColor: "#5C1B02",
    items: ["Small Kabab Pizza — Rs. 600", "Medium Kabab Pizza — Rs. 800", "Large Kabab Pizza — Rs. 1,100"],
    variants: [
      { label: "Small", price: 600 },
      { label: "Medium", price: 800 },
      { label: "Large", price: 1100 }
    ]
  },
  {
    id: "drop-malai-boti-1100",
    catLabel: "Special Pizza",
    name: "Malai Boti Pizza (Large)",
    price: 1100,
    img: "assets/deal-drop-malai-boti-1100.jpg",
    bgColor: "#B3100A",
    items: ["1 Large Malai Boti Pizza"]
  },
  {
    id: "drop-10wings-700",
    catLabel: "Crispy Wings",
    name: "Crispy Chicken Hot Wings (10 Pcs)",
    price: 700,
    img: "assets/deal-drop-10wings-700.jpg",
    bgColor: "#2B0B03",
    items: ["10 Pcs Crispy Chicken Wings", "Dipping Sauce"]
  },
  {
    id: "drop-loaded-treat",
    catLabel: "Loaded Treat",
    name: "The Loaded Treat Crispy Bite",
    price: 500,
    img: "assets/deal-drop-loaded-treat.jpg",
    bgColor: "#E8BA06",
    items: ["Half Tray — Rs. 500", "Full Tray — Rs. 700"],
    variants: [
      { label: "Half", price: 500 },
      { label: "Full", price: 700 }
    ]
  },
  {
    id: "drop-3zingers-999",
    catLabel: "Three Zingers",
    name: "Three Zingers One Deal!",
    price: 999,
    img: "assets/deal-drop-3zingers-999.jpg",
    bgColor: "#3D1103",
    items: ["3 Zinger Burgers", "500 ml Drink"]
  },
  {
    id: "drop-crispy-1140",
    catLabel: "Crispy Deal",
    name: "Crispy Deal — 2 Zingers, Fries & 5 Wings",
    price: 1140,
    img: "assets/deal-drop-crispy-1140.jpg",
    bgColor: "#141414",
    items: ["2 Zinger Burgers", "1 Reg Fries", "5 Hot Wings", "1 Half L Drink"]
  },
  {
    id: "drop-3burgers-750",
    catLabel: "Unbeatable Deal",
    name: "3 Crispy Burgers Special Deal",
    price: 750,
    img: "assets/deal-drop-3burgers-750.jpg",
    bgColor: "#380D03",
    items: ["3 Crispy Zinger Burgers (Was Rs. 870)"]
  },
  {
    id: "drop-1chicken-250",
    catLabel: "Crispy Snack",
    name: "Crispy Fried Chicken — 1 Piece",
    price: 250,
    img: "assets/deal-drop-1chicken-250.jpg",
    bgColor: "#329699",
    items: ["1 Crispy Fried Chicken Piece"]
  }
];

const REVIEWS = [
  {
    heading: "Delicious Food!",
    quote: "\"The food was delicious and the menu had so many options. Definitely worth trying!\"",
    author: "A1 Bite Customer",
    tag: "Verified Food Lover",
    img: "assets/chef-kitchen.jpg"
  },
  {
    heading: "Loved the Pizza",
    quote: "\"The pizza was really enjoyable. Loved the taste and the variety of flavours.\"",
    author: "A1 Bite Customer",
    tag: "Pizza Fan",
    img: "assets/customer-portrait.jpg"
  },
  {
    heading: "Great Value Deals",
    quote: "\"The combo deals are a great option when ordering food with friends and family.\"",
    author: "A1 Bite Customer",
    tag: "Combo Deals Customer",
    img: "assets/combo-feast.jpg"
  }
];

/* --------------------------------------------------------------------------
   2. STATE (Shared Cart Across Pages via localStorage)
   -------------------------------------------------------------------------- */
const CART_STORAGE_KEY = "a1bite_cart_v1";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota / private mode issues
  }
}

let cart = loadCart();
let activeDealCat = "student";
let activePosterCat = "all";
let activeMenuCat = "all";
let selectedPizzaSize = PIZZA_SIZES[1]; // Default: Medium Pizza (Rs. 500)
let selectedPizzaFlavour = PIZZA_FLAVOURS[0].name; // Default: Chicken Tikka
let pizzaPreviewMode = "size"; // Tracks whether user last clicked size or flavour for matching photo
let selectedVariants = {
  "pizza-tikka": 1,
  "pizza-fajita-supreme": 0,
  "pizza-royal-kabab": 0,
  "pizza-crust-special": 0,
  "burger-signature": 2,
  "crispy-wings-combo": 4,
  "shawarma-special": 0,
  "wraps-special": 0,
  "sandwich-chicken": 0,
  "sandwich-club": 0,
  "fries-all": 0,
  "more-pasta": 0,
  "drink-coke": 0,
  "drink-water": 0,
  "poster-classic-pizza-sizes": 0,
  "drop-pizza-fries": 0,
  "drop-royal-pizza-sizes": 0,
  "drop-fried-chicken-pcs": 0,
  "drop-kabab-pizza-sizes": 0,
  "drop-loaded-treat": 0
};
let activeReviewIdx = 0;

/* --------------------------------------------------------------------------
   3. HELPERS & CART OPERATIONS
   -------------------------------------------------------------------------- */
function formatRs(amount) {
  return "Rs. " + Number(amount).toLocaleString("en-PK");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function addToCart(item) {
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderDeals();
  renderPosterDeals();
  renderDropdownDeals();
  renderMenuItems();
  showToast(`Added "${item.name}" to your cart!`);
}

function updateQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
  renderDeals();
  renderPosterDeals();
  renderDropdownDeals();
  renderMenuItems();
}

function getCartQty(id) {
  const found = cart.find((c) => c.id === id);
  return found ? found.qty : 0;
}

function getCartTotals() {
  return cart.reduce(
    (acc, item) => {
      acc.count += item.qty;
      acc.subtotal += item.price * item.qty;
      return acc;
    },
    { count: 0, subtotal: 0 }
  );
}

function updateCartUI() {
  const { count, subtotal } = getCartTotals();
  document.getElementById("navCartCount").textContent = count;
  document.querySelectorAll(".inline-cart-count").forEach((el) => {
    el.textContent = count;
  });

  // Mobile sticky cart bar
  const stickyBar = document.getElementById("mobileStickyCart");
  document.getElementById("stickyCartCount").textContent = `${count} ${count === 1 ? "Item" : "Items"}`;
  document.getElementById("stickyCartTotal").textContent = formatRs(subtotal);
  if (count > 0) {
    stickyBar.classList.add("visible");
    stickyBar.setAttribute("aria-hidden", "false");
  } else {
    stickyBar.classList.remove("visible");
    stickyBar.setAttribute("aria-hidden", "true");
  }

  // Cart drawer progress & subtotal
  const pct = Math.min(100, Math.round((subtotal / MIN_ORDER_RS) * 100));
  document.getElementById("cartProgressFill").style.width = `${pct}%`;
  const progText = document.getElementById("cartProgressText");
  if (subtotal === 0) {
    progText.textContent = "Add items worth Rs. 500 to reach minimum delivery order.";
  } else if (subtotal < MIN_ORDER_RS) {
    progText.textContent = `Add ${formatRs(MIN_ORDER_RS - subtotal)} more to reach the Rs. 500 minimum delivery order.`;
  } else {
    progText.textContent = "Minimum Rs. 500 delivery order reached! Ready to checkout.";
  }

  document.getElementById("cartSubtotal").textContent = formatRs(subtotal);

  // Render cart rows
  const list = document.getElementById("cartItemsList");
  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <strong>Your cart is empty</strong>
        <p>Explore our pizzas, burgers, shawarma, crispy chicken and combo deals to add items.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <div class="cart-row-info">
          <strong>${item.name}</strong>
          <small>${formatRs(item.price)} each • Subtotal ${formatRs(item.price * item.qty)}</small>
        </div>
        <div class="cart-row-controls">
          <button type="button" class="cart-mini-btn" data-cart-dec="${item.id}" aria-label="Decrease quantity">−</button>
          <span><strong>${item.qty}</strong></span>
          <button type="button" class="cart-mini-btn" data-cart-inc="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   4. RENDERERS (Marquee, Pizza Builder, Deals, Menu, Reviews)
   -------------------------------------------------------------------------- */
function renderCategories() {
  const track = document.getElementById("categoryMarqueeTrack");
  const quickPills = document.getElementById("categoryQuickPills");
  if (!track || !quickPills) return;

  const cardHTML = (cat) => `
    <div class="category-tile" data-jump-cat="${cat.tabTarget || cat.id}" role="button" tabindex="0">
      <div class="category-tile-box ${cat.cutout ? "tile-box-cutout" : ""}">
        <img src="${cat.img}" alt="${cat.name}" class="${cat.cutout ? "cutout-contain" : ""}" loading="lazy" />
      </div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
    </div>
  `;

  // Duplicate twice for seamless infinite CSS marquee loop
  const itemsMarkup = CATEGORIES.map(cardHTML).join("");
  track.innerHTML = itemsMarkup + itemsMarkup;

  quickPills.innerHTML = CATEGORIES.map(
    (cat) => `
    <button type="button" class="quick-cat-pill" data-jump-cat="${cat.tabTarget || cat.id}">
      ${cat.name}
    </button>
  `
  ).join("");
}

function renderPizzaBuilder() {
  const sizeWrap = document.getElementById("pizzaSizePills");
  if (!sizeWrap) return;

  sizeWrap.innerHTML = PIZZA_SIZES.map(
    (sz) => `
    <button type="button" class="option-pill ${sz.id === selectedPizzaSize.id ? "active" : ""}" data-pizza-size="${sz.id}">
      ${sz.name} (${formatRs(sz.price)})
    </button>
  `
  ).join("");

  const builderImg = document.querySelector(".pizza-builder-visual img");
  const builderVisual = document.querySelector(".pizza-builder-visual");
  if (builderImg) {
    builderImg.src = selectedPizzaSize.img;
    builderImg.alt = selectedPizzaSize.name;
    const isCutoutPreview = Boolean(selectedPizzaSize.cutout);
    builderImg.classList.toggle("cutout-contain", isCutoutPreview);
    if (builderVisual) builderVisual.classList.toggle("builder-cutout-bg", isCutoutPreview);
  }

  document.getElementById("builderSelectionSummary").textContent = selectedPizzaSize.name;
  document.getElementById("builderLivePrice").textContent = formatRs(selectedPizzaSize.price);
  document.getElementById("builderPriceDisplay").textContent = formatRs(selectedPizzaSize.price);
}

function renderDeals() {
  const grid = document.getElementById("dealsGrid");
  if (!grid) return;
  const deals = DEALS_CATALOG[activeDealCat] || [];

  grid.innerHTML = deals
    .map((deal) => {
      const qty = getCartQty(deal.id);
      const actionHTML =
        qty > 0
          ? `<div class="qty-control">
               <button type="button" class="qty-btn" data-dec-id="${deal.id}">−</button>
               <span>${qty} in Cart</span>
               <button type="button" class="qty-btn" data-inc-id="${deal.id}">+</button>
             </div>`
          : `<button type="button" class="add-btn add-btn-crimson" data-add-deal="${deal.id}">
               <span>Add Deal to Cart</span>
               <span>+</span>
             </button>`;

      return `
        <article class="deal-item-card" tabindex="0">
          ${
            deal.img
              ? `<div class="deal-card-media ${deal.posterMedia ? "deal-card-media-contain" : ""}" ${deal.bgColor ? `style="background:${deal.bgColor};"` : ""}>
                   <img src="${deal.img}" alt="${deal.name}" loading="lazy" />
                 </div>`
              : ""
          }
          <div class="deal-card-body">
            <div>
              <span class="deal-cat-label">${deal.label}</span>
              <div class="deal-card-top">
                <h4>${deal.name}</h4>
                <span class="deal-price-tag">${formatRs(deal.price)}</span>
              </div>
              <p class="deal-item-desc">${deal.desc}</p>
              <span class="deal-hover-hint">Hover / Tap to see included items ↓</span>
              <div class="deal-items-reveal">
                <ul class="deal-items-list">
                  ${(deal.items || []).map((it) => `<li>${it}</li>`).join("")}
                </ul>
              </div>
            </div>
            <div class="card-action-row">${actionHTML}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPosterCardList(deals) {
  return deals
    .map((deal) => {
      let price = deal.price;
      let cartId = deal.id;
      let variantHTML = "";

      if (deal.variants) {
        const vIdx = selectedVariants[deal.id] || 0;
        const chosen = deal.variants[vIdx];
        price = chosen.price;
        cartId = `${deal.id}-${chosen.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        variantHTML = `
          <div class="variant-pills">
            ${deal.variants
              .map(
                (v, idx) => `
              <button type="button" class="variant-pill ${idx === vIdx ? "active" : ""}" data-poster-variant="${deal.id}" data-variant-idx="${idx}">
                ${v.label} • ${formatRs(v.price)}
              </button>
            `
              )
              .join("")}
          </div>
        `;
      }

      const qty = getCartQty(cartId);
      const actionHTML =
        qty > 0
          ? `<div class="qty-control poster-qty-control">
               <button type="button" class="qty-btn" data-dec-id="${cartId}">−</button>
               <span>${qty} in Cart</span>
               <button type="button" class="qty-btn" data-inc-id="${cartId}">+</button>
             </div>`
          : `<button type="button" class="add-btn add-btn-crimson" data-add-poster="${deal.id}">
               <span>Add Deal to Cart</span>
               <span>+</span>
             </button>`;

      return `
        <article class="poster-deal-card">
          <div class="poster-deal-media" style="background:${deal.bgColor || "#1D0508"};">
            <img src="${deal.img}" alt="${deal.name}" loading="lazy" />
          </div>
          <div class="poster-deal-body">
            <div>
              <span class="deal-cat-label">${deal.catLabel}</span>
              <div class="poster-deal-top">
                <h3>${deal.name}</h3>
                <span class="poster-deal-price">${formatRs(price)}</span>
              </div>
              <ul class="poster-deal-items">
                ${deal.items.map((it) => `<li>${it}</li>`).join("")}
              </ul>
              ${variantHTML}
            </div>
            <div class="card-action-row">${actionHTML}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPosterDeals() {
  const grid = document.getElementById("posterDealsGrid");
  if (!grid) return;

  const filtered =
    activePosterCat === "all"
      ? POSTER_DEALS
      : POSTER_DEALS.filter((deal) => deal.cat === activePosterCat);

  grid.innerHTML = renderPosterCardList(filtered);
}

function renderDropdownDeals() {
  const grid = document.getElementById("moreDealsGrid");
  if (!grid) return;
  grid.innerHTML = renderPosterCardList(DROPDOWN_DEALS);
}

function renderMenuItems() {
  const builderPanel = document.getElementById("pizzaBuilderPanel");
  const grid = document.getElementById("menuCardsGrid");
  if (!grid) return;

  if (builderPanel) {
    builderPanel.style.display = activeMenuCat === "all" || activeMenuCat === "pizza" ? "grid" : "none";
  }

  const filtered = activeMenuCat === "all" ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.cat === activeMenuCat);

  grid.innerHTML = filtered
    .map((item) => {
      let price = item.price;
      let cartId = item.id;
      let cartName = item.name;
      let cardImg = item.img;
      let isCutout = Boolean(item.cutout);
      let variantHTML = "";

      if (item.variants) {
        const vIdx = selectedVariants[item.id] || 0;
        const chosen = item.variants[vIdx];
        price = chosen.price;
        if (chosen.img) {
          cardImg = chosen.img;
          isCutout = Boolean(chosen.cutout);
        }
        cartId = `${item.id}-${chosen.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        cartName = `${item.name} (${chosen.label})`;
        variantHTML = `
          <div class="variant-pills">
            ${item.variants
              .map(
                (v, idx) => `
              <button type="button" class="variant-pill ${idx === vIdx ? "active" : ""}" data-variant-item="${item.id}" data-variant-idx="${idx}">
                ${v.label} • ${formatRs(v.price)}
              </button>
            `
              )
              .join("")}
          </div>
        `;
      }

      let actionHTML = "";
      if (price === null) {
        const waMsg = encodeURIComponent(`Assalam-o-Alaikum A1 Bite Pizza! Please share price & order details for: ${item.name}`);
        actionHTML = `<a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="wa-ask-btn">Ask Price / Order on WhatsApp →</a>`;
      } else {
        const qty = getCartQty(cartId);
        actionHTML =
          qty > 0
            ? `<div class="qty-control">
                 <button type="button" class="qty-btn" data-dec-id="${cartId}">−</button>
                 <span>${qty} in Cart</span>
                 <button type="button" class="qty-btn" data-inc-id="${cartId}">+</button>
               </div>`
            : `<button type="button" class="add-btn" data-add-menu="${item.id}">
                 <span>Add to Cart</span>
                 <span>+</span>
               </button>`;
      }

      return `
        <article class="menu-card">
          <div class="menu-card-img ${isCutout ? "card-img-cutout" : ""} ${item.poster ? "card-img-poster" : ""}" ${item.bgColor ? `style="background:${item.bgColor};"` : ""}>
            <img src="${cardImg}" alt="${item.name}" class="${isCutout ? "cutout-contain" : item.poster ? "poster-contain" : item.contain ? "drink-contain" : ""}" loading="lazy" />
            <span class="menu-card-cat">${item.catLabel}</span>
          </div>
          <div class="menu-card-body">
            <div>
              <div class="menu-card-top">
                <h3 class="menu-card-title">${item.name}</h3>
                <span class="menu-card-price">${price !== null ? formatRs(price) : "Ask Price"}</span>
              </div>
              <p class="menu-card-desc">${item.desc}</p>
              ${variantHTML}
            </div>
            <div class="card-action-row">${actionHTML}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderReviews() {
  const track = document.getElementById("reviewsMarqueeTrack");
  if (!track) return;

  const cardsMarkup = REVIEWS.map(
    (rev) => `
    <article class="review-marquee-card">
      <div class="review-marquee-portrait">
        <img src="${rev.img}" alt="${rev.heading}" loading="lazy" />
      </div>
      <div class="review-marquee-body">
        <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
        <h3 class="review-heading">${rev.heading}</h3>
        <blockquote class="review-quote">${rev.quote}</blockquote>
        <div class="review-author">
          <strong>${rev.author}</strong>
          <span>${rev.tag}</span>
        </div>
      </div>
    </article>
  `
  ).join("");

  // Duplicate cleanly twice per half for wide screens -> seamless continuous LTR marquee
  const halfSet = cardsMarkup + cardsMarkup;
  track.innerHTML = halfSet + halfSet;
}

/* --------------------------------------------------------------------------
   5. CART DRAWER & WHATSAPP CHECKOUT
   -------------------------------------------------------------------------- */
function openCart() {
  document.getElementById("cartBackdrop").classList.add("open");
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.getElementById("cartBackdrop").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
}

function buildWhatsAppOrderText(name, phone, address, notes) {
  const { subtotal } = getCartTotals();
  const lines = [
    "🍕 *NEW ORDER – A1 BITE PIZZA*",
    "──────────────────────",
    "*Order Items:*"
  ];

  cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${item.name} × ${item.qty} = ${formatRs(item.price * item.qty)}`);
  });

  lines.push("──────────────────────");
  lines.push(`*Items Subtotal:* ${formatRs(subtotal)}`);
  lines.push("*Delivery Charges:* Rs. 50–100");
  if (subtotal < MIN_ORDER_RS) {
    lines.push(`_Note: Below minimum order (${formatRs(MIN_ORDER_RS)})_`);
  }
  lines.push("──────────────────────");
  lines.push(`*Customer Name:* ${name || "Not provided"}`);
  lines.push(`*Phone:* ${phone || "Not provided"}`);
  lines.push(`*Delivery Address:* ${address || "Not provided"}`);
  if (notes) lines.push(`*Notes:* ${notes}`);

  return lines.join("\n");
}

/* --------------------------------------------------------------------------
   6. EVENT LISTENERS & SCROLL ANIMATIONS
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const urlDealCat = params.get("cat");
  if (urlDealCat && DEALS_CATALOG[urlDealCat]) {
    activeDealCat = urlDealCat;
    document.querySelectorAll(".deal-tab").forEach((t) => {
      const match = t.dataset.dealCat === urlDealCat;
      t.classList.toggle("active", match);
      t.setAttribute("aria-selected", String(match));
    });
  }

  renderCategories();
  renderPizzaBuilder();
  renderPosterDeals();
  renderDropdownDeals();
  renderDeals();
  renderMenuItems();
  renderReviews();
  updateCartUI();

  // Header scroll state
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  });

  // Mobile Nav Drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Cart Drawer Triggers
  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.querySelectorAll(".open-cart-trigger").forEach((btn) => btn.addEventListener("click", openCart));
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);

  // Deals Dropdown Toggle (Exclusive 15 Combo Posters)
  const moreDealsToggle = document.getElementById("moreDealsToggle");
  const moreDealsBox = document.getElementById("moreDealsBox");
  const moreDealsPanel = document.getElementById("moreDealsPanel");
  const moreDealsLabel = document.getElementById("moreDealsToggleLabel");
  if (moreDealsToggle && moreDealsBox && moreDealsPanel) {
    moreDealsToggle.addEventListener("click", () => {
      const isOpen = moreDealsBox.classList.toggle("open");
      moreDealsToggle.setAttribute("aria-expanded", String(isOpen));
      moreDealsPanel.setAttribute("aria-hidden", String(!isOpen));
      if (moreDealsLabel) {
        moreDealsLabel.textContent = isOpen ? "Hide 39 Deals" : "View All 39 Deals";
      }
    });
  }

  // Add Custom Pizza from Builder
  const addCustomPizzaBtn = document.getElementById("addCustomPizzaBtn");
  if (addCustomPizzaBtn) {
    addCustomPizzaBtn.addEventListener("click", () => {
      const id = `pizza-${selectedPizzaSize.id}`;
      addToCart({
        id,
        name: selectedPizzaSize.name,
        price: selectedPizzaSize.price
      });
    });
  }

  // Delegated Clicks (Categories, Pizza Builder, Deals, Menu, Cart)
  document.addEventListener("click", (e) => {
    // Tap deal card on touch/mobile to toggle included items
    const dealCard = e.target.closest(".deal-item-card");
    if (dealCard && !e.target.closest("button")) {
      dealCard.classList.toggle("expanded");
      return;
    }

    // Jump from Category Marquee / Quick Pills to Menu Filter
    const jumpCat = e.target.closest("[data-jump-cat]");
    if (jumpCat) {
      const cat = jumpCat.dataset.jumpCat;
      activeMenuCat = cat;
      document.querySelectorAll(".menu-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.menuCat === cat);
      });
      renderMenuItems();
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Jump from Bento Deal Card to Deals Explorer Tab
    const jumpDeal = e.target.closest("[data-jump-deal]");
    if (jumpDeal) {
      const cat = jumpDeal.dataset.jumpDeal;
      activeDealCat = cat;
      document.querySelectorAll(".deal-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.dealCat === cat);
      });
      renderDeals();
      document.getElementById("dealsExplorer").scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    // Deal Tab Click
    const dealTab = e.target.closest(".deal-tab");
    if (dealTab) {
      activeDealCat = dealTab.dataset.dealCat;
      document.querySelectorAll(".deal-tab").forEach((t) => t.classList.toggle("active", t === dealTab));
      renderDeals();
      return;
    }

    // Poster Deal Filter Tab Click
    const posterTab = e.target.closest(".poster-tab");
    if (posterTab) {
      activePosterCat = posterTab.dataset.posterCat;
      document.querySelectorAll(".poster-tab").forEach((t) => t.classList.toggle("active", t === posterTab));
      renderPosterDeals();
      return;
    }

    // Poster Deal Variant Pill Click
    const posterVarPill = e.target.closest("[data-poster-variant]");
    if (posterVarPill) {
      selectedVariants[posterVarPill.dataset.posterVariant] = Number(posterVarPill.dataset.variantIdx);
      renderPosterDeals();
      renderDropdownDeals();
      return;
    }

    // Add Poster Deal to Cart
    const addPosterBtn = e.target.closest("[data-add-poster]");
    if (addPosterBtn) {
      const deal = [...POSTER_DEALS, ...DROPDOWN_DEALS].find((d) => d.id === addPosterBtn.dataset.addPoster);
      if (deal) {
        if (deal.variants) {
          const chosen = deal.variants[selectedVariants[deal.id] || 0];
          addToCart({
            id: `${deal.id}-${chosen.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            name: `${deal.name} (${chosen.label})`,
            price: chosen.price
          });
        } else {
          addToCart({ id: deal.id, name: deal.name, price: deal.price });
        }
      }
      return;
    }

    // Menu Category Tab Click
    const menuTab = e.target.closest(".menu-tab");
    if (menuTab) {
      activeMenuCat = menuTab.dataset.menuCat;
      document.querySelectorAll(".menu-tab").forEach((t) => t.classList.toggle("active", t === menuTab));
      renderMenuItems();
      return;
    }

    // Pizza Size Selector
    const sizePill = e.target.closest("[data-pizza-size]");
    if (sizePill) {
      selectedPizzaSize = PIZZA_SIZES.find((s) => s.id === sizePill.dataset.pizzaSize) || PIZZA_SIZES[0];
      pizzaPreviewMode = "size";
      renderPizzaBuilder();
      if (activeMenuCat === "pizza") renderMenuItems();
      return;
    }

    // Pizza Flavour Selector
    const flavourPill = e.target.closest("[data-pizza-flavour]");
    if (flavourPill) {
      selectedPizzaFlavour = flavourPill.dataset.pizzaFlavour;
      pizzaPreviewMode = "flavour";
      renderPizzaBuilder();
      if (activeMenuCat === "pizza") renderMenuItems();
      return;
    }

    // Quick-add Pizza card
    const quickPizza = e.target.closest("[data-quick-pizza]");
    if (quickPizza) {
      const sz = PIZZA_SIZES.find((s) => s.id === quickPizza.dataset.quickPizza);
      if (sz) {
        addToCart({
          id: `pizza-${sz.id}-${selectedPizzaFlavour.toLowerCase().replace(/\s+/g, "-")}`,
          name: `${sz.name} (${selectedPizzaFlavour})`,
          price: sz.price
        });
      }
      return;
    }

    // Variant Pill on Loaded Fries
    const varPill = e.target.closest("[data-variant-item]");
    if (varPill) {
      selectedVariants[varPill.dataset.variantItem] = Number(varPill.dataset.variantIdx);
      renderMenuItems();
      return;
    }

    // Add Deal to Cart
    const addDealBtn = e.target.closest("[data-add-deal]");
    if (addDealBtn) {
      const allDeals = Object.values(DEALS_CATALOG).flat();
      const deal = allDeals.find((d) => d.id === addDealBtn.dataset.addDeal);
      if (deal) addToCart({ id: deal.id, name: deal.name, price: deal.price });
      return;
    }

    // Add Menu Item to Cart
    const addMenuBtn = e.target.closest("[data-add-menu]");
    if (addMenuBtn) {
      const item = MENU_ITEMS.find((m) => m.id === addMenuBtn.dataset.addMenu);
      if (item) {
        if (item.variants) {
          const chosen = item.variants[selectedVariants[item.id] || 0];
          addToCart({
            id: `${item.id}-${chosen.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            name: `${item.name} (${chosen.label})`,
            price: chosen.price
          });
        } else if (item.price !== null) {
          addToCart({ id: item.id, name: item.name, price: item.price });
        }
      }
      return;
    }

    // Quantity Controls (Cards + Cart Drawer)
    const incBtn = e.target.closest("[data-inc-id], [data-cart-inc]");
    if (incBtn) {
      updateQty(incBtn.dataset.incId || incBtn.dataset.cartInc, 1);
      return;
    }
    const decBtn = e.target.closest("[data-dec-id], [data-cart-dec]");
    if (decBtn) {
      updateQty(decBtn.dataset.decId || decBtn.dataset.cartDec, -1);
      return;
    }

    // Review Dots (legacy guard if absent)
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        el.querySelector(".faq-icon").textContent = "+";
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        btn.querySelector(".faq-icon").textContent = "−";
      }
    });
  });

  // WhatsApp Checkout Form Submit
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Please add at least one item to your cart first!");
      return;
    }
    const { subtotal } = getCartTotals();
    if (subtotal < MIN_ORDER_RS) {
      showToast(`Minimum delivery order is ${formatRs(MIN_ORDER_RS)}. Please add ${formatRs(MIN_ORDER_RS - subtotal)} more.`);
      return;
    }

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const notes = document.getElementById("custNotes").value.trim();

    const text = buildWhatsAppOrderText(name, phone, address, notes);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Copy Order Summary Fallback
  document.getElementById("copyOrderBtn").addEventListener("click", async () => {
    if (cart.length === 0) {
      showToast("Your cart is empty.");
      return;
    }
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const notes = document.getElementById("custNotes").value.trim();
    const text = buildWhatsAppOrderText(name, phone, address, notes);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Order summary copied! Paste in WhatsApp (0328-5182505).");
    } catch {
      showToast("Please use Order on WhatsApp button.");
    }
  });

  // Scroll Reveal Observer (Base) -> Replaced by enhanced word & section observer below

  // ------------------------------------------------------------------------
  // 1. Word-by-Word Title & Headline Animations Across Entire Landing Page
  // ------------------------------------------------------------------------
  function initWordAnimations() {
    const targets = document.querySelectorAll(
      ".hero-title, .section-title, .cta-title, .hero-subtitle, .section-desc, .eyebrow"
    );

    targets.forEach((el) => {
      if (el.dataset.wordsReady) return;
      el.dataset.wordsReady = "1";
      el.classList.add("word-split-ready");

      let wordIndex = 0;
      const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement("span");
              span.className = "word-token";
              span.style.setProperty("--wi", String(Math.min(wordIndex, 18)));
              span.textContent = part;
              frag.appendChild(span);
              wordIndex += 1;
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== "BR") {
          Array.from(node.childNodes).forEach(walk);
        }
      };

      Array.from(el.childNodes).forEach(walk);
    });
  }

  initWordAnimations();

  // ------------------------------------------------------------------------
  // 2. Section-Specific Distinct Entrance Classes + Staggered Cards
  // ------------------------------------------------------------------------
  function applySectionAnimations() {
    // Bento Deals: Left slides left, Right slides right
    document.querySelectorAll(".bento-left-stack").forEach((el) => el.classList.add("anim-slide-left"));
    document.querySelectorAll(".bento-emerald").forEach((el) => el.classList.add("anim-slide-right"));
    // Pizza Builder: Zoom + de-blur
    const builder = document.getElementById("pizzaBuilderPanel");
    if (builder) builder.classList.add("anim-zoom-blur");
    // About Us: Arched image slides left, copy slides right
    document.querySelectorAll(".about-arch-wrap").forEach((el) => el.classList.add("anim-slide-left"));
    document.querySelectorAll(".about-content").forEach((el) => el.classList.add("anim-slide-right"));
    // Why Choose Us: Fan tilt cards with stagger
    document.querySelectorAll(".why-card").forEach((el, idx) => {
      el.classList.add("anim-fan-tilt");
      el.style.transitionDelay = `${idx * 90}ms`;
    });
    // Ordering & Delivery: 3D Flip-Up photo cards & directional split
    document.querySelectorAll(".order-photo-card").forEach((el, idx) => {
      el.classList.add("anim-flip-up");
      el.style.transitionDelay = `${idx * 110}ms`;
    });
    document.querySelectorAll(".steps-card").forEach((el) => el.classList.add("anim-slide-left"));
    document.querySelectorAll(".delivery-info-card").forEach((el) => el.classList.add("anim-slide-right"));
    // Reviews Spotlight: Zoom blur
    const spotlight = document.getElementById("testimonialSpotlight");
    if (spotlight) spotlight.classList.add("anim-zoom-blur");
    // FAQ items: Sequential slide from right
    document.querySelectorAll(".faq-item").forEach((el, idx) => {
      el.classList.add("anim-slide-right");
      el.style.transitionDelay = `${idx * 75}ms`;
    });
    // Feast Gallery: Fan tilt mosaic
    document.querySelectorAll(".feast-item").forEach((el, idx) => {
      el.classList.add("anim-fan-tilt");
      el.style.transitionDelay = `${idx * 85}ms`;
    });
  }

  applySectionAnimations();

  // Scroll Reveal Observer (Replays every time elements scroll into view)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        } else {
          entry.target.classList.remove("in-view");
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px" }
  );

  document
    .querySelectorAll(
      ".reveal-up, .reveal-scale, .word-split-ready, .anim-slide-left, .anim-slide-right, .anim-zoom-blur, .anim-flip-up, .anim-fan-tilt"
    )
    .forEach((el) => observer.observe(el));

  // Trigger hero words immediately on load
    document.querySelectorAll(".hero-section .word-split-ready, .deals-hero-section .word-split-ready").forEach((el) => {
    requestAnimationFrame(() => el.classList.add("in-view"));
  });

  // ------------------------------------------------------------------------
  // 3. Number Counting Animation (Replays every time stats scroll into view)
  // ------------------------------------------------------------------------
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const target = Number(el.dataset.countTo || 0);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";

        if (!entry.isIntersecting) {
          if (el._countRaf) {
            cancelAnimationFrame(el._countRaf);
            el._countRaf = null;
          }
          el.dataset.counting = "";
          el.textContent = `${prefix}0${suffix}`;
          return;
        }

        if (el.dataset.counting === "1") return;
        el.dataset.counting = "1";

        const duration = 1150;
        const start = performance.now();

        function step(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(target * eased);
          el.textContent = `${prefix}${current.toLocaleString("en-PK")}${suffix}`;
          if (progress < 1) {
            el._countRaf = requestAnimationFrame(step);
          } else {
            el.textContent = `${prefix}${target.toLocaleString("en-PK")}${suffix}`;
            el._countRaf = null;
          }
        }
        el._countRaf = requestAnimationFrame(step);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".count-num").forEach((el) => countObserver.observe(el));

  // ------------------------------------------------------------------------
  // 4. Subtle 3D Interactive Tilt on Cards (Desktop Pointer)
  // ------------------------------------------------------------------------
  if (!("ontouchstart" in window)) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".menu-card, .deal-item-card, .poster-deal-card, .why-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) translateY(-7px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) scale(1.015)`;
    });
    document.addEventListener(
      "mouseout",
      (e) => {
        const card = e.target.closest(".menu-card, .deal-item-card, .poster-deal-card, .why-card");
        if (card && !card.contains(e.relatedTarget)) {
          card.style.transform = "";
        }
      },
      true
    );
  }

  // Hero Animated Background Particles & Subtle Mouse Parallax for Leaves/Chilies
  const particlesContainer = document.getElementById("heroParticles");
  if (particlesContainer) {
    const sparkCount = 34;
    for (let i = 0; i < sparkCount; i++) {
      const sp = document.createElement("span");
      sp.className = "hero-spark";
      const size = 5 + (i % 5) * 3;
      sp.style.width = `${size}px`;
      sp.style.height = `${size}px`;
      sp.style.left = `${(i * 3.1 + 2) % 98}%`;
      sp.style.top = `${12 + ((i * 11) % 78)}%`;
      sp.style.setProperty("--dur", `${5.5 + (i % 5) * 1.3}s`);
      sp.style.setProperty("--delay", `${(i % 8) * 0.45}s`);
      particlesContainer.appendChild(sp);
    }
  }

  const heroSection = document.getElementById("home");
  const garnishItems = document.querySelectorAll(".garnish-item[data-parallax]");
  if (heroSection && garnishItems.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      garnishItems.forEach((el) => {
        const depth = Number(el.dataset.parallax) || 16;
        el.style.marginLeft = `${(nx * depth).toFixed(1)}px`;
        el.style.marginTop = `${(ny * depth).toFixed(1)}px`;
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3D Rotating Hero Trio Carousel (Pizza <-> Burger <-> Wings)
  // Center -> Left (behind), Right -> Center (dominant), Left -> Right (behind)
  // ------------------------------------------------------------------------
  const trioStage = document.getElementById("heroTrioStage");
  const trioCards = Array.from(document.querySelectorAll(".trio-card"));
  const trioDots = Array.from(document.querySelectorAll("[data-trio-go]"));
  let trioStep = 0; // 0: Pizza center, 1: Burger center, 2: Wings center
  let trioTimer = null;

  function applyTrioPositions(centerIdx) {
    const total = trioCards.length;
    if (!total) return;
    trioStep = ((centerIdx % total) + total) % total;
    const rightIdx = (trioStep + 1) % total;
    const leftIdx = (trioStep + 2) % total;

    trioCards.forEach((card, idx) => {
      if (idx === trioStep) card.setAttribute("data-slot", "center");
      else if (idx === rightIdx) card.setAttribute("data-slot", "right");
      else if (idx === leftIdx) card.setAttribute("data-slot", "left");
    });

    trioDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === trioStep);
    });
  }

  function startTrioAutoRotate() {
    stopTrioAutoRotate();
    trioTimer = setInterval(() => {
      applyTrioPositions(trioStep + 1);
    }, 2800);
  }

  function stopTrioAutoRotate() {
    if (trioTimer) {
      clearInterval(trioTimer);
      trioTimer = null;
    }
  }

  if (trioCards.length === 3) {
    applyTrioPositions(0);
    startTrioAutoRotate();

    trioCards.forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.trioIndex);
        applyTrioPositions(idx);
        startTrioAutoRotate();
      });
      card.addEventListener("mouseenter", stopTrioAutoRotate);
      card.addEventListener("mouseleave", startTrioAutoRotate);
    });

    trioDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        applyTrioPositions(Number(dot.dataset.trioGo));
        startTrioAutoRotate();
      });
    });
  }

  // ------------------------------------------------------------------------
  // Buttery Smooth Inertial Wheel Scroll + Eased Anchor Navigation
  // ------------------------------------------------------------------------
  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice) {
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let isAnimatingScroll = false;

    function maxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function tickSmoothScroll() {
      const diff = targetY - currentY;
      currentY += diff * 0.11;
      window.scrollTo(0, currentY);

      if (Math.abs(diff) > 0.5) {
        requestAnimationFrame(tickSmoothScroll);
      } else {
        window.scrollTo(0, targetY);
        currentY = targetY;
        isAnimatingScroll = false;
      }
    }

    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.target.closest(".cart-drawer")) return;
        e.preventDefault();
        if (!isAnimatingScroll) {
          currentY = window.scrollY;
          targetY = window.scrollY;
        }
        targetY = Math.max(0, Math.min(maxScrollY(), targetY + e.deltaY * 1.05));
        if (!isAnimatingScroll) {
          isAnimatingScroll = true;
          requestAnimationFrame(tickSmoothScroll);
        }
      },
      { passive: false }
    );

    window.addEventListener("scroll", () => {
      if (!isAnimatingScroll) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    });

    // Smoothly sync anchor link clicks with targetY
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;
        const dest = document.querySelector(hash);
        if (!dest) return;
        e.preventDefault();
        const destTop = Math.max(0, Math.min(maxScrollY(), dest.getBoundingClientRect().top + window.scrollY - 76));
        currentY = window.scrollY;
        targetY = destTop;
        if (!isAnimatingScroll) {
          isAnimatingScroll = true;
          requestAnimationFrame(tickSmoothScroll);
        }
      });
    });
  }
});
