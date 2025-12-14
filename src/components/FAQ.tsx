"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "How quickly can we launch a campaign?",
    answer: "Most campaigns can be launched within 2-3 weeks from our initial strategy session. For urgent needs, we offer expedited timelines with our priority service.",
  },
  {
    question: "What types of influencers do you work with?",
    answer: "We work with creators across all tiers—from nano-influencers (1K-10K followers) to mega-influencers (1M+). Our matching process focuses on audience alignment and engagement quality, not just follower count.",
  },
  {
    question: "How do you measure campaign success?",
    answer: "We track comprehensive metrics including reach, engagement rate, click-through rate, conversions, and ROI. Our real-time dashboard gives you full visibility into campaign performance.",
  },
  {
    question: "What platforms do you support?",
    answer: "We manage campaigns across Instagram, TikTok, YouTube, LinkedIn, Twitter, and emerging platforms. Our multi-platform approach ensures maximum reach for your target audience.",
  },
  {
    question: "Do you handle content creation?",
    answer: "Yes! We provide creative briefs, review content before posting, and can coordinate with creators on messaging. We also offer UGC (user-generated content) packages for brands needing additional assets.",
  },
  {
    question: "What's your pricing model?",
    answer: "We offer flexible pricing including monthly retainers, per-campaign fees, and performance-based models. Contact us for a custom quote based on your goals and budget.",
  },
  {
    question: "How do you vet influencers?",
    answer: "Our vetting process includes audience authenticity checks, engagement analysis, brand safety review, and past performance evaluation. We only partner with creators who meet our quality standards.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 lg:py-32 relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-tight mb-6">
              Frequently Asked{" "}
              <span className="italic block">Questions</span>
            </h2>
            <p className="text-lg text-[#666666] mb-8">
              Find answers to common questions about working with MyFann. 
              Can&apos;t find what you&apos;re looking for?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-2 text-[#1A1A1A] font-semibold"
            >
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-medium text-[#1A1A1A] pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-[#B388FF]" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#666666]" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
                    >
                      <div className="px-6 pb-5 text-[#666666]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
