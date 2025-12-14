"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CaseStudy() {
  return (
    <section id="case-studies" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/30 backdrop-blur-sm text-sm font-medium text-[#1A1A1A] mb-6">
              Featured Campaign
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-fraunces)] text-[#111111] leading-tight mb-6">
              How HelloFresh drove{" "}
              <span className="italic">5.2x ROI</span> with micro-influencers
            </h2>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["#CreatorEconomy", "#SubscriptionGrowth", "#FoodTech"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/40 text-sm font-medium text-[#1A1A1A] font-[family-name:var(--font-inter)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { value: "5.2x", label: "Return on Investment" },
                { value: "30%", label: "Lower CAC on TikTok" },
                { value: "25%", label: "New Sub Growth" },
              ].map((metric) => (
                <div key={metric.label}>
                  <p className="text-3xl md:text-4xl font-bold text-[#4C1D95] font-[family-name:var(--font-fraunces)]">
                    {metric.value}
                  </p>
                  <p className="text-sm text-[#374151] font-[family-name:var(--font-inter)]">{metric.label}</p>
                </div>
              ))}
            </div>

            <p className="text-lg text-[#374151] mb-8 font-[family-name:var(--font-inter)]">
              We helped HelloFresh shift to a &quot;Creator First&quot; strategy, activating 
              300+ micro-influencers to showcase real cooking routines. This authentic, 
              POV-style content reduced CAC by 30% and drove 5.5M+ organic impressions.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-lg font-semibold font-[family-name:var(--font-inter)]"
              style={{
                background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                boxShadow: "0 10px 30px rgba(179, 136, 255, 0.4)",
              }}
            >
              Read Full Case Study
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
            className="relative"
          >
            {/* Mock Dashboard/Content Grid */}
            <div 
              className="rounded-3xl p-6 shadow-2xl"
              style={{
                background: "rgba(255,255,255, 0.6)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="grid grid-cols-3 gap-4">
                {/* 9 HelloFresh Images in 3x3 Grid */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download.jpg"
                    alt="HelloFresh 1"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download (1).jpg"
                    alt="HelloFresh 2"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download (2).jpg"
                    alt="HelloFresh 3"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download (3).jpg"
                    alt="HelloFresh 4"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download (4).jpg"
                    alt="HelloFresh 5"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/download (5).jpg"
                    alt="HelloFresh 6"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/images.jpg"
                    alt="HelloFresh 7"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/images (1).jpg"
                    alt="HelloFresh 8"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-xl overflow-hidden relative"
                >
                  <img 
                    src="/hello/images (2).jpg"
                    alt="HelloFresh 9"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Stats Bar */}
              <div className="mt-6 pt-6 border-t border-gray-200/50 flex justify-between">
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#20D235]">300+</p>
                  <p className="text-xs text-gray-600">Creators</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#111111]">5.5M</p>
                  <p className="text-xs text-gray-600">Impressions</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#4C1D95]">1.7M</p>
                  <p className="text-xs text-gray-600">Reach</p>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl"
            >
              <p className="text-3xl font-bold text-[#20D235]">+1.7M</p>
              <p className="text-xs text-gray-600">Campaign Reach</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
