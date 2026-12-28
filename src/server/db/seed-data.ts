/**
 * Seed content for the local catalog.
 * Branch phone numbers, addresses and emails are placeholders — update them
 * with the pharmacy's real details before going live.
 */

export const seedBranches = [
  {
    slug: "janakpur",
    name: "GOD Skincare & Pharmacy — Janakpur",
    city: "Janakpur",
    province: "Madhesh Province",
    address: "Janaki Chowk, Janakpur 45600, Nepal",
    phone: "+977 980-000-0001",
    email: "janakpur@godskincare.com.np",
    hoursWeekday: "Sun – Fri · 8:00 AM – 8:30 PM",
    hoursSaturday: "Sat · 9:00 AM – 6:00 PM",
    mapQuery: "Janaki Chowk, Janakpur, Nepal",
    tagline: "Flagship · The first skincare pharmacy in Madhesh Pradesh",
    image: "/images/branch-janakpur.webp",
    isFlagship: 1,
    sortOrder: 1,
  },
  {
    slug: "bardibas",
    name: "GOD Skincare & Pharmacy — Bardibas",
    city: "Bardibas",
    province: "Madhesh Province",
    address: "Bardibas Chowk, Mahottari 45700, Nepal",
    phone: "+977 980-000-0002",
    email: "bardibas@godskincare.com.np",
    hoursWeekday: "Sun – Fri · 8:00 AM – 8:30 PM",
    hoursSaturday: "Sat · 9:00 AM – 6:00 PM",
    mapQuery: "Bardibas Chowk, Mahottari, Nepal",
    tagline: "Your neighbourhood skin & wellness stop on the Janakpur road",
    image: "/images/branch-bardibas.webp",
    isFlagship: 0,
    sortOrder: 2,
  },
  {
    slug: "kathmandu",
    name: "GOD Skincare & Pharmacy — Kathmandu",
    city: "Kathmandu",
    province: "Bagmati Province",
    address: "New Baneshwor, Kathmandu 44600, Nepal",
    phone: "+977 980-000-0003",
    email: "kathmandu@godskincare.com.np",
    hoursWeekday: "Sun – Fri · 8:00 AM – 8:30 PM",
    hoursSaturday: "Sat · 9:00 AM – 7:00 PM",
    mapQuery: "New Baneshwor, Kathmandu, Nepal",
    tagline: "Our expansion into the capital — same standard of care",
    image: "/images/branch-kathmandu.webp",
    isFlagship: 0,
    sortOrder: 3,
  },
] as const;

export const seedBrands = [
  {
    slug: "minimalist",
    name: "Minimalist",
    tagline: "Transparent actives. Honest concentrations.",
    description:
      "Minimalist formulates around clinically studied actives at effective strengths — no fragrance, no filler, and a label that tells you exactly what is inside. A pharmacy favourite for acne, pigmentation and barrier care.",
    origin: "India",
    sortOrder: 1,
  },
  {
    slug: "the-derma-co",
    name: "The Derma Co.",
    tagline: "Dermatologist-inspired, result-driven.",
    description:
      "Science-backed solutions for acne, pigmentation and hair concerns, designed for real skin in a South Asian climate. Effective actives, approachable price points and routines that are easy to stick with.",
    origin: "India",
    sortOrder: 2,
  },
  {
    slug: "cetaphil",
    name: "Cetaphil",
    tagline: "Sensitive skin, simplified.",
    description:
      "Dermatologist-recommended gentle cleansing and moisturising for dry, sensitive and reactive skin. When your barrier needs a break from actives, Cetaphil is the shelf we reach for first.",
    origin: "Switzerland",
    sortOrder: 3,
  },
  {
    slug: "pilgrim",
    name: "Pilgrim",
    tagline: "Modern rituals, botanically powered.",
    description:
      "Korean-inspired beauty and Australian botanicals for skin and hair — playful, sensorial formulas that make a daily routine feel like a small ritual rather than a chore.",
    origin: "India",
    sortOrder: 4,
  },
  {
    slug: "fix-derma",
    name: "Fix Derma",
    tagline: "Clinical skincare, pharmacy-first.",
    description:
      "A dermatologist-trusted pharmacy brand known for its sunscreens, depigmenting and acne-care range. If you have been prescribed a Fix Derma product, our pharmacists can help you use it correctly.",
    origin: "India",
    sortOrder: 5,
  },
] as const;

