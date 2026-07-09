import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About — Prime Graphics",
  description:
    "Learn about Prime Graphics — a premium graphic design agency dedicated to creating powerful brand identities and visual solutions.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
