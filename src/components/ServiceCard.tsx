"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  index: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  index,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={href} className="block group">
        <div className="relative bg-[#1F1F1F] border border-[#303030] rounded-2xl p-8 lg:p-10 h-full overflow-hidden transition-all duration-500 hover:border-[#8A8A8A]/50 hover:bg-[#252525]">
          {/* Subtle glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

          {/* Icon */}
          <div className="relative mb-6">
            <span className="text-4xl">{icon}</span>
          </div>

          {/* Content */}
          <div className="relative">
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:translate-x-1 transition-transform duration-300">
              {title}
            </h3>
            <p className="text-[#BDBDBD] text-sm lg:text-base leading-relaxed mb-6">
              {description}
            </p>

            {/* Learn More */}
            <span className="inline-flex items-center gap-2 text-white text-sm font-semibold">
              Learn More
              <svg
                className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300"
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
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
