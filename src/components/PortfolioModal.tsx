"use client";

import { useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";

interface PortfolioModalProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function PortfolioModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: PortfolioModalProps) {
  const current = items[currentIndex];
  const total = items.length;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0)
        onNavigate(currentIndex - 1);
      if (e.key === "ArrowRight" && currentIndex < total - 1)
        onNavigate(currentIndex + 1);
    },
    [currentIndex, total, onClose, onNavigate]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Dark blurred background overlay */}
      <div className="absolute inset-0 bg-[#0D0D0D]/85 backdrop-blur-xl" />

      {/* Modal Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[900px] max-h-[85vh] bg-[#151515] border border-[#303030] rounded-2xl overflow-hidden flex flex-col"
          style={{ width: "min(900px, 92vw)" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar — counter + close */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#303030]/50">
            <span className="text-[#8A8A8A] text-sm font-medium">
              {currentIndex + 1} / {total}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#1F1F1F] transition-colors text-[#8A8A8A] hover:text-white"
              aria-label="Close modal"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Image area */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#0D0D0D] overflow-hidden">
            <Image
              src={current.image}
              alt={current.alt}
              width={900}
              height={900}
              className="max-w-full max-h-[60vh] w-auto h-auto object-contain"
              style={{ display: "block" }}
              unoptimized
            />

            {/* Previous Arrow */}
            {currentIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(currentIndex - 1);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-[#1F1F1F]/80 border border-[#303030] text-white hover:bg-[#303030] transition-colors"
                aria-label="Previous image"
              >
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
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}

            {/* Next Arrow */}
            {currentIndex < total - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(currentIndex + 1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-[#1F1F1F]/80 border border-[#303030] text-white hover:bg-[#303030] transition-colors"
                aria-label="Next image"
              >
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Info Bar — title, category, description */}
          <div className="px-6 py-5 border-t border-[#303030]/50">
            <span className="text-[#8A8A8A] text-xs font-semibold tracking-[0.2em] uppercase">
              {current.category}
            </span>
            <h3 className="text-white text-lg font-bold mt-1">
              {current.title}
            </h3>
            {current.description && (
              <p className="text-[#BDBDBD] text-sm mt-2 leading-relaxed">
                {current.description}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
