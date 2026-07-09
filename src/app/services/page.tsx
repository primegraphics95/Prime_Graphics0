import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services — Prime Graphics",
  description:
    "Professional graphic design services including post design, logo design, print design, and packaging design. Premium quality for your business.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
