import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact — Prime Graphics",
  description:
    "Get in touch with Prime Graphics for premium graphic design services. Request a free quote for logo design, social media design, print design, or packaging design.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
