"use client";

import { motion } from "framer-motion";
import { Target, BarChart3, TrendingUp, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Strategic Matching",
    description: "We analyze your brand DNA and match you with creators whose audience aligns perfectly with your target market. Data-driven selection ensures authentic partnerships that resonate.",
    color: "#B388FF",
    gradient: "from-[#B388FF] to-[#CE93D8]",
  },
  {
    icon: BarChart3,
    title: "Campaign Management",
    description: "From creative briefs to content approval, we orchestrate every detail. Our team manages contracts, timelines, and creator relationships so you can focus on results.",
    color: "#26C6DA",
    gradient: "from-[#26C6DA] to-[#4DD0E1]",
  },
  {
    icon: TrendingUp,
    title: "Performance Tracking",
    description: "Real-time dashboards show exactly how your campaigns perform. Track engagement, conversions, and ROI with granular metrics that prove value.",
    color: "#FF9966",
    gradient: "from-[#FF9966] to-[#FFB89A]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#B388FF]/25 via-[#26C6DA]/20 to-[#FFB89A]/25 blur-3xl" />
        <div className="absolute -bottom-40 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#FFB89A]/25 via-[#CE93D8]/20 to-[#26C6DA]/25 blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-tight">
            Your complete influencer{" "}
            <span className="italic">marketing solution.</span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[#374151] font-[family-name:var(--font-inter)]">
            From strategy to execution, we handle every aspect of your 
            influencer campaigns with precision and creativity.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ 
                y: -14,
                rotate: index % 2 === 0 ? -0.8 : 0.8,
              }}
              className="group relative"
            >
              <div className="rounded-[28px] p-[1px] bg-gradient-to-br from-[#B388FF] via-[#26C6DA] to-[#FFB89A] shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
                <div
                  className="relative rounded-[27px] overflow-hidden p-8 lg:p-10"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.65)",
                  }}
                >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg ring-1 ring-white/30`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-[#111111] mb-4 font-[family-name:var(--font-fraunces)]">
                {service.title}
              </h3>
              <p className="text-[#4B5563] leading-relaxed mb-6 font-[family-name:var(--font-inter)]">
                {service.description}
              </p>

              {/* Link */}
              <motion.a
                href="#contact"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-sm font-semibold font-[family-name:var(--font-inter)]"
                style={{ color: service.color }}
              >
                Learn more
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              {/* Decorative gradient blob */}
              <div
                className={`absolute -z-10 -top-10 -right-10 w-44 h-44 rounded-full bg-gradient-to-br ${service.gradient} opacity-15 blur-3xl group-hover:opacity-30 transition-opacity`}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(179, 136, 255, 0.10) 0%, rgba(38, 198, 218, 0.08) 50%, rgba(255, 184, 154, 0.10) 100%)",
                }}
              />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