export const seedCategories = [
  {
    slug: "serums",
    name: "Serums & Treatments",
    description: "Targeted actives for glow, texture, pores and tone.",
    image: "/images/product-serum.webp",
    sortOrder: 1,
  },
  {
    slug: "sun-care",
    name: "Sun Care",
    description: "Weightless daily protection against UVA, UVB and pigmentation.",
    image: "/images/product-sunscreen.webp",
    sortOrder: 2,
  },
  {
    slug: "moisturisers",
    name: "Moisturisers",
    description: "Barrier-first hydration for every skin type.",
    image: "/images/product-cream.webp",
    sortOrder: 3,
  },
  {
    slug: "cleansers",
    name: "Cleansers",
    description: "Gentle, pH-balanced formulas that clean without stripping.",
    image: "/images/product-cleanser.webp",
    sortOrder: 4,
  },
  {
    slug: "acne-care",
    name: "Acne & Spot Care",
    description: "Dermatologist-informed solutions for breakouts and blemishes.",
    image: "/images/product-serum.webp",
    sortOrder: 5,
  },
] as const;

interface SeedProduct {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAtPrice: number | null;
  size: string;
  skinConcern: string;
  description: string;
  keyIngredients: string[];
  howToUse: string;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: boolean;
  isBestseller: boolean;
}

