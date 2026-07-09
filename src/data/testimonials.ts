export interface Testimonial {
  id: number;
  name: string;
  company: string;
  rating: number;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "Bloom Cosmetics",
    rating: 5,
    review:
      "Prime Graphics transformed our brand identity completely. The logo and packaging designs exceeded our expectations. Truly premium quality work!",
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "TechFlow Solutions",
    rating: 5,
    review:
      "Incredible attention to detail and fast turnaround. Our social media engagement doubled after using their post designs. Highly recommended!",
  },
  {
    id: 3,
    name: "Amanda Peters",
    company: "The Urban Kitchen",
    rating: 5,
    review:
      "The menu and branding designs they created for our restaurant are absolutely stunning. Customers always compliment our brand aesthetic.",
  },
  {
    id: 4,
    name: "David Williams",
    company: "Elite Fitness",
    rating: 5,
    review:
      "Working with Prime Graphics has been a game-changer for our marketing. Professional, creative, and always delivers on time.",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    company: "Luxe Interiors",
    rating: 5,
    review:
      "From business cards to roll-up banners, every print design has been flawless. They truly understand premium design aesthetics.",
  },
  {
    id: 6,
    name: "James Taylor",
    company: "Fresh Harvest Foods",
    rating: 5,
    review:
      "The packaging designs for our product line were exceptional. Sales increased noticeably after the rebrand. Outstanding work!",
  },
];
