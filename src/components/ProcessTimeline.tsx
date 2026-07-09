"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Contact",
    description: "Reach out to us via WhatsApp, email, or our contact form.",
  },
  {
    number: "02",
    title: "Project Discussion",
    description: "We discuss your requirements, goals, and vision in detail.",
  },
  {
    number: "03",
    title: "Research & Planning",
    description: "We research your industry, competitors, and target audience.",
  },
  {
    number: "04",
    title: "Design Concept",
    description: "We create initial design concepts based on our research.",
  },
  {
    number: "05",
    title: "Revisions",
    description: "We refine the design based on your feedback until perfect.",
  },
  {
    number: "06",
    title: "Final Delivery",
    description: "You receive all files in high-resolution, print-ready formats.",
  },
];

export default function ProcessTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {steps.map((step, index) => (
        <motion.div
          key={step.number}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative group"
        >
          <div className="bg-[#1F1F1F] border border-[#303030] rounded-2xl p-8 hover:border-[#8A8A8A]/40 transition-all duration-500 h-full">
            {/* Step Number */}
            <span className="text-5xl lg:text-6xl font-bold text-[#303030] group-hover:text-[#8A8A8A]/30 transition-colors duration-500">
              {step.number}
            </span>

            {/* Content */}
            <h3 className="text-white text-lg font-bold mt-4 mb-2">
              {step.title}
            </h3>
            <p className="text-[#8A8A8A] text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
