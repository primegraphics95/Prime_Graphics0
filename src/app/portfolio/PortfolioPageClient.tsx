"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTASection from "@/components/CTASection";
import { fadeInUp } from "@/lib/animations";

export default function PortfolioPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#0D0D0D]">
        <div className="container-main">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.25em] uppercase mb-4">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-4">
              Portfolio
            </h1>
            <p className="text-[#BDBDBD] text-base lg:text-lg max-w-2xl mx-auto">
              A showcase of our finest work — from bold brand identities to
              stunning packaging and everything in between.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <PortfolioGrid />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
