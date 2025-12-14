"use client";

import { motion } from "framer-motion";
import { Search, Megaphone, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Search,
    title: "IDENTIFY",
    color: "#B388FF",
  },
  {
    icon: Megaphone,
    title: "AMPLIFY",
    color: "#26C6DA",
  },
  {
    icon: TrendingUp,
    title: "CONVERT",
    color: "#FF9966",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Who We Are Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-sm font-medium text-[#1A1A1A]">
            WHO WE ARE
            <span>→</span>
          </span>
        </motion.div>

        {/* Values Display */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 mb-16"
        >
          {values.map((value, index) => (
            <div key={value.title} className="flex items-center gap-4">
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-fraunces)]"
                style={{ color: value.color }}
              >
                {value.title}
              </motion.span>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center"
                style={{ 
                  borderColor: value.color,
                  backgroundColor: `${value.color}1A`,
                }}
              >
                <value.icon 
                  className="w-6 h-6 md:w-8 md:h-8" 
                  style={{ color: value.color }}
                />
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl text-[#374151] leading-relaxed font-[family-name:var(--font-inter)]">
            MyFann is redefining how brands connect with culture. We combine human insight with smart technology to identify the voices that matter, amplify your message, and drive real conversions for modern brands.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
