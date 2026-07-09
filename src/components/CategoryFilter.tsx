"use client";

import { motion } from "framer-motion";
import { portfolioCategories, type PortfolioCategory } from "@/data/portfolio";

interface CategoryFilterProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
  /** Optional: show item count next to each category */
  counts?: Record<string, number>;
}

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
  counts,
}: CategoryFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap justify-center gap-3 mb-12"
    >
      {portfolioCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeCategory === cat
              ? "bg-white text-[#0D0D0D]"
              : "bg-[#1F1F1F] text-[#BDBDBD] border border-[#303030] hover:border-[#8A8A8A] hover:text-white"
          }`}
        >
          {cat}
          {counts && counts[cat] !== undefined && (
            <span className="ml-1.5 text-xs opacity-60">({counts[cat]})</span>
          )}
        </button>
      ))}
    </motion.div>
  );
}
