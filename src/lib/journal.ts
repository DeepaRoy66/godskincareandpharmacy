export interface JournalSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: JournalSection[];
  takeaway: string;
}

export const journalPosts: JournalPost[] = [
  {
    slug: "three-step-routine-your-skin-actually-needs",
    title: "The 3-step routine your skin actually needs",
    excerpt:
      "Before you add a seventh serum, strip things back. Cleanser, moisturiser and sunscreen do more for most skin than any shelf full of actives.",
    category: "Routine",
    readTime: "4 min read",
    date: "2026-11-18",
    image: "/images/skincare-ritual.webp",
    imageAlt: "A woman gently pressing serum into her cheek in soft morning light",
    intro:
      "Walk into any beauty aisle and it feels like healthy skin needs ten steps and a spreadsheet. In reality, most of the skin we see across our counters at Janakpur, Bardibas and Kathmandu is asking for less — done consistently.",
    sections: [
      {
        heading: "1. Cleanse gently, morning and night",
        paragraphs: [
          "A cleanser's job is to remove sweat, sunscreen, pollution and the day's grime — not to strip your skin barrier. If your face feels tight or squeaky after washing, the formula is probably too harsh for you.",
          "For most people, a gentle gel or cream cleanser used once in the evening (and simply rinsed with water in the morning if skin is dry) is plenty. If you use a salicylic acid cleanser for breakouts, leave it on for 30–45 seconds before rinsing so the active has time to work.",
        ],
      },
      {
        heading: "2. Moisturise while skin is still slightly damp",
        paragraphs: [
          "Moisturiser is not only for dry skin. It seals in water and keeps the barrier strong, which actually helps oily and acne-prone skin behave better too. Apply it within a minute of cleansing, while skin is still a little damp.",
          "Dry or sensitive skin usually prefers a richer cream with ceramides or shea butter. Oily skin often does well with a light gel-cream or lotion. If you are layering a serum, apply it first and give it 30 seconds to absorb.",
        ],
      },
      {
        heading: "3. Sunscreen is the step that protects everything else",
        paragraphs: [
          "Nepal sits close to the equator and gets strong UV year-round — even in winter and even on cloudy days. UV is the single biggest driver of dark spots, premature fine lines and uneven tone, so SPF is the closest thing we have to a skincare insurance policy.",
          "Choose a broad-spectrum SPF 30 or 50 that you genuinely enjoy wearing, and use about two finger-lengths for your face and neck. Reapply every three to four hours if you are outdoors. A sunscreen you will actually reapply beats a fancy one that stays in the drawer.",
        ],
      },
    ],
    takeaway:
      "Cleanse gently, moisturise consistently, protect with SPF every morning. Add actives only when those three are boringly reliable.",
  },
  {
    slug: "sunscreen-in-nepal-why-spf-50-matters",
    title: "Sunscreen in Nepal: why SPF 50 is non-negotiable",
    excerpt:
      "From the Terai heat to Kathmandu's high-altitude sun, UV exposure adds up fast. Here is how to pick a sunscreen you will actually wear every day.",
    category: "Sun Care",
    readTime: "5 min read",
    date: "2026-10-29",
    image: "/images/product-sunscreen.webp",
    imageAlt: "A minimal white sunscreen tube on a warm stone pedestal in golden light",
    intro:
      "Patients often tell us they 'don't go out in the sun much' — and then we look at the pigmentation on their cheeks and the sunscreens still sitting unopened at home. UV exposure is cumulative, and it reaches you on the walk to the market, through office windows and on the back of a motorbike.",
    sections: [
      {
        heading: "SPF 30 vs SPF 50 — what is the real difference?",
        paragraphs: [
          "SPF 30 filters roughly 97% of UVB rays, while SPF 50 filters around 98%. That one percent matters more than it sounds, because the difference between burning and not burning is often small — especially for pigmentation-prone skin.",
          "Just as important is the PA rating, which tells you how well a product blocks UVA (the ageing and pigmenting rays). Look for PA+++ or PA++++ alongside SPF 30 or 50. Both matter for South Asian skin tones, where melasma and post-acne dark marks are common.",
        ],
      },
      {
        heading: "Gel, lotion or cream? Choose by skin type",
        paragraphs: [
          "Oily and acne-prone skin usually prefers aqua gels or fluid textures that dry matte and do not pill under moisturiser. Dry skin does better with cream sunscreens that double as a moisturiser. Sensitive skin should look for fragrance-free formulas with minimal alcohol.",
          "If a sunscreen stings your eyes, leaves a white cast or feels heavy in the Terai humidity, you will avoid it. That is why we stock several textures at GOD — so you can find the one that fits your skin and your day.",
        ],
      },
      {
        heading: "How to apply it properly",
        paragraphs: [
          "Use two finger-lengths for face and neck. Dot it across your forehead, cheeks, nose and chin, then spread evenly. Wait 15 minutes before heading out so the film forms properly.",
          "Reapply every three to four hours outdoors, or after heavy sweating. On a normal office day, a morning application plus one reapplication before heading home is a realistic target. Sunscreen sticks, powders and cushions can help with midday touch-ups.",
        ],
      },
    ],
    takeaway:
      "Pick a broad-spectrum SPF 30–50 with PA+++ or higher, match the texture to your skin type, and apply two finger-lengths every morning — no exceptions.",
  },
  {
    slug: "actives-decoded-niacinamide-salicylic-acid-vitamin-c",
    title: "Actives, decoded: niacinamide, salicylic acid & vitamin C",
    excerpt:
      "Three ingredients do most of the heavy lifting on our shelves. Here is what each one does, who it suits and how to layer them without irritating your skin.",
    category: "Ingredients",
    readTime: "6 min read",
    date: "2026-09-24",
    image: "/images/product-serum.webp",
    imageAlt: "An amber glass serum bottle on a travertine pedestal with a eucalyptus sprig",
    intro:
      "Skincare labels love big words. But once you understand a handful of actives, choosing products becomes far less confusing — and you stop paying for three serums that do the same job. These are the three we are asked about most at the counter.",
    sections: [
      {
        heading: "Niacinamide — the all-rounder",
        paragraphs: [
          "Niacinamide (vitamin B3) helps regulate oil, support the skin barrier, calm redness and gradually improve the look of uneven tone. It is gentle enough for most people to use daily, which makes it a great first active.",
          "Concentrations between 5% and 10% are well studied. Higher is not automatically better: 10% can feel strong on sensitive or rosacea-prone skin. Use it morning or night, before moisturiser, and give it six to eight weeks of consistency.",
        ],
      },
      {
        heading: "Salicylic acid — for congested pores",
        paragraphs: [
          "Salicylic acid is a beta hydroxy acid (BHA) that dissolves oil and dead cells inside the pore. That makes it useful for blackheads, whiteheads and the bumpy texture that comes with oily skin.",
          "Start with a 2% serum two or three nights a week, or a face wash used once daily. More is not better — overdoing BHA can leave skin dry and reactive. Avoid combining it with retinol on the same night while you are starting out, and never skip sunscreen.",
        ],
      },
      {
        heading: "Vitamin C — for brightness and protection",
        paragraphs: [
          "Vitamin C is an antioxidant that helps brighten dull skin, soften the look of dark spots and support your skin against daily pollution. It works best in the morning, under sunscreen, where it adds a second layer of defence against UV-driven damage.",
          "Pure L-ascorbic acid can be unstable and stingy; derivatives like ethyl ascorbic acid are gentler for beginners. Choose 10% rather than chasing 20%, use it consistently for at least eight weeks, and store the bottle away from sunlight.",
        ],
      },
      {
        heading: "How to layer them without overload",
        paragraphs: [
          "A simple rule: one active in the morning (vitamin C or niacinamide) and one at night (salicylic acid or retinol), with moisturiser and SPF as your constants. If your skin stings, flakes or feels tight, pause the actives for a week and go back to cleanser, moisturiser and sunscreen.",
          "Bring your current products to any GOD branch and our pharmacist will map out a routine that fits your skin, your budget and how much time you will realistically spend. That conversation is free — and usually worth more than another bottle.",
        ],
      },
    ],
    takeaway:
      "Niacinamide for balance, salicylic acid for congestion, vitamin C for brightness. Introduce one at a time, keep the routine simple, and ask a pharmacist before mixing strong actives.",
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}
