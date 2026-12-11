const PRODUCTS = [
  {
    id: "w001",
    name: "Ivory Silk Wrap Gown",
    price: 18500,
    category: "women",
    tags: ["new", "luxury"],
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=900&q=80"
    ],
    colors: [{name:"Ivory", hex:"#f1ebdf"}, {name:"Champagne", hex:"#d8c6a1"}],
    sizes: ["XS","S","M","L","XL"],
    description: "A fluid silk wrap gown cut on the bias for a sculpted, second-skin drape. Finished with a hand-tied sash at the waist.",
    fabric: "100% Mulberry Silk, lined in silk charmeuse. Dry clean only."
  },
  {
    id: "w002",
    name: "Champagne Tailored Blazer Dress",
    price: 14200,
    category: "women",
    tags: ["trending"],
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=80"
    ],
    colors: [{name:"Champagne", hex:"#d8c6a1"}, {name:"Black", hex:"#15130f"}],
    sizes: ["XS","S","M","L"],
    description: "A structured blazer dress with sharp shoulders and a nipped waist — power dressing with a soft, feminine finish.",
    fabric: "Wool-blend twill with stretch. Fully lined. Dry clean only."
  },
  {
    id: "w003",
    name: "Black Pleated Midi Skirt",
    price: 9800,
    category: "women",
    tags: ["new"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a13d74?w=900&q=80"
    ],
    colors: [{name:"Black", hex:"#15130f"}],
    sizes: ["XS","S","M","L","XL"],
    description: "Knife-pleated midi skirt that moves with every step. Pairs effortlessly with tailoring or knitwear.",
    fabric: "Satin-back crepe. Hand wash cold."
  },
  {
    id: "w004",
    name: "Ivory Cashmere Wrap Coat",
    price: 32500,
    category: "women",
    tags: ["luxury"],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=80"
    ],
    colors: [{name:"Ivory", hex:"#f1ebdf"}, {name:"Camel", hex:"#b08d57"}],
    sizes: ["S","M","L"],
    description: "An heirloom-weight cashmere coat with a deep wrap front and oversized collar. The ultimate quiet-luxury layer.",
    fabric: "100% Cashmere. Dry clean only."
  },
  {
    id: "m001",
    name: "Charcoal Wool Three-Piece Suit",
    price: 28500,
    category: "men",
    tags: ["luxury"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80"
    ],
    colors: [{name:"Charcoal", hex:"#2b2b2b"}, {name:"Navy", hex:"#1c2436"}],
    sizes: ["38","40","42","44","46"],
    description: "A precision-tailored three-piece in Italian wool, cut for a modern silhouette with a soft shoulder.",
    fabric: "Super 120s Wool. Dry clean only."
  },
  {
    id: "m002",
    name: "Ivory Linen Resort Shirt",
    price: 6400,
    category: "men",
    tags: ["new","trending"],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=80"
    ],
    colors: [{name:"Ivory", hex:"#f1ebdf"}, {name:"Sand", hex:"#c7b299"}],
    sizes: ["S","M","L","XL"],
    description: "Breathable linen shirt with a relaxed fit and mother-of-pearl buttons, built for warm-weather elegance.",
    fabric: "100% European Linen. Machine wash cold."
  },
  {
    id: "m003",
    name: "Black Leather Chelsea Boots",
    price: 15800,
    category: "men",
    tags: ["trending"],
    images: [
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900&q=80"
    ],
    colors: [{name:"Black", hex:"#15130f"}],
    sizes: ["7","8","9","10","11"],
    description: "Full-grain leather Chelsea boots, hand-finished with a burnished toe and elastic side panels.",
    fabric: "Full-grain leather upper, leather sole."
  },
  {
    id: "m004",
    name: "Navy Merino Crewneck",
    price: 7200,
    category: "men",
    tags: ["sale"],
    images: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80"
    ],
    colors: [{name:"Navy", hex:"#1c2436"}, {name:"Charcoal", hex:"#2b2b2b"}],
    sizes: ["S","M","L","XL"],
    salePrice: 4990,
    description: "Fine-gauge merino crewneck with a clean, minimal finish — equally sharp under a blazer or alone.",
    fabric: "100% Merino Wool. Hand wash cold."
  },
  {
    id: "k001",
    name: "Little Noor Velvet Party Dress",
    price: 5200,
    category: "kids",
    tags: ["new"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=900&q=80"
    ],
    colors: [{name:"Champagne", hex:"#d8c6a1"}, {name:"Burgundy", hex:"#5c1a22"}],
    sizes: ["2-3Y","4-5Y","6-7Y","8-9Y"],
    description: "A soft velvet party dress with a satin sash, made for little ones who love to twirl.",
    fabric: "Cotton-velvet blend. Machine wash cold."
  },
  {
    id: "k002",
    name: "Junior Tailored Blazer Set",
    price: 6800,
    category: "kids",
    tags: ["luxury"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=80"
    ],
    colors: [{name:"Navy", hex:"#1c2436"}],
    sizes: ["4-5Y","6-7Y","8-9Y","10-11Y"],
    description: "A scaled-down version of our signature tailoring, for the smallest members of the house.",
    fabric: "Wool-blend. Dry clean only."
  },
  {
    id: "w005",
    name: "Sale: Satin Slip Dress",
    price: 11200,
    category: "women",
    tags: ["sale"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=80"
    ],
    colors: [{name:"Champagne", hex:"#d8c6a1"}],
    sizes: ["XS","S","M","L"],
    salePrice: 7490,
    description: "Bias-cut satin slip dress with delicate adjustable straps — effortless evening elegance.",
    fabric: "Silk-blend satin. Dry clean only."
  },
  {
    id: "w006",
    name: "Black Structured Tote",
    price: 21500,
    category: "women",
    tags: ["trending","luxury"],
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&q=80"
    ],
    colors: [{name:"Black", hex:"#15130f"}, {name:"Camel", hex:"#b08d57"}],
    sizes: ["One Size"],
    description: "A structured top-handle tote in full-grain leather, finished with brushed gold hardware.",
    fabric: "Full-grain Italian leather."
  }
];

function formatPrice(p){
  return "₹" + p.toLocaleString("en-IN");
}