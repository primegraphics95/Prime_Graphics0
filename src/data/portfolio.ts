/**
 * ============================================================
 * PRIME GRAPHICS — PORTFOLIO DATA
 * ============================================================
 *
 * HOW TO ADD MORE PORTFOLIO IMAGES:
 *
 * 1. Place your image file in the correct public folder:
 *    - Post Design     → public/portfolio/post-design/
 *    - Logo Design     → public/portfolio/logo-design/
 *    - Print Design    → public/portfolio/print-design/
 *    - Packaging Design → public/portfolio/packaging-design/
 *
 * 2. Add a new entry to the portfolioItems array below:
 *    {
 *      id: <next unique number>,
 *      title: "Your Project Title",
 *      category: "Post Design",          // must match one of the categories
 *      image: "/portfolio/post-design/your-image.jpg",
 *      alt: "Description of the image",
 *      description: "Brief project description.",
 *    },
 *
 * 3. That's it! The website will automatically display the new image
 *    in the correct category page and portfolio grid.
 *
 * SUPPORTED IMAGE FORMATS: .jpg, .jpeg, .png, .webp, .avif
 * SUPPORTED ASPECT RATIOS: Square, Portrait, Landscape, Banner — all work.
 * NO LIMITS: You can add as many images as you want per category.
 * ============================================================
 */

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  alt: string;
  description: string;
}

