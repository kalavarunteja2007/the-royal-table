export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  dietary: "veg" | "non-veg";
  tag?: string;
  pairing: string;
}

export interface MenuSpread {
  id: string;
  chapterNumber: string;
  title: string;
  epigraph: string;
  leftPageTitle: string;
  rightPageTitle: string;
  leftItems: MenuItem[];
  rightItems: MenuItem[];
}

export const MENU_SPREADS: MenuSpread[] = [
  {
    id: "starters",
    chapterNumber: "Chapter I",
    title: "Royal Starters & Amuse-Bouche",
    epigraph: "Awakening the palate with saffron smoke, charred marrow, and delicate European pastry craft.",
    leftPageTitle: "From the Royal Tandoor & Griddle",
    rightPageTitle: "Gourmet Cold & Warm Creations",
    leftItems: [
      {
        id: "galouti-mille",
        name: "Charcoal Galouti Mille-Feuille",
        subtitle: "Lamb · Rose-Petal Garam Masala · Brioche",
        description:
          "32-spice smoked Hyderabadi lamb galouti layered between crisp French butter-brioche sheets with pickled pearl shallots.",
        price: 1450,
        dietary: "non-veg",
        tag: "Chef's Icon",
        pairing: "Pinot Noir Reserve or Smoked Kokum Shrub",
      },
      {
        id: "burrata-chaat",
        name: "Pugliese Burrata & Fig Chaat",
        subtitle: "Artisanal Cheese · Tamarind Glaze · Crisp Lotus",
        description:
          "Hand-pulled creamy burrata crowned with aged balsamic-tamarind reduction, roasted Anjeer, and spiced micro-herb oil.",
        price: 1250,
        dietary: "veg",
        tag: "House Favorite",
        pairing: "Chilled Sauvignon Blanc or Kashmiri Kahwa Fizz",
      },
      {
        id: "scampi-malai",
        name: "Charred Langoustine Malai Tikka",
        subtitle: "Saffron Beurre Blanc · Mace · Caviar",
        description:
          "Wild-caught langoustine glazed in saffron-cardamom cream, finished tableside with warm smoked ghee beurre blanc.",
        price: 1950,
        dietary: "non-veg",
        pairing: "Chablis Premier Cru",
      },
    ],
    rightItems: [
      {
        id: "truffle-shorba",
        name: "Black Truffle & Roasted Almond Shorba",
        subtitle: "Périgord Truffle · Cardamom Foam · Gold Flake",
        description:
          "Velvety slow-simmered Marcona almond velouté infused with green cardamom, shaved black truffle, and crisp puff-pastry crown.",
        price: 980,
        dietary: "veg",
        tag: "Signature",
        pairing: "Aged Oloroso Sherry",
      },
      {
        id: "foie-kebab",
        name: "Nizami Duck Seekh & Plum Jus",
        subtitle: "Confit Duck · Star Anise · Brioche Toast",
        description:
          "Spiced duck confit skewers flame-kissed over tamarind wood, served with spiced Mahabaleshwar plum jus.",
        price: 1650,
        dietary: "non-veg",
        pairing: "Syrah Côtes du Rhône",
      },
      {
        id: "morel-kulcha",
        name: "Wild Kashmiri Gucchi Tartlet",
        subtitle: "Morel Mushrooms · Gruyère · White Truffle",
        description:
          "Hand-foraged Himalayan morels braised in aged Gruyère cream inside a flaky sourdough-ghee tart shell.",
        price: 1380,
        dietary: "veg",
        pairing: "Chardonnay Reserve",
      },
    ],
  },
  {
    id: "mains",
    chapterNumber: "Chapter II",
    title: "Nizami Mains & European Grill",
    epigraph: "Where 24-hour copper-pot dum cooking meets precision French sous-vide and wood-fired searing.",
    leftPageTitle: "Royal Copper-Pot Curries",
    rightPageTitle: "Wood-Fired & Sous-Vide Atelier",
    leftItems: [
      {
        id: "haleem-terrine",
        name: "24K Gold-Leaf Deccan Haleem Terrine",
        subtitle: "Slow-Pounded Lamb · Cracked Wheat · Bone Marrow",
        description:
          "Our homage to Hyderabad's culinary crown: 14-hour slow-braised lamb and heritage wheat finished with caramelised shallot crisp and edible 24K gold.",
        price: 2250,
        dietary: "non-veg",
        tag: "24K Royal Icon",
        pairing: "Bordeaux Grand Cru or Rose-Saffron Sherbet",
      },
      {
        id: "mirchi-burrata",
        name: "Charred Bhavnagri Mirchi & Paneer Roulade",
        subtitle: "Peanut-Sesame Salan · Heirloom Tomato",
        description:
          "Velvety saffron-poached paneer roulade resting in an ultra-refined roasted peanut, sesame, and coconut salan emulsion.",
        price: 1550,
        dietary: "veg",
        tag: "Nizami Heritage",
        pairing: "Viognier",
      },
      {
        id: "nihari-shank",
        name: "48-Hour Nalli Nihari & Bone Marrow",
        subtitle: "Wagyu-Style Lamb Shank · Long Pepper · Saffron",
        description:
          "Fall-off-the-bone lamb shank braised with pipli, vetiver root, and star anise, served with roasted marrow and flaky warqi paratha.",
        price: 2450,
        dietary: "non-veg",
        tag: "Chef's Icon",
        pairing: "Barolo DOCG",
      },
    ],
    rightItems: [
      {
        id: "tournedos-pepper",
        name: "Tellicherry Peppercorn Tenderloin",
        subtitle: "28-Day Dry-Aged · Cognac Jus · Pomme Purée",
        description:
          "Char-seared prime tenderloin crusted in Tellicherry black peppercorns, flanked by silky Robuchon-style potato purée and cardamom-cognac jus.",
        price: 2850,
        dietary: "non-veg",
        pairing: "Cabernet Sauvignon Reserve",
      },
      {
        id: "seabass-kokum",
        name: "Pan-Seared Chilean Sea Bass",
        subtitle: "Kokum Velouté · Fennel · Crispy Curry Leaf",
        description:
          "Crisp-skinned sea bass fillet glazed with coastal kokum-butter emulsion, braised baby fennel, and charred asparagus.",
        price: 2650,
        dietary: "non-veg",
        tag: "House Favorite",
        pairing: "Meursault White Burgundy",
      },
      {
        id: "celeriac-korma",
        name: "Roasted Celeriac & Saffron Korma Steak",
        subtitle: "Cashew Silk · Crispy Kale · Herb Oil",
        description:
          "Slow-roasted whole celeriac glazed in caramelized onion-cashew velouté, garnished with saffron threads and toasted pine nuts.",
        price: 1680,
        dietary: "veg",
        pairing: "Pinot Grigio",
      },
    ],
  },
  {
    id: "biryani",
    chapterNumber: "Chapter III",
    title: "Truffle Biryanis & Artisanal Breads",
    epigraph: "Sealed under golden pastry crust with aged basmati, Pampore saffron, and aromatic rosewater.",
    leftPageTitle: "Parda-Sealed Royal Biryanis",
    rightPageTitle: "Tandoori & Laminated Breads",
    leftItems: [
      {
        id: "kacchi-biryani",
        name: "Asaf Jahi Kacchi Gosht Dum Biryani",
        subtitle: "2-Year Aged Basmati · Pampore Saffron · Parda Crust",
        description:
          "Marinated lamb shoulder and aged long-grain basmati slow-steamed inside a saffron puff-pastry seal, opened tableside with burani raita.",
        price: 2150,
        dietary: "non-veg",
        tag: "Hyderabad Crown",
        pairing: "Mint & Roasted Cumin Buttermilk or Pinot Noir",
      },
      {
        id: "truffle-jackfruit",
        name: "Black Truffle & Kathal Subz Biryani",
        subtitle: "Young Jackfruit · Kewra · Gold-Dusted Cashews",
        description:
          "Tender jackfruit simmered in royal potli spices, layered with saffron rice and finished with shaved autumn black truffle.",
        price: 1750,
        dietary: "veg",
        tag: "Signature",
        pairing: "Gewürztraminer",
      },
      {
        id: "lobster-pulao",
        name: "Saffron Lobster & Bone-Marrow Yakhni",
        subtitle: "Butter-Poached Lobster · Rosewater · Crisp Shallot",
        description:
          "Fragrant yakhni rice steeped in shellfish-cardamom broth, topped with butter-poached lobster medallions.",
        price: 2950,
        dietary: "non-veg",
        pairing: "Brut Vintage Champagne",
      },
    ],
    rightItems: [
      {
        id: "warqi-truffle",
        name: "24-Layer Warqi Truffle Paratha",
        subtitle: "Cultured A2 Ghee · Flaky Sea Salt",
        description:
          "Hand-laminated crispy 24-layer flatbread brushed with black truffle cultured ghee.",
        price: 420,
        dietary: "veg",
        pairing: "Pairs with all Copper-Pot Mains",
      },
      {
        id: "sheermal-saffron",
        name: "Nizami Saffron & Almond Sheermal",
        subtitle: "Saffron Milk · Rosewater · Pistachio Slivers",
        description:
          "Soft tandoor-baked royal flatbread enriched with warm saffron milk and crushed Iranian pistachios.",
        price: 390,
        dietary: "veg",
        tag: "Heritage Bake",
        pairing: "Ideal with Nalli Nihari",
      },
      {
        id: "garlic-brioche-naan",
        name: "Confit Garlic & Gruyère Naan",
        subtitle: "Sourdough Starter · Aged Cheese · Chive Butter",
        description:
          "48-hour fermented sourdough naan blistered in the clay oven with roasted garlic confit and melted Gruyère.",
        price: 460,
        dietary: "veg",
        pairing: "Pairs with Tellicherry Tenderloin",
      },
    ],
  },
  {
    id: "desserts",
    chapterNumber: "Chapter IV",
    title: "Imperial Desserts & Elixirs",
    epigraph: "Delicate gold leaf, Madagascar vanilla, rose-petal infusions, and rare single-origin cacao.",
    leftPageTitle: "Patisserie & Shahi Mithai",
    rightPageTitle: "Signature Elixirs & Digestifs",
    leftItems: [
      {
        id: "shahi-tukda-atelier",
        name: "Nizami Shahi Tukda Mille-Feuille",
        subtitle: "Saffron Brioche · Rabri Espuma · Vanilla Gelato",
        description:
          "Caramelized saffron-soaked brioche layered with aerated cardamom rabri espuma, pistachio praline, and Madagascar vanilla bean gelato.",
        price: 890,
        dietary: "veg",
        tag: "Royal Finale",
        pairing: "Sauternes or Darjeeling First Flush",
      },
      {
        id: "qubani-fondant",
        name: "Qubani Ka Meetha & Dark Chocolate Dome",
        subtitle: "Stewed Hunza Apricots · 70% Valrhona · Gold Leaf",
        description:
          "Warm Valrhona dark chocolate dome melting over slow-stewed Hunza apricots, apricot-kernel cream, and toasted almond tuile.",
        price: 960,
        dietary: "veg",
        tag: "Chef's Icon",
        pairing: "Aged Tawny Port",
      },
      {
        id: "rose-pistachio-mille",
        name: "Damask Rose & Pistachio Opera",
        subtitle: "Gulkand Ganache · Silver Vark · Raspberry",
        description:
          "Fine almond sponge layered with gulkand dark chocolate ganache and roasted Bronte pistachio buttercream.",
        price: 840,
        dietary: "veg",
        pairing: "Irani Zafrani Chai Service",
      },
    ],
    rightItems: [
      {
        id: "charminar-old-fashioned",
        name: "The Charminar Smoked Old Fashioned",
        subtitle: "Single Malt · Saffron Bitters · Sandalwood Smoke",
        description:
          "Small-batch single malt stirred with saffron-demerara reduction and smoked tableside under glass with sandalwood and clove.",
        price: 1350,
        dietary: "veg",
        tag: "Bar Signature",
        pairing: "Served on hand-carved crystal ice",
      },
      {
        id: "golconda-elixir",
        name: "Golconda Rose & Hibiscus Fizz (Zero-Proof)",
        subtitle: "Damask Rose · Cold-Pressed Pomegranate · Jasmine",
        description:
          "Botanical zero-proof aperitif crafted with Damask rose hydrosol, ruby pomegranate, and sparkling jasmine tea.",
        price: 580,
        dietary: "veg",
        tag: "Zero-Proof",
        pairing: "Chilled coupe with rose-gold rim",
      },
      {
        id: "zafrani-espresso",
        name: "Deccan Zafrani Espresso Martini",
        subtitle: "Chikmagalur Roast · Cardamom Vodka · Gold Dust",
        description:
          "Velvety single-estate Chikmagalur espresso shaken with green cardamom infusion and dark cacao liqueur.",
        price: 1150,
        dietary: "veg",
        pairing: "Post-dinner digestif",
      },
    ],
  },
];

