"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const serviceOptions = [
  "Post Design",
  "Logo Design",
  "Print Design",
  "Packaging Design",
  "Brand Identity",
  "Other",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
    const message = encodeURIComponent(
      `Hi! I'm ${formData.name} from ${formData.company}.\n\nService: ${formData.service}\n\nProject Details: ${formData.details}\n\nPhone: ${formData.phone}\nEmail: ${formData.email}`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, "_blank");
  };

  return (
    <motion.form
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Name & Company */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-[#BDBDBD] text-sm font-medium mb-2"
          >
            Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#8A8A8A] focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="block text-[#BDBDBD] text-sm font-medium mb-2"
          >
            Company Name
          </label>
          <input
            type="text"
            id="company"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
            className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#8A8A8A] focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300"
            placeholder="Your company"
          />
        </div>
      </div>

      {/* Phone & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-[#BDBDBD] text-sm font-medium mb-2"
          >
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            required
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#8A8A8A] focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300"
            placeholder="Your phone number"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-[#BDBDBD] text-sm font-medium mb-2"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#8A8A8A] focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300"
            placeholder="Your email address"
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="service"
          className="block text-[#BDBDBD] text-sm font-medium mb-2"
        >
          Service Required *
        </label>
        <select
          id="service"
          required
          value={formData.service}
          onChange={(e) =>
            setFormData({ ...formData, service: e.target.value })
          }
          className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300 appearance-none cursor-pointer"
        >
          <option value="" className="text-[#8A8A8A]">
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option} className="bg-[#1F1F1F]">
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Details */}
      <div>
        <label
          htmlFor="details"
          className="block text-[#BDBDBD] text-sm font-medium mb-2"
        >
          Project Details
        </label>
        <textarea
          id="details"
          rows={5}
          value={formData.details}
          onChange={(e) =>
            setFormData({ ...formData, details: e.target.value })
          }
          className="w-full bg-[#1F1F1F] border border-[#303030] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#8A8A8A] focus:outline-none focus:border-[#8A8A8A] transition-colors duration-300 resize-none"
          placeholder="Tell us about your project..."
        />
      </div>

      {/* Upload */}
      <div>
        <label className="block text-[#BDBDBD] text-sm font-medium mb-2">
          Upload Reference Image
        </label>
        <label
          htmlFor="upload"
          className="flex items-center justify-center gap-3 w-full bg-[#1F1F1F] border border-dashed border-[#303030] rounded-xl px-4 py-8 cursor-pointer hover:border-[#8A8A8A] transition-colors duration-300"
        >
          <svg
            className="w-6 h-6 text-[#8A8A8A]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
            />
          </svg>
          <span className="text-[#8A8A8A] text-sm">
            Click to upload or drag and drop
          </span>
          <input type="file" id="upload" className="hidden" accept="image/*" />
        </label>
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-white text-[#0D0D0D] font-semibold py-4 rounded-full hover:bg-[#BDBDBD] transition-colors duration-300 text-sm"
      >
        Send Message
      </motion.button>
    </motion.form>
  );
}
