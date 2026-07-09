"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PortfolioCardProps {
  title: string;
  category: string;
  image: string;
  alt: string;
  index: number;
  onClick: () => void;
}

export default function PortfolioCard({
  title,
  category,
  image,
  alt,
  index,
  onClick,
}: PortfolioCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.03, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="break-inside-avoid mb-4 group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-xl bg-[#1F1F1F] border border-[#303030] hover:border-[#8A8A8A]/40 transition-colors duration-500">
        {/* Image — natural aspect ratio, no cropping */}
        <Image
          src={image}
          alt={alt}
          width={600}
          height={600}
          className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
          style={{ display: "block" }}
          unoptimized
        />

        {/* Glassmorphism Hover Overlay */}
        <div className="absolute inset-0 bg-[#0D0D0D]/0 group-hover:bg-[#0D0D0D]/75 backdrop-blur-0 group-hover:backdrop-blur-[2px] transition-all duration-400 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
            <span className="text-[#8A8A8A] text-xs font-semibold tracking-[0.2em] uppercase block text-center">
              {category}
            </span>
            <h3 className="text-white text-lg font-bold mt-2 mb-4 text-center px-4">
              {title}
            </h3>
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 text-white text-sm font-medium border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-[#0D0D0D] transition-colors duration-300">
                View Project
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
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