export const portfolioCategories = [
  "All",
  "Post Design",
  "Logo Design",
  "Print Design",
  "Packaging Design",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

/**
 * Helper to get the slug used in service anchors and folder paths.
 * "Post Design" → "post-design"
 */
export function categoryToSlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

/**
 * Get all portfolio items for a given category.
 * Returns ALL items — no limits.
 */
export function getItemsByCategory(category: string): PortfolioItem[] {
  return portfolioItems.filter((item) => item.category === category);
}

// ============================================================
// PORTFOLIO ITEMS
// ============================================================
// Currently using picsum.photos placeholders.
// Replace the `image` paths with your local files, e.g.:
//   image: "/portfolio/post-design/post-01.jpg",
// ============================================================

export const portfolioItems: PortfolioItem[] = [
  // ──────────────────────────────────────────────
  // POST DESIGN (12 items)
  // ──────────────────────────────────────────────
  {
    id: 1,
    title: "Luxury Brand Social Campaign",
    category: "Post Design",
    image: "https://picsum.photos/seed/post01/600/600",
    alt: "Luxury brand social media campaign design",
    description: "A premium social media campaign crafted for a luxury fashion brand.",
  },
  {
    id: 2,
    title: "Modern Instagram Carousel",
    category: "Post Design",
    image: "https://picsum.photos/seed/post02/600/750",
    alt: "Modern Instagram carousel post design",
    description: "Engaging carousel post series designed for maximum engagement.",
  },
  {
    id: 3,
    title: "Advertisement Story Design",
    category: "Post Design",
    image: "https://picsum.photos/seed/post03/600/1067",
    alt: "Story format advertisement design",
    description: "Full-screen story ad designed for Instagram and Facebook.",
  },
  {
    id: 4,
    title: "Promotional Banner Post",
    category: "Post Design",
    image: "https://picsum.photos/seed/post04/800/400",
    alt: "Promotional banner design for social media",
    description: "Wide-format promotional banner for a seasonal sale event.",
  },
  {
    id: 5,
    title: "Product Launch Announcement",
    category: "Post Design",
    image: "https://picsum.photos/seed/post05/600/600",
    alt: "Product launch social media announcement",
    description: "Eye-catching product launch post for a tech startup.",
  },
  {
    id: 6,
    title: "Restaurant Special Offer",
    category: "Post Design",
    image: "https://picsum.photos/seed/post06/600/750",
    alt: "Restaurant special offer social media post",
    description: "Food photography-focused social post for a fine dining restaurant.",
  },
  {
    id: 7,
    title: "Fitness Motivation Post",
    category: "Post Design",
    image: "https://picsum.photos/seed/post07/600/600",
    alt: "Fitness motivation social media graphic",
    description: "Bold motivational design for a fitness brand's daily posts.",
  },
  {
    id: 8,
    title: "Real Estate Listing Ad",
    category: "Post Design",
    image: "https://picsum.photos/seed/post08/800/450",
    alt: "Real estate property listing advertisement",
    description: "Premium property listing post with elegant typography.",
  },
  {
    id: 9,
    title: "E-commerce Flash Sale",
    category: "Post Design",
    image: "https://picsum.photos/seed/post09/600/600",
    alt: "E-commerce flash sale promotional post",
    description: "Urgency-driven flash sale graphic for an online store.",
  },
  {
    id: 10,
    title: "Corporate Event Invitation",
    category: "Post Design",
    image: "https://picsum.photos/seed/post10/600/850",
    alt: "Corporate event invitation post design",
    description: "Elegant event invitation post for a corporate gala.",
  },
  {
    id: 11,
    title: "Beauty Brand Promo",
    category: "Post Design",
    image: "https://picsum.photos/seed/post11/600/750",
    alt: "Beauty brand promotional social media design",
    description: "Minimalist beauty product showcase post with soft tones.",
  },
  {
    id: 12,
    title: "Travel Agency Campaign",
    category: "Post Design",
    image: "https://picsum.photos/seed/post12/800/500",
    alt: "Travel agency social media campaign",
    description: "Wanderlust-inspiring travel package promotion design.",
  },

  // ──────────────────────────────────────────────
  // LOGO DESIGN (12 items)
  // ──────────────────────────────────────────────
  {
    id: 13,
    title: "Elegant Restaurant Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo01/600/500",
    alt: "Elegant restaurant logo design",
    description: "Sophisticated wordmark logo for an upscale dining establishment.",
  },
  {
    id: 14,
    title: "Minimalist Brand Identity",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo02/600/600",
    alt: "Minimalist brand identity logo",
    description: "Clean, geometric logo mark for a modern tech company.",
  },
  {
    id: 15,
    title: "Luxury Corporate Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo03/600/450",
    alt: "Luxury corporate logo design",
    description: "Premium corporate emblem with gold-inspired accents.",
  },
  {
    id: 16,
    title: "Startup Brand Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo04/600/600",
    alt: "Startup brand logo design",
    description: "Dynamic and modern logo for an innovative tech startup.",
  },
  {
    id: 17,
    title: "Boutique Fashion Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo05/600/750",
    alt: "Boutique fashion brand logo",
    description: "Elegant serif-based logo for a high-end fashion boutique.",
  },
  {
    id: 18,
    title: "Organic Food Brand",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo06/600/500",
    alt: "Organic food brand logo design",
    description: "Nature-inspired logo for an organic food company.",
  },
  {
    id: 19,
    title: "Architecture Firm Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo07/600/600",
    alt: "Architecture firm logo design",
    description: "Geometric precision logo for a modern architecture studio.",
  },
  {
    id: 20,
    title: "Fitness Studio Brand",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo08/600/450",
    alt: "Fitness studio logo design",
    description: "Bold, energetic logo for a premium fitness studio.",
  },
  {
    id: 21,
    title: "Coffee Shop Identity",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo09/600/600",
    alt: "Coffee shop brand identity logo",
    description: "Warm, artisanal logo design for a specialty coffee brand.",
  },
  {
    id: 22,
    title: "Dental Clinic Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo10/600/500",
    alt: "Dental clinic professional logo",
    description: "Professional, trust-building logo for a modern dental clinic.",
  },
  {
    id: 23,
    title: "Photography Studio Mark",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo11/600/750",
    alt: "Photography studio logo design",
    description: "Creative monogram logo for a premium photography studio.",
  },
  {
    id: 24,
    title: "Law Firm Corporate Logo",
    category: "Logo Design",
    image: "https://picsum.photos/seed/logo12/600/450",
    alt: "Law firm corporate logo design",
    description: "Authoritative shield-based logo for a corporate law firm.",
  },

  // ──────────────────────────────────────────────
  // PRINT DESIGN (12 items)
  // ──────────────────────────────────────────────
  {
    id: 25,
    title: "Corporate Flyer Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print01/600/850",
    alt: "Corporate flyer design",
    description: "Professional flyer design for corporate conference announcement.",
  },
  {
    id: 26,
    title: "Business Card Collection",
    category: "Print Design",
    image: "https://picsum.photos/seed/print02/800/500",
    alt: "Premium business card collection",
    description: "Elegant business card set with embossed foil accents.",
  },
  {
    id: 27,
    title: "Event Poster Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print03/600/900",
    alt: "Creative event poster design",
    description: "Bold typographic poster for a music festival event.",
  },
  {
    id: 28,
    title: "Brochure Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print04/600/600",
    alt: "Tri-fold brochure design",
    description: "Tri-fold brochure with clean layout for a luxury resort.",
  },
  {
    id: 29,
    title: "Restaurant Menu Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print05/600/850",
    alt: "Premium restaurant menu design",
    description: "Elegant menu layout for an upscale Italian restaurant.",
  },
  {
    id: 30,
    title: "Certificate Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print06/800/550",
    alt: "Professional certificate design",
    description: "Premium certificate template with ornamental borders.",
  },
  {
    id: 31,
    title: "Wedding Invitation Card",
    category: "Print Design",
    image: "https://picsum.photos/seed/print07/600/750",
    alt: "Luxury wedding invitation card",
    description: "Floral watercolor wedding invitation suite.",
  },
  {
    id: 32,
    title: "Roll-Up Banner Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print08/400/900",
    alt: "Roll-up banner stand design",
    description: "Professional roll-up banner for trade show exhibitions.",
  },
  {
    id: 33,
    title: "Book Cover Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print09/600/900",
    alt: "Creative book cover design",
    description: "Captivating book cover for a bestselling fiction novel.",
  },
  {
    id: 34,
    title: "Tuition Cover Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print10/600/850",
    alt: "Tuition center cover page design",
    description: "Colorful, engaging cover design for an educational institution.",
  },
  {
    id: 35,
    title: "Voucher Card Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print11/800/400",
    alt: "Gift voucher card design",
    description: "Premium gift voucher card with elegant gold accents.",
  },
  {
    id: 36,
    title: "Billboard Design",
    category: "Print Design",
    image: "https://picsum.photos/seed/print12/900/400",
    alt: "Large format billboard design",
    description: "High-impact billboard design for a nationwide ad campaign.",
  },

  // ──────────────────────────────────────────────
  // PACKAGING DESIGN (12 items)
  // ──────────────────────────────────────────────
  {
    id: 37,
    title: "Premium Product Packaging",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack01/600/500",
    alt: "Premium product packaging design",
    description: "Luxurious product box design with matte finish mockup.",
  },
  {
    id: 38,
    title: "Food Packaging Label",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack02/600/600",
    alt: "Food packaging label design",
    description: "Vibrant food label for an organic snack brand.",
  },
  {
    id: 39,
    title: "Bottle Label Design",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack03/600/850",
    alt: "Premium bottle label design",
    description: "Elegant wine bottle label with minimalist typography.",
  },
  {
    id: 40,
    title: "Premium Box Packaging",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack04/600/750",
    alt: "Premium gift box packaging design",
    description: "Luxury gift box with foil stamping and embossing.",
  },
  {
    id: 41,
    title: "Coffee Bag Design",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack05/600/700",
    alt: "Specialty coffee bag packaging",
    description: "Artisan coffee bag design with hand-drawn illustrations.",
  },
  {
    id: 42,
    title: "Cosmetic Packaging",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack06/600/600",
    alt: "Luxury cosmetic product packaging",
    description: "Sleek cosmetic packaging for a premium skincare line.",
  },
  {
    id: 43,
    title: "Tea Box Design",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack07/600/500",
    alt: "Premium tea box packaging design",
    description: "Botanical-inspired tea packaging with intricate patterns.",
  },
  {
    id: 44,
    title: "Sticker Label Collection",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack08/800/500",
    alt: "Product sticker label collection",
    description: "A collection of die-cut sticker labels for artisan products.",
  },
  {
    id: 45,
    title: "Pouch Packaging Design",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack09/600/750",
    alt: "Stand-up pouch packaging design",
    description: "Stand-up pouch design for a healthy snack brand.",
  },
  {
    id: 46,
    title: "Supplement Bottle Label",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack10/600/850",
    alt: "Health supplement bottle label",
    description: "Professional supplement label with clean medical aesthetic.",
  },
  {
    id: 47,
    title: "Chocolate Box Design",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack11/600/600",
    alt: "Premium chocolate box packaging",
    description: "Luxurious chocolate gift box with rich, warm tones.",
  },
  {
    id: 48,
    title: "Honey Jar Label",
    category: "Packaging Design",
    image: "https://picsum.photos/seed/pack12/600/500",
    alt: "Artisan honey jar label design",
    description: "Natural honey jar label with rustic, handcrafted style.",
  },
];