export interface OfferItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  timing: string;
  priceLabel: string;
  privilegeCode: string;
  highlights: string[];
}

export const TODAY_OFFERS: OfferItem[] = [
  {
    id: "royal-tasting",
    badge: "Tonight's Feature",
    title: "7-Course Candlelit Royal Tasting",
    subtitle: "Chef's Heritage × European Atelier Journey",
    description:
      "An intimate evening progression featuring Charcoal Galouti Mille-Feuille, 24K Haleem Terrine, tableside Parda Biryani, and Shahi Tukda Finale.",
    timing: "Daily · 7:00 PM – 11:30 PM",
    priceLabel: "₹4,950 per guest",
    privilegeCode: "ROYAL7",
    highlights: ["Complimentary Welcome Rose Elixir", "Dedicated Sommelier Notes", "Candlelit Courtyard Seating"],
  },
  {
    id: "sommelier-pairing",
    badge: "Limited Reserve",
    title: "Sommelier's Vintage Wine & Elixir Pairing",
    subtitle: "Five Rare Pourings Curated for Deccan Spice",
    description:
      "Elevate any dinner reservation with five hand-selected Old World vintages or botanical zero-proof craft pairings tailored to your menu.",
    timing: "Thu – Sun · Dinner Service",
    priceLabel: "₹2,800 supplement (20% Off Tonight)",
    privilegeCode: "CELLAR20",
    highlights: ["Includes Chablis & Barolo Pours", "Zero-Proof Botanical Option", "Tableside Decanting"],
  },
  {
    id: "nizam-high-tea",
    badge: "Afternoon Privilege",
    title: "Nizami High Tea & Pastry Salon",
    subtitle: "Warqi Savouries, Valrhona Petits Fours & Kahwa",
    description:
      "A refined three-tier afternoon salon celebrating Hyderabad's royal tea courts alongside French patisserie finesse.",
    timing: "Fri – Sun · 3:30 PM – 6:00 PM",
    priceLabel: "₹2,400 for Two",
    privilegeCode: "HIGHTEA2",
    highlights: ["Free-Flowing Kashmiri Kahwa & Darjeeling", "Warm Saffron Scones & Clotted Cream", "Live Santoor Recital"],
  },
];

