"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  {
    value: 50,
    suffix: "M+",
    prefix: "$",
    label: "Generated Revenue",
    sublabel: "For our brand partners",
  },
  {
    value: 500,
    suffix: "+",
    prefix: "",
    label: "Campaigns Launched",
    sublabel: "Across 15 industries",
  },
  {
    value: 2.8,
    suffix: "x",
    prefix: "",
    label: "Average ROI",
    sublabel: "Better than paid ads",
    decimals: 1,
  },
  {
    value: 98,
    suffix: "%",
    prefix: "",
    label: "Client Retention",
    sublabel: "They come back for more",
  },
];

function AnimatedCounter({ 
  value, 
  suffix = "", 
  prefix = "",
  decimals = 0,
  inView 
}: { 
  value: number; 
  suffix?: string; 
  prefix?: string;
  decimals?: number;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-tight">
            Results that speak{" "}
            <span className="italic">for themselves.</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1] as const 
              }}
              className="text-center"
            >
              {/* Stat Value */}
              <motion.div
                className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] mb-4"
                style={{
                  background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 50%, #FFB89A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <AnimatedCounter 
                  value={stat.value} 
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimals={stat.decimals}
                  inView={isInView}
                />
              </motion.div>

              {/* Labels */}
              <p className="text-[#1A1A1A] font-semibold mb-1">{stat.label}</p>
              <p className="text-[#666666] text-sm">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
