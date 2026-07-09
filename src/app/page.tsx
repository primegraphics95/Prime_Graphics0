"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";
import ServiceCard from "@/components/ServiceCard";
import PortfolioGrid from "@/components/PortfolioGrid";
import TestimonialCard from "@/components/TestimonialCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import {
  fadeInUp,
  staggerContainer,
  slideInLeft,
  slideInRight,
} from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const whyChooseItems = [
  {
    title: "Premium Quality",
    description: "Every design is crafted to the highest standards of excellence.",
    icon: "◆",
  },
  {
    title: "Fast Delivery",
    description: "Quick turnaround without compromising on quality.",
    icon: "⚡",
  },
  {
    title: "Creative Concepts",
    description: "Fresh, innovative ideas that make your brand stand out.",
    icon: "✦",
  },
  {
    title: "Modern Designs",
    description: "Contemporary aesthetics that keep your brand relevant.",
    icon: "◈",
  },
  {
    title: "Marketing Focused",
    description: "Designs strategically crafted to drive results and growth.",
    icon: "◎",
  },
  {
    title: "Unlimited Revisions",
    description: "We refine until you're completely satisfied with the result.",
    icon: "∞",
  },
  {
    title: "Professional Communication",
    description: "Clear, responsive, and transparent throughout the process.",
    icon: "◉",
  },
  {
    title: "High Resolution Files",
    description: "Print-ready files in all formats you need for any use.",
    icon: "▣",
  },
];

const heroImages = [
  "https://picsum.photos/seed/hero1/500/600",
  "https://picsum.photos/seed/hero2/500/600",
  "https://picsum.photos/seed/hero3/500/600",
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP scroll-triggered reveals
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Parallax on hero images
      if (heroRef.current) {
        gsap.to(".hero-parallax", {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionsRef}>
      {/* ===== HERO SECTION ===== */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-[#0D0D0D] to-[#151515] pointer-events-none" />

        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-5rem)]">
            {/* Left Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={slideInLeft}>
                <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.25em] uppercase mb-6">
                  Premium Design Agency
                </span>
              </motion.div>

              <motion.h1
                variants={slideInLeft}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight leading-[1.1] mb-6"
              >
                DESIGNS THAT
                <br />
                BUILD POWERFUL
                <br />
                <span className="text-[#BDBDBD]">BRANDS.</span>
              </motion.h1>

              <motion.p
                variants={slideInLeft}
                className="text-[#BDBDBD] text-base lg:text-lg leading-relaxed max-w-lg mb-10"
              >
                Premium graphic design solutions for businesses that want to
                stand out, attract more customers, and grow faster.
              </motion.p>

              <motion.div
                variants={slideInLeft}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#0D0D0D] font-semibold rounded-full hover:bg-[#BDBDBD] transition-colors duration-300 text-sm"
                >
                  View Portfolio
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-semibold rounded-full border border-[#303030] hover:border-white transition-colors duration-300 text-sm"
                >
                  Get Free Quote
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Hero Mockup Area */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="hero-parallax relative w-full max-w-lg">
                {/* Main Image */}
                <div className="relative z-20 rounded-2xl overflow-hidden border border-[#303030] shadow-2xl shadow-black/50">
                  <Image
                    src={heroImages[0]}
                    alt="Portfolio showcase"
                    width={500}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                    unoptimized
                  />
                </div>

                {/* Floating Card 1 */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-6 -right-6 z-30 w-40 h-40 rounded-xl overflow-hidden border border-[#303030] shadow-xl shadow-black/40"
                >
                  <Image
                    src={heroImages[1]}
                    alt="Design preview"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </motion.div>

                {/* Floating Card 2 */}
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-4 -left-8 z-30 w-36 h-48 rounded-xl overflow-hidden border border-[#303030] shadow-xl shadow-black/40"
                >
                  <Image
                    src={heroImages[2]}
                    alt="Design preview"
                    width={144}
                    height={192}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </motion.div>

                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-20 lg:py-24 bg-[#151515] border-y border-[#303030]/30">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            <AnimatedCounter end={100} suffix="+" label="Happy Clients" />
            <AnimatedCounter end={5000} suffix="+" label="Designs Completed" />
            <AnimatedCounter end={5} suffix="+" label="Years Experience" />
            <AnimatedCounter end={98} suffix="%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* ===== OUR SERVICES SECTION ===== */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-main">
          <SectionHeading
            subtitle="What We Do"
            title="Our Services"
            description="We provide premium design solutions tailored to elevate your brand and drive business growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={`/services#${service.id}`}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PORTFOLIO SECTION ===== */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <SectionHeading
            subtitle="Our Work"
            title="Featured Portfolio"
            description="A curated selection of our best work across branding, digital, print, and packaging design."
          />

          <PortfolioGrid previewLimit={8} />

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-full border border-[#303030] hover:border-white transition-colors duration-300 text-sm"
            >
              View All Projects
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
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US SECTION ===== */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-main">
          <SectionHeading
            subtitle="Why Us"
            title="Why Choose Prime Graphics"
            description="We combine creativity, strategy, and precision to deliver designs that make an impact."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-[#1F1F1F] border border-[#303030] rounded-2xl p-6 hover:border-[#8A8A8A]/40 transition-all duration-500 group"
              >
                <span className="text-2xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <h3 className="text-white text-base font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-[#8A8A8A] text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WORK PROCESS SECTION ===== */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <SectionHeading
            subtitle="How We Work"
            title="Our Process"
            description="A streamlined workflow designed to deliver exceptional results, every single time."
          />

          <ProcessTimeline />
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-main">
          <SectionHeading
            subtitle="Client Reviews"
            title="What Our Clients Say"
            description="Don't just take our word for it — hear from the businesses we've helped grow."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                company={testimonial.company}
                rating={testimonial.rating}
                review={testimonial.review}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <SectionHeading
            subtitle="FAQ"
            title="Frequently Asked Questions"
            description="Got questions? We've got answers. Find everything you need to know below."
          />

          <FAQSection />
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </div>
  );
}