export interface SignatureDish {
  id: string;
  title: string;
  category: string;
  price: string;
  origin: string;
  story: string;
  tastingNotes: string[];
  accentColor: string;
  imageUrl: string;
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: "sig-haleem",
    title: "24K Gold-Leaf Deccan Haleem Terrine",
    category: "Nizami Heritage Reimagined",
    price: "₹2,250",
    origin: "Old City Hyderabad × French Terrine Craft",
    story:
      "Slow-pounded for fourteen hours in heavy copper degs with cracked heritage wheat, rose petals, and bone marrow jus, sculpted into a delicate terrine and veiled in edible 24-karat gold.",
    tastingNotes: ["Velvety Marrow", "Caramelised Shallot", "Warm Cardamom", "Crisp Pistachio"],
    accentColor: "#D4AF37",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sig-biryani",
    title: "Asaf Jahi Parda-Sealed Dum Biryani",
    category: "Tableside Theatre",
    price: "₹2,150",
    origin: "Royal Asaf Jahi Kitchens × Pampore Saffron",
    story:
      "Two-year aged basmati and tender marinated lamb sealed beneath a golden flaky pastry dome. Sliced open at your candlelit table to release clouds of saffron, kewra, and charred mint.",
    tastingNotes: ["Pampore Saffron", "Smoked Ghee", "Crisp Pastry Dome", "Burani Garlic"],
    accentColor: "#E2B15B",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sig-tenderloin",
    title: "Tellicherry Peppercorn Tenderloin & Cardamom Jus",
    category: "European Grill Atelier",
    price: "₹2,850",
    origin: "French Haute Cuisine × Malabar Spice Coast",
    story:
      "28-day dry-aged prime cut seared in clarified butter, crusted in freshly cracked Tellicherry black peppercorns, and finished with a silky cognac and green-cardamom reduction.",
    tastingNotes: ["Cracked Tellicherry", "Cognac Reduction", "Velvet Potato Purée", "Charred Shallot"],
    accentColor: "#C89B4B",
    imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sig-tukda",
    title: "Nizami Shahi Tukda Mille-Feuille",
    category: "Imperial Patisserie",
    price: "₹890",
    origin: "Deccan Royal Sweet × Parisian Mille-Feuille",
    story:
      "Crisp saffron-caramelized brioche sheets layered with weightless cardamom rabri espuma, crushed Iranian pistachios, and cold-churned Madagascar vanilla bean gelato.",
    tastingNotes: ["Saffron Caramel", "Cardamom Espuma", "Madagascar Vanilla", "Bronte Pistachio"],
    accentColor: "#ECCE78",
    imageUrl: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85",
  },
];

