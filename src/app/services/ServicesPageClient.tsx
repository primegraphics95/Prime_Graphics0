"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function ServicesPageClient() {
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
              What We Offer
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-4">
              Our Services
            </h1>
            <p className="text-[#BDBDBD] text-base lg:text-lg max-w-2xl mx-auto">
              Comprehensive design solutions tailored to help your brand stand
              out and make a lasting impression.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Blocks */}
      {services.map((service, sectionIndex) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${
            sectionIndex % 2 === 0 ? "bg-[#151515]" : "bg-[#0D0D0D]"
          }`}
        >
          <div className="container-main">
            {/* Service Header */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.div variants={fadeInUp} className="max-w-3xl">
                <span className="text-5xl mb-6 block">{service.icon}</span>
                <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-4">
                  {service.title}
                </h2>
                <p className="text-[#BDBDBD] text-base lg:text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
              </motion.div>

              {/* Categories */}
              <motion.div variants={fadeInUp}>
                <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
                  What&apos;s Included
                </h3>
                <div className="flex flex-wrap gap-3 mb-8">
                  {service.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-4 py-2 bg-[#1F1F1F] border border-[#303030] rounded-full text-[#BDBDBD] text-sm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0D0D0D] font-semibold rounded-full hover:bg-[#BDBDBD] transition-colors duration-300 text-sm"
                >
                  Get Started
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>

            {/* Full Portfolio Gallery — NO LIMIT, shows ALL items in this category */}
            <PortfolioGrid
              category={service.title}
              showFilters={false}
            />
          </div>
        </section>
      ))}

      {/* CTA */}
      <CTASection />
    </>
  );
}
