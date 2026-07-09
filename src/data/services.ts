export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  categories: string[];
}

export const services: ServiceItem[] = [
  {
    id: "post-design",
    title: "Post Design",
    description:
      "Social media graphics, advertisements, carousel posts, stories, and promotional designs.",
    icon: "📱",
    categories: [
      "Facebook Posts",
      "Instagram Posts",
      "Story Designs",
      "Advertisement Designs",
      "Carousel Designs",
      "Promotional Graphics",
    ],
  },
  {
    id: "logo-design",
    title: "Logo Design",
    description:
      "Modern logos, luxury logos, restaurant logos, corporate logos, minimal logos, and brand identity.",
    icon: "✦",
    categories: [
      "Modern Logos",
      "Luxury Logos",
      "Restaurant Logos",
      "Corporate Logos",
      "Minimal Logos",
      "Brand Identity",
    ],
  },
  {
    id: "print-design",
    title: "Print Design",
    description:
      "Tuition cover designs, book covers, flyers, posters, business cards, menus, certificates, banners, brochures, invitation cards, voucher cards, and roll-up banners.",
    icon: "🖨",
    categories: [
      "Tuition Cover Designs",
      "Book Cover Designs",
      "Flyers",
      "Posters",
      "Business Cards",
      "Roll-Up Banners",
      "Certificates",
      "Menus",
      "Invitation Cards",
      "Brochures",
      "Voucher Cards",
      "Billboards",
    ],
  },
  {
    id: "packaging-design",
    title: "Packaging Design",
    description:
      "Product labels, food packaging, box designs, bottle labels, sticker labels, and pouch designs.",
    icon: "📦",
    categories: [
      "Product Labels",
      "Food Packaging",
      "Box Designs",
      "Bottle Labels",
      "Sticker Labels",
      "Pouch Designs",
    ],
  },
];
