"use client";

import { motion } from "framer-motion";
import CTASection from "@/components/CTASection";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const software = [
  {
    name: "Adobe Photoshop",
    description: "Advanced photo editing and digital composition.",
    abbr: "Ps",
  },
  {
    name: "Adobe Illustrator",
    description: "Vector graphics and logo design.",
    abbr: "Ai",
  },
  {
    name: "Adobe InDesign",
    description: "Print layout and publication design.",
    abbr: "Id",
  },
  {
    name: "Figma",
    description: "UI/UX design and prototyping.",
    abbr: "Fi",
  },
];

const philosophyItems = [
  {
    title: "Purpose-Driven",
    description:
      "Every design element serves a strategic purpose. We don't add things just to look good — every detail is intentional.",
  },
  {
    title: "Less is More",
    description:
      "We believe in the power of minimalism. Clean, uncluttered designs that communicate your message with clarity and impact.",
  },
  {
    title: "Brand Consistency",
    description:
      "We ensure every design aligns perfectly with your brand identity, creating a cohesive visual language across all touchpoints.",
  },
  {
    title: "User-Centered",
    description:
      "Our designs are crafted with your audience in mind. We create visuals that resonate, engage, and inspire action.",
  },
];

export default function AboutPageClient() {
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
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-4">
              Who We Are
            </h1>
            <p className="text-[#BDBDBD] text-base lg:text-lg max-w-2xl mx-auto">
              A passionate team of designers dedicated to crafting premium visual
              experiences that elevate brands and drive business growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-6">
                  Crafting Premium Designs Since Day One
                </h2>
                <div className="space-y-4 text-[#BDBDBD] text-base leading-relaxed">
                  <p>
                    Prime Graphics was founded with a simple but powerful vision:
                    to help businesses stand out through exceptional design. We
                    believe that great design is not just about aesthetics — it&apos;s
                    about strategy, communication, and impact.
                  </p>
                  <p>
                    Over the years, we&apos;ve had the privilege of working with 100+
                    clients across diverse industries, delivering 5000+ designs
                    that have helped businesses attract more customers, build
                    stronger brands, and grow faster.
                  </p>
                  <p>
                    Our commitment to quality, creativity, and client
                    satisfaction has made us a trusted design partner for
                    businesses of all sizes.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="bg-[#1F1F1F] border border-[#303030] rounded-2xl p-10 lg:p-12">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                      100+
                    </div>
                    <div className="text-[#8A8A8A] text-sm">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                      5000+
                    </div>
                    <div className="text-[#8A8A8A] text-sm">Designs Made</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                      5+
                    </div>
                    <div className="text-[#8A8A8A] text-sm">Years Active</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                      98%
                    </div>
                    <div className="text-[#8A8A8A] text-sm">Satisfaction</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#151515] border border-[#303030] rounded-3xl p-12 lg:p-20 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
              <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
                To Empower Businesses Through Exceptional Design
              </h2>
              <p className="text-[#BDBDBD] text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
                We believe every business deserves a premium brand presence. Our
                mission is to make world-class design accessible, delivering
                creative solutions that transform how businesses connect with
                their audience and drive meaningful growth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding bg-[#151515]">
        <div className="container-main">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight">
              Our Design Philosophy
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {philosophyItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-[#1F1F1F] border border-[#303030] rounded-2xl p-8 hover:border-[#8A8A8A]/40 transition-colors duration-500"
              >
                <h3 className="text-white text-xl font-bold mb-3">
                  {item.title}
                </h3>
                <p className="text-[#BDBDBD] text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Software We Use */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-main">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-[#8A8A8A] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Tools
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-poppins)] font-bold text-white tracking-tight">
              Software We Use
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {software.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-[#1F1F1F] border border-[#303030] rounded-2xl p-8 text-center hover:border-[#8A8A8A]/40 transition-all duration-500 group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#303030] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl font-bold">
                    {tool.abbr}
                  </span>
                </div>
                <h3 className="text-white font-bold mb-2">{tool.name}</h3>
                <p className="text-[#8A8A8A] text-sm">{tool.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
