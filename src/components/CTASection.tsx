"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#151515] border border-[#303030] rounded-3xl p-12 lg:p-20 text-center overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-white/[0.01] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              READY TO ELEVATE
              <br />
              YOUR BRAND?
            </h2>
            <p className="text-[#BDBDBD] text-base lg:text-lg max-w-xl mx-auto mb-10">
              Let&apos;s create something extraordinary together. Get in touch and
              let&apos;s discuss your next project.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-[#0D0D0D] font-semibold rounded-full hover:bg-[#BDBDBD] transition-colors duration-300 text-sm"
              >
                Get Free Quote
              </Link>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-transparent text-white font-semibold rounded-full border border-[#303030] hover:border-white transition-colors duration-300 text-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