export const seedProducts: SeedProduct[] = [
  {
    slug: "minimalist-salicylic-acid-2-serum",
    name: "Salicylic Acid 2% Face Serum",
    brand: "minimalist",
    category: "serums",
    price: 1050,
    compareAtPrice: 1299,
    size: "30 ml",
    skinConcern: "Acne-prone, oily & textured skin",
    description:
      "A no-nonsense BHA serum that dissolves oil and dead cells inside the pore, helping to clear blackheads, calm active breakouts and refine texture over time. Lightweight, fragrance-free and easy to layer.",
    keyIngredients: ["Salicylic Acid 2%", "Zinc PCA", "Witch Hazel"],
    howToUse:
      "Start with 2–3 drops on clean, dry skin at night, 2–3 times a week. Follow with a simple moisturiser. Always wear sunscreen the next morning and avoid combining with retinol on the same night.",
    image: "/images/product-serum.webp",
    rating: 4.8,
    reviewCount: 126,
    stock: 24,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "minimalist-niacinamide-10-serum",
    name: "Niacinamide 10% Face Serum",
    brand: "minimalist",
    category: "serums",
    price: 1099,
    compareAtPrice: 1299,
    size: "30 ml",
    skinConcern: "Oiliness, visible pores & uneven tone",
    description:
      "A hard-working niacinamide serum that helps regulate excess oil, visibly tighten the look of pores and gradually even out dullness and post-blemish marks. A great first active for beginners.",
    keyIngredients: ["Niacinamide 10%", "Zinc PCA 1%", "Matmarine"],
    howToUse:
      "Apply 2–3 drops to cleansed skin in the morning or evening, before moisturiser. Use daily and pair with SPF in the morning for best results.",
    image: "/images/product-serum.webp",
    rating: 4.7,
    reviewCount: 98,
    stock: 30,
    isFeatured: true,
    isBestseller: false,
  },
  {
    slug: "minimalist-vitamin-c-10-serum",
    name: "Vitamin C 10% Face Serum",
    brand: "minimalist",
    category: "serums",
    price: 1199,
    compareAtPrice: 1399,
    size: "30 ml",
    skinConcern: "Dullness & early pigmentation",
    description:
      "A stable, beginner-friendly vitamin C serum that brightens tired-looking skin and supports your skin against daily environmental stress. The 10% strength is gentle enough for most skin types, including those new to antioxidants.",
    keyIngredients: ["Ethyl Ascorbic Acid 10%", "Ferulic Acid", "Vitamin E"],
    howToUse:
      "Use 3–4 drops on clean skin in the morning, before moisturiser and sunscreen. Introduce every other day if your skin is sensitive.",
    image: "/images/product-serum.webp",
    rating: 4.7,
    reviewCount: 84,
    stock: 18,
    isFeatured: true,
    isBestseller: false,
  },
  {
    slug: "minimalist-spf-50-sunscreen-gel",
    name: "SPF 50 Sunscreen Gel",
    brand: "minimalist",
    category: "sun-care",
    price: 1099,
    compareAtPrice: 1299,
    size: "50 g",
    skinConcern: "Daily sun protection for oily & combination skin",
    description:
      "A clear, gel-based SPF 50 PA++++ sunscreen that disappears into the skin without white cast or sticky shine. Designed for humid Nepali summers and everyday city wear.",
    keyIngredients: ["Uvinul A Plus", "Tinosorb S", "Vitamin B3"],
    howToUse:
      "Apply two finger-lengths across face and neck as the last step of your morning routine, 15 minutes before sun exposure. Reapply every 3–4 hours outdoors.",
    image: "/images/product-sunscreen.webp",
    rating: 4.6,
    reviewCount: 72,
    stock: 26,
    isFeatured: true,
    isBestseller: false,
  },
  {
    slug: "the-derma-co-hyaluronic-sunscreen-aqua-gel",
    name: "1% Hyaluronic Sunscreen Aqua Gel SPF 50",
    brand: "the-derma-co",
    category: "sun-care",
    price: 999,
    compareAtPrice: 1199,
    size: "50 g",
    skinConcern: "Dehydrated, acne-prone skin",
    description:
      "A water-light aqua gel sunscreen with hyaluronic acid that hydrates while it protects. No white cast, no heavy finish — just comfortable SPF 50 PA++++ protection you will actually want to reapply.",
    keyIngredients: ["Hyaluronic Acid 1%", "SPF 50 PA++++", "Aloe Vera"],
    howToUse:
      "Smooth an even layer over face and neck every morning. Reapply after swimming, sweating heavily or every 3 hours in direct sun.",
    image: "/images/product-sunscreen.webp",
    rating: 4.8,
    reviewCount: 143,
    stock: 32,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "the-derma-co-salicylic-acid-face-wash",
    name: "2% Salicylic Acid Face Wash",
    brand: "the-derma-co",
    category: "cleansers",
    price: 549,
    compareAtPrice: 699,
    size: "100 ml",
    skinConcern: "Active breakouts, blackheads & oily skin",
    description:
      "A clarifying daily cleanser that uses salicylic acid to clear pore-clogging oil and sweat without leaving skin tight or squeaky. A solid first step for a breakout-prone routine.",
    keyIngredients: ["Salicylic Acid 2%", "Witch Hazel", "Glycerin"],
    howToUse:
      "Massage a coin-sized amount onto damp skin for 30–45 seconds, then rinse well. Use once daily; follow with moisturiser and sunscreen.",
    image: "/images/product-cleanser.webp",
    rating: 4.6,
    reviewCount: 67,
    stock: 28,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "the-derma-co-vitamin-c-face-serum",
    name: "10% Vitamin C Face Serum",
    brand: "the-derma-co",
    category: "serums",
    price: 849,
    compareAtPrice: 999,
    size: "30 ml",
    skinConcern: "Dull skin & dark spots",
    description:
      "A brightening daily serum with 10% vitamin C to fade the look of dark spots and bring back a healthy glow. Lightweight and fast-absorbing, it layers neatly under sunscreen.",
    keyIngredients: ["Vitamin C 10%", "Hyaluronic Acid", "Vitamin E"],
    howToUse:
      "Apply 3–4 drops in the morning on cleansed skin. Follow with moisturiser and SPF 50. Patch test first if your skin is reactive.",
    image: "/images/product-serum.webp",
    rating: 4.5,
    reviewCount: 54,
    stock: 22,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "the-derma-co-retinol-face-serum",
    name: "0.3% Retinol Face Serum",
    brand: "the-derma-co",
    category: "serums",
    price: 999,
    compareAtPrice: 1199,
    size: "30 ml",
    skinConcern: "Fine lines, rough texture & acne marks",
    description:
      "A gentle entry-level retinol serum that supports smoother texture and firmer-looking skin over time. Buffered to reduce irritation, it is a sensible choice for retinol beginners.",
    keyIngredients: ["Retinol 0.3%", "Hyaluronic Acid", "Vitamin E"],
    howToUse:
      "Use 2–3 drops at night, twice a week to start, on dry skin followed by moisturiser. Never use in the morning and always wear SPF the next day. Avoid during pregnancy.",
    image: "/images/product-serum.webp",
    rating: 4.5,
    reviewCount: 41,
    stock: 14,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "cetaphil-moisturising-cream",
    name: "Moisturising Cream",
    brand: "cetaphil",
    category: "moisturisers",
    price: 2299,
    compareAtPrice: 2799,
    size: "250 g",
    skinConcern: "Dry to very dry, sensitive skin",
    description:
      "The classic rich, fragrance-free cream that locks in moisture for up to 48 hours. A dependable choice for dry patches, compromised barriers and skin that reacts to everything else.",
    keyIngredients: ["Shea Butter", "Glycerin", "Vitamin E", "Niacinamide"],
    howToUse:
      "Apply generously to face and body as often as needed, especially after bathing while skin is still slightly damp.",
    image: "/images/product-cream.webp",
    rating: 4.9,
    reviewCount: 210,
    stock: 20,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "cetaphil-gentle-skin-cleanser",
    name: "Gentle Skin Cleanser",
    brand: "cetaphil",
    category: "cleansers",
    price: 1599,
    compareAtPrice: 1899,
    size: "250 ml",
    skinConcern: "Sensitive, dry & reactive skin",
    description:
      "A soap-free, pH-balanced cleanser that removes dirt and light makeup without disturbing your skin barrier. Can be used with or without water — a staple for reactive skin and post-procedure care.",
    keyIngredients: ["Glycerin", "Panthenol", "Niacinamide"],
    howToUse:
      "Massage onto damp skin and rinse, or wipe off with a soft tissue. Use morning and night. Follow with moisturiser.",
    image: "/images/product-cleanser.webp",
    rating: 4.9,
    reviewCount: 188,
    stock: 25,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "cetaphil-daily-hydrating-lotion-spf-15",
    name: "Daily Hydrating Lotion SPF 15",
    brand: "cetaphil",
    category: "moisturisers",
    price: 1999,
    compareAtPrice: 2399,
    size: "100 ml",
    skinConcern: "Normal to dry, sensitive skin",
    description:
      "A lightweight two-in-one daily lotion that hydrates sensitive skin while offering SPF 15 protection. Non-greasy, fragrance-free and comfortable enough for every morning.",
    keyIngredients: ["Broad Spectrum SPF 15", "Hyaluronic Acid", "Niacinamide"],
    howToUse:
      "Apply to face and neck each morning after cleansing. For longer sun exposure, layer a dedicated SPF 30+ sunscreen on top.",
    image: "/images/product-cream.webp",
    rating: 4.7,
    reviewCount: 66,
    stock: 16,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "pilgrim-vitamin-c-face-serum",
    name: "10% Vitamin C Face Serum",
    brand: "pilgrim",
    category: "serums",
    price: 1099,
    compareAtPrice: 1299,
    size: "30 ml",
    skinConcern: "Dullness & uneven tone",
    description:
      "A sensorial vitamin C serum with Australian botanicals that brightens dull skin and gives a fresh, dewy finish. Lightweight and pleasant to layer, it is a lovely morning pick-me-up.",
    keyIngredients: ["Vitamin C 10%", "Kakadu Plum", "Hyaluronic Acid"],
    howToUse:
      "Apply 3–4 drops to cleansed skin in the morning, then moisturiser and sunscreen. Use consistently for 8–12 weeks to see visible brightening.",
    image: "/images/product-serum.webp",
    rating: 4.5,
    reviewCount: 58,
    stock: 20,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "pilgrim-red-vine-face-wash",
    name: "Red Vine Face Wash",
    brand: "pilgrim",
    category: "cleansers",
    price: 499,
    compareAtPrice: 599,
    size: "100 ml",
    skinConcern: "Dull, tired-looking skin",
    description:
      "A gentle gel face wash with red vine extract that lifts away daily grime and leaves skin feeling fresh, soft and awake. A great affordable cleanser for normal to combination skin.",
    keyIngredients: ["Red Vine Extract", "French Red Clay", "Glycerin"],
    howToUse:
      "Lather a small amount with water, massage over the face and rinse. Use morning and evening.",
    image: "/images/product-cleanser.webp",
    rating: 4.4,
    reviewCount: 39,
    stock: 34,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "pilgrim-squalane-hydrating-moisturiser",
    name: "Squalane Hydrating Moisturiser",
    brand: "pilgrim",
    category: "moisturisers",
    price: 999,
    compareAtPrice: 1199,
    size: "100 g",
    skinConcern: "Dehydrated, normal to dry skin",
    description:
      "A cushiony gel-cream with plant-derived squalane that seals in water and leaves skin plump and comfortable. Non-comedogenic and light enough for daytime use.",
    keyIngredients: ["Olive Squalane", "Hyaluronic Acid", "Ceramides"],
    howToUse:
      "Smooth a pea-sized amount over face and neck after serum, morning and night. Layer more on dry patches if needed.",
    image: "/images/product-cream.webp",
    rating: 4.6,
    reviewCount: 47,
    stock: 21,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "fix-derma-shadow-spf-30-gel-sunscreen",
    name: "Shadow SPF 30 Gel Sunscreen",
    brand: "fix-derma",
    category: "sun-care",
    price: 1199,
    compareAtPrice: 1399,
    size: "50 g",
    skinConcern: "Sensitive, acne-prone & pigmentation-prone skin",
    description:
      "A pharmacy favourite: a non-greasy gel sunscreen with SPF 30 PA+++ that protects against tanning and pigmentation without clogging pores. Gentle enough for daily use on sensitive skin.",
    keyIngredients: ["SPF 30 PA+++", "Aloe Vera", "Vitamin E"],
    howToUse:
      "Apply generously 15 minutes before sun exposure. Reapply every 3–4 hours when outdoors, especially after sweating.",
    image: "/images/product-sunscreen.webp",
    rating: 4.8,
    reviewCount: 92,
    stock: 19,
    isFeatured: true,
    isBestseller: true,
  },
  {
    slug: "fix-derma-fidelia-anti-acne-cream",
    name: "Fidelia Anti-Acne Cream",
    brand: "fix-derma",
    category: "acne-care",
    price: 749,
    compareAtPrice: 899,
    size: "20 g",
    skinConcern: "Inflammatory acne & painful spots",
    description:
      "A targeted pharmacy cream for red, inflamed blemishes. It helps calm active spots and reduce the look of post-acne redness with consistent, targeted use.",
    keyIngredients: ["Niacinamide", "Zinc Oxide", "Allantoin"],
    howToUse:
      "Apply a thin layer to affected spots at night after cleansing. Start once daily and use SPF in the morning. Ask our pharmacist if you are using other acne medication.",
    image: "/images/product-cream.webp",
    rating: 4.6,
    reviewCount: 35,
    stock: 17,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "fix-derma-cgel-ds-gel",
    name: "Cgel DS Gel",
    brand: "fix-derma",
    category: "acne-care",
    price: 699,
    compareAtPrice: 849,
    size: "50 g",
    skinConcern: "Acne scars & uneven texture",
    description:
      "A lightweight pharmacy gel formulated to support the appearance of acne marks and uneven texture. Easily absorbed and suitable for layering under moisturiser and sunscreen.",
    keyIngredients: ["Centella Asiatica", "Allium Cepa", "Hyaluronic Acid"],
    howToUse:
      "Apply a thin layer over cleansed skin once or twice daily. Use consistently for at least 8 weeks and follow with sunscreen every morning.",
    image: "/images/product-serum.webp",
    rating: 4.5,
    reviewCount: 28,
    stock: 15,
    isFeatured: false,
    isBestseller: false,
  },
  {
    slug: "fix-derma-salyzap-anti-acne-spray",
    name: "Salyzap Anti-Acne Spray",
    brand: "fix-derma",
    category: "acne-care",
    price: 849,
    compareAtPrice: 999,
    size: "100 ml",
    skinConcern: "Body acne & back breakouts",
    description:
      "A convenient spray for hard-to-reach body breakouts on the back, chest and shoulders. Salicylic acid helps clear pores while the spray format makes it easy to use every day.",
    keyIngredients: ["Salicylic Acid 2%", "Tea Tree Oil", "Aloe Vera"],
    howToUse:
      "Spray onto affected body areas after bathing, once or twice daily. Allow to dry before dressing. Avoid the face and broken skin.",
    image: "/images/product-cleanser.webp",
    rating: 4.6,
    reviewCount: 44,
    stock: 12,
    isFeatured: true,
    isBestseller: true,
  },
];
