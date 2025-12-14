"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, CheckCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Dark Background with animated gradient */}
      <div className="absolute inset-0 bg-[#0D0D0D]" />
      
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 animate-gradient opacity-60"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(255, 213, 79, 0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(255, 153, 102, 0.4) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(76, 175, 80, 0.2) 0%, transparent 40%)",
          backgroundSize: "200% 200%",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Start in 48 hours
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-white leading-tight mb-6"
        >
          Ready to amplify your{" "}
          <span className="italic bg-gradient-to-r from-[#FFD54F] to-[#FF9966] bg-clip-text text-transparent">
            brand&apos;s voice?
          </span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Join 500+ brands who trust us to connect them with creators 
          who drive real business results. No long contracts, no hidden fees.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-10 py-5 rounded-full text-white text-lg font-semibold"
            style={{
              background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
              boxShadow: "0 10px 40px rgba(179, 136, 255, 0.5)",
            }}
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
