import type { Metadata } from "next";
import PortfolioPageClient from "./PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio — Prime Graphics",
  description:
    "Explore our premium design portfolio featuring logo designs, social media graphics, print designs, and packaging designs for businesses worldwide.",
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
