export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "How long does a design take?",
    answer:
      "Turnaround time depends on the complexity of the project. Simple designs like social media posts typically take 1-2 business days, while more complex projects like brand identity or packaging designs may take 3-7 business days. We always discuss timelines before starting a project.",
  },
  {
    id: 2,
    question: "How many revisions do I get?",
    answer:
      "We offer unlimited revisions to ensure you're completely satisfied with the final design. We work closely with you throughout the process to refine every detail until it meets your vision perfectly.",
  },
  {
    id: 3,
    question: "What file formats will I receive?",
    answer:
      "You'll receive all the file formats you need, including high-resolution PNG, JPG, PDF, and vector formats like AI, EPS, and SVG. We also provide editable source files upon request so you have full flexibility.",
  },
  {
    id: 4,
    question: "Can you redesign my old design?",
    answer:
      "Absolutely! We specialize in redesigning and modernizing existing designs. Whether it's a logo refresh, brand update, or complete redesign, we can elevate your current visuals to a premium standard while maintaining brand recognition.",
  },
  {
    id: 5,
    question: "Do you offer monthly design packages?",
    answer:
      "Yes, we offer flexible monthly design packages tailored to your business needs. These packages are perfect for businesses that need ongoing design support for social media, marketing materials, and brand consistency. Contact us for custom package details.",
  },
  {
    id: 6,
    question: "How can I contact you?",
    answer:
      "You can reach us through multiple channels! Send us a message on WhatsApp for quick responses, email us directly, or fill out the contact form on our website. We also respond to messages on Facebook and Instagram. We typically respond within a few hours.",
  },
];
