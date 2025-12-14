"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Users, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Tell us your goals",
    description: "30-minute strategy session to understand your brand, audience, and objectives.",
    timeline: "Day 1",
    color: "#B388FF",
  },
  {
    number: "02",
    icon: Users,
    title: "Meet your creators",
    description: "We present 5-10 pre-vetted creators with audience insights and performance predictions.",
    timeline: "Days 2-3",
    color: "#26C6DA",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch content",
    description: "Creators produce authentic content aligned with your brand guidelines and platform best practices.",
    timeline: "Days 4-14",
    color: "#FF9966",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Track & scale",
    description: "Monitor performance in real-time and double down on what works with agile optimization.",
    timeline: "Ongoing",
    color: "#F48FB1",
  },
];

export default function Process() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-24"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-tight">
            Launch campaigns in days,{" "}
            <span className="italic">not months.</span>
          </h2>
        </motion.div>

        {/* Process Steps */}
        <div ref={containerRef} className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] as const }}
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 origin-left"
            style={{
              background: "linear-gradient(90deg, #B388FF, #26C6DA, #FF9966, #F48FB1)",
            }}
          />

          {/* Vertical Line - Mobile/Tablet */}
          <div className="lg:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] as const }}
            className="lg:hidden absolute left-6 top-0 bottom-0 w-0.5 origin-top"
            style={{
              background: "linear-gradient(180deg, #B388FF, #26C6DA, #FF9966, #F48FB1)",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.15,
                  ease: [0.4, 0, 0.2, 1] as const 
                }}
                className="relative pl-12 lg:pl-0"
              >
                {/* Connector dot for mobile - on left side */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="lg:hidden absolute left-4 top-8 w-5 h-5 rounded-full z-20 border-4 border-white"
                  style={{ backgroundColor: step.color }}
                />

                {/* Step Card */}
                <motion.div
                  whileHover={{ 
                    y: -12, 
                    scale: 1.02,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card cursor-pointer relative z-10 group"
                  style={{
                    background: "rgba(255, 255, 255, 0.75)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.8)",
                    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.08)",
                    borderRadius: "24px",
                    padding: "24px",
                  }}
                >
                  {/* Large Number */}
                  <motion.div
                    initial={{ opacity: 0.1 }}
                    whileHover={{ opacity: 0.2, scale: 1.1 }}
                    className="text-7xl lg:text-8xl font-bold absolute top-4 right-4 font-[family-name:var(--font-fraunces)] transition-all duration-300"
                    style={{ color: step.color, opacity: 0.1 }}
                  >
                    {step.number}
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow duration-300"
                    style={{ backgroundColor: `${step.color}25` }}
                  >
                    <step.icon className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" style={{ color: step.color }} />
                  </motion.div>

                  {/* Timeline Badge */}
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 font-[family-name:var(--font-inter)] transition-all duration-300"
                    style={{ 
                      backgroundColor: `${step.color}20`,
                      color: step.color,
                    }}
                  >
                    {step.timeline}
                  </motion.span>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#111111] mb-3 font-[family-name:var(--font-fraunces)] group-hover:text-[#1A1A1A] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#4B5563] text-sm leading-relaxed font-[family-name:var(--font-inter)]">
                    {step.description}
                  </p>

                  {/* Hover indicator */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 h-1 rounded-b-3xl"
                    style={{ backgroundColor: step.color }}
                  />
                </motion.div>

                {/* Connector dot for desktop */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full z-20 border-4 border-white"
                  style={{ backgroundColor: step.color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
