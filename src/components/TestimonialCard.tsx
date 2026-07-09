"use client";

import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  company: string;
  rating: number;
  review: string;
  index: number;
}

export default function TestimonialCard({
  name,
  company,
  rating,
  review,
  index,
}: TestimonialCardProps) {
  return (
    <motion.div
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
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-white" : "text-[#303030]"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Review */}
      <p className="text-[#BDBDBD] text-sm leading-relaxed mb-6">
        &ldquo;{review}&rdquo;
      </p>

      {/* Author */}
      <div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#303030] flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="text-white text-sm font-semibold">{name}</p>
            <p className="text-[#8A8A8A] text-xs">{company}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