export interface ReviewItem {
  id: string;
  guest: string;
  role: string;
  occasion: string;
  rating: number;
  quote: string;
  dishMentioned: string;
}

export const GUEST_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    guest: "Aarav & Meera Reddy",
    role: "Anniversary Dinner · Jubilee Hills",
    occasion: "Candlelit Courtyard",
    rating: 5,
    quote:
      "The moment the parda-sealed biryani was cut open beside our candlelit table, the aroma of saffron and rosewater felt transcendent. Unquestionably Hyderabad's finest evening dining room.",
    dishMentioned: "Asaf Jahi Parda Biryani",
  },
  {
    id: "rev-2",
    guest: "Dr. Farhan Siddiqui",
    role: "Culinary Collector · Banjara Hills",
    occasion: "7-Course Tasting",
    rating: 5,
    quote:
      "Rarely do you witness European technique elevate Hyderabadi flavours without losing soul. The Galouti Mille-Feuille and Tellicherry Tenderloin belong on a global gastronomic stage.",
    dishMentioned: "Charcoal Galouti Mille-Feuille",
  },
  {
    id: "rev-3",
    guest: "Elena Vance",
    role: "Architectural Digest Guest Editor",
    occasion: "Chef's Counter",
    rating: 5,
    quote:
      "Obsidian stone, warm brass candlelight, hushed acoustics, and silver service with genuine Deccani warmth. Every detail—from the 3D leather-bound menu to the Shahi Tukda—is poetic.",
    dishMentioned: "Nizami Shahi Tukda Mille-Feuille",
  },
];

export const SEATING_OPTIONS = [
  {
    id: "courtyard",
    name: "Candlelit Courtyard",
    desc: "Open-sky water court with brass lanterns & live santoor",
    capacity: "2–6 guests",
  },
  {
    id: "alcove",
    name: "Nizami Velvet Alcove",
    desc: "Intimate draped booth ideal for anniversaries & proposals",
    capacity: "2–4 guests",
  },
  {
    id: "chefs-counter",
    name: "Chef's Atelier Counter",
    desc: "Front-row seating overlooking the copper-pot & plating pass",
    capacity: "1–4 guests",
  },
  {
    id: "durbar",
    name: "Private Durbar Suite",
    desc: "Soundproof private dining room with dedicated sommelier",
    capacity: "6–12 guests",
  },
];
