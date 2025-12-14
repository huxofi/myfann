"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "MyFann transformed our influencer strategy completely. We saw a 300% increase in engagement within the first month. Their team is incredibly responsive and data-driven.",
    name: "SARAH MITCHELL",
    company: "TechFlow",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
  },
  {
    quote: "The ROI we've achieved with MyFann is unmatched. They found creators who truly understand our brand and audience. Best marketing investment we've made.",
    name: "MARCUS CHEN",
    company: "GlowBeauty",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
  },
  {
    quote: "Working with MyFann feels like having an extension of our team. They handle everything from creator vetting to campaign optimization seamlessly.",
    name: "EMILY RODRIGUEZ",
    company: "FitLife",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
  },
  {
    quote: "We've tried other agencies before, but MyFann's approach is different. They focus on authentic partnerships that actually drive conversions, not just vanity metrics.",
    name: "DAVID PARK",
    company: "EcoWear",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
  },
  {
    quote: "The analytics dashboard alone is worth it. We can see exactly how each creator performs and make data-driven decisions in real-time.",
    name: "JESSICA THOMPSON",
    company: "FoodieBox",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <span className="block text-[#1A1A1A] text-sm font-bold tracking-[0.2em] mb-4 uppercase font-[family-name:var(--font-inter)]">
            Testimonials
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-[0.9] uppercase">
            Don&apos;t just take our
            <br />
            word for it...
          </h2>
        </motion.div>
      </div>

      {/* Testimonials Marquee - Full Width */}
      <div className="relative w-full overflow-hidden py-10">
        <div className="flex animate-scroll hover:[animation-play-state:paused] gap-8 w-max">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <motion.div
              key={`${testimonial.name}-${index}`}
              whileHover={{ y: -8, rotate: -1 }}
              className="w-[450px] flex-shrink-0 rounded-[32px] p-10 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #FFB5A7 0%, #FFCDB2 50%, #FFD6A5 100%)",
              }}
            >
              {/* Author Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-white/30 flex-shrink-0 border-2 border-white/50">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-lg uppercase tracking-wide font-[family-name:var(--font-inter)]">{testimonial.name}</p>
                  <p className="text-[#4B5563] font-medium font-[family-name:var(--font-inter)]">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <p className="text-[#1A1A1A]/90 text-lg leading-relaxed font-medium font-[family-name:var(--font-inter)]">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
