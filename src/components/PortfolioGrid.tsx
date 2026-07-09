"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PortfolioCard from "./PortfolioCard";
import PortfolioModal from "./PortfolioModal";
import CategoryFilter from "./CategoryFilter";
import {
  portfolioItems,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";

interface PortfolioGridProps {
  /** Optional: pre-filter to a specific category (hides filter bar) */
  category?: string;
  /** Optional: show category filter bar (default: true) */
  showFilters?: boolean;
  /** Optional: limit items shown on homepage preview. No limit by default. */
  previewLimit?: number;
}

export default function PortfolioGrid({
  category,
  showFilters = true,
  previewLimit,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  // If a fixed category is provided (e.g. service pages), use it.
  // Otherwise use the filter bar selection.
  let filtered: PortfolioItem[];
  if (category) {
    filtered = portfolioItems.filter((item) => item.category === category);
  } else {
    filtered =
      activeCategory === "All"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeCategory);
  }

  // Only apply limit for homepage preview — no limit on category/portfolio pages
  const displayed = previewLimit ? filtered.slice(0, previewLimit) : filtered;

  return (
    <>
      {/* Category Filter Bar — hidden when showing a fixed category */}
      {showFilters && !category && (
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      )}

      {/* Pinterest-style Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
        <AnimatePresence mode="popLayout">
          {displayed.map((item, index) => (
            <PortfolioCard
              key={item.id}
              title={item.title}
              category={item.category}
              image={item.image}
              alt={item.alt}
              index={index}
              onClick={() =>
                setModalIndex(displayed.findIndex((d) => d.id === item.id))
              }
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {displayed.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[#8A8A8A] text-lg">
            No projects found in this category yet.
          </p>
        </div>
      )}

      {/* Portfolio Modal */}
      <AnimatePresence>
        {modalIndex !== null && (
          <PortfolioModal
            items={displayed}
            currentIndex={modalIndex}
            onClose={() => setModalIndex(null)}
            onNavigate={setModalIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
