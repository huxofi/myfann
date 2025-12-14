"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const caseStudies = [
  {
    name: "Nike",
    slug: "nike",
    image: "/case/nike.jpg",
    description: "We partnered with Nike to amplify their Air Max campaign through authentic creator content across TikTok and Instagram.",
    stats: [
      { label: "ROAS", value: "4.2x" },
      { label: "VIEWS", value: "12M" },
      { label: "ENGAGEMENT", value: "8.5%" },
    ],
    color: "#B388FF",
  },
  {
    name: "Vodafone",
    slug: "vodafone",
    image: "/case/vodafone.png",
    description: "We helped Vodafone connect with Gen Z audiences through tech-focused creator partnerships and unboxing content.",
    stats: [
      { label: "ROAS", value: "3.8x" },
      { label: "VIEWS", value: "8M" },
      { label: "LOWER CPA", value: "42%" },
    ],
    color: "#E60000",
  },
  {
    name: "HelloFresh",
    slug: "hellofresh",
    image: "/hello/download.jpg",
    description: "We worked with HelloFresh to launch their limited edition Christmas dinner box through micro-influencer partnerships.",
    stats: [
      { label: "ROAS", value: "5.2x" },
      { label: "VIEWS", value: "6M" },
      { label: "LOWER CPA", value: "39%" },
    ],
    color: "#96F082",
  },
  {
    name: "Monzo",
    slug: "monzo",
    image: "/case/monzo.avif",
    description: "We partnered with Monzo to drive app downloads and account signups through finance-focused creator content.",
    stats: [
      { label: "ROAS", value: "6.1x" },
      { label: "SIGNUPS", value: "45K" },
      { label: "LOWER CAC", value: "52%" },
    ],
    color: "#FF8A80",
  },
  {
    name: "Revolut",
    slug: "revolut",
    image: "/case/revolut.png",
    description: "We helped Revolut expand their UK user base through targeted creator campaigns focusing on travel and lifestyle.",
    stats: [
      { label: "ROAS", value: "5.5x" },
      { label: "DOWNLOADS", value: "120K" },
      { label: "LOWER CPA", value: "38%" },
    ],
    color: "#CE93D8",
  },
  {
    name: "Sky Sports",
    slug: "sky-sports",
    image: "/case/sky.jpg",
    description: "We drove subscription growth for Sky Sports through sports influencer partnerships during major tournament seasons.",
    stats: [
      { label: "ROAS", value: "4.8x" },
      { label: "VIEWS", value: "25M" },
      { label: "SUBS GROWTH", value: "18%" },
    ],
    color: "#4DD0E1",
  },
  {
    name: "Sainsburys",
    slug: "sainsburys",
    image: "/case/sainsbury%27s.png",
    description: "We partnered with Sainsbury's to promote their Tu clothing line through fashion and lifestyle creators.",
    stats: [
      { label: "ROAS", value: "3.5x" },
      { label: "VIEWS", value: "9M" },
      { label: "SALES LIFT", value: "24%" },
    ],
    color: "#FFAB91",
  },
  {
    name: "Virgin Media",
    slug: "virgin-media",
    image: "/case/virginmedia.jpg",
    description: "We helped Virgin Media reach new customers through gaming and entertainment creator partnerships.",
    stats: [
      { label: "ROAS", value: "4.1x" },
      { label: "VIEWS", value: "15M" },
      { label: "LOWER CPA", value: "35%" },
    ],
    color: "#B388FF",
  },
  {
    name: "Clarks",
    slug: "clarks",
    image: "/case/clarks.png",
    description: "We revitalized Clarks' brand image with younger audiences through streetwear and fashion creator content.",
    stats: [
      { label: "ROAS", value: "3.9x" },
      { label: "VIEWS", value: "7M" },
      { label: "ENGAGEMENT", value: "6.2%" },
    ],
    color: "#26C6DA",
  },
  {
    name: "Lush",
    slug: "lush",
    image: "/case/lush.png",
    description: "We partnered with Lush to showcase their ethical beauty products through authentic skincare and wellness creators.",
    stats: [
      { label: "ROAS", value: "5.8x" },
      { label: "VIEWS", value: "11M" },
      { label: "SALES LIFT", value: "32%" },
    ],
    color: "#FFB89A",
  },
  {
    name: "Avon",
    slug: "avon",
    image: "/case/avon.jpg",
    description: "We transformed Avon's digital presence with a Social First strategy, activating 300+ micro-creators for Gen Z appeal.",
    stats: [
      { label: "ROAS", value: "4.5x" },
      { label: "IMPRESSIONS", value: "25M" },
      { label: "ENGAGEMENT", value: "19%" },
    ],
    color: "#FF8A80",
  },
  {
    name: "ITV",
    slug: "itv",
    image: "/case/itv.jpg",
    description: "We drove viewership for ITV's new shows through entertainment and reality TV creator partnerships.",
    stats: [
      { label: "ROAS", value: "3.7x" },
      { label: "VIEWS", value: "18M" },
      { label: "TUNE-INS", value: "+28%" },
    ],
    color: "#CE93D8",
  },
  {
    name: "Fujifilm",
    slug: "fujifilm",
    image: "/case/fujifilm.jpg",
    description: "We partnered with Fujifilm to promote their Instax range through photography and lifestyle creator content.",
    stats: [
      { label: "ROAS", value: "4.3x" },
      { label: "VIEWS", value: "5M" },
      { label: "SALES LIFT", value: "41%" },
    ],
    color: "#4DD0E1",
  },
  {
    name: "Lycamobile",
    slug: "lycamobile",
    image: "/case/lyca.png",
    description: "We helped Lycamobile reach international communities through multilingual creator campaigns across Europe.",
    stats: [
      { label: "ROAS", value: "5.1x" },
      { label: "VIEWS", value: "8M" },
      { label: "SIGNUPS", value: "65K" },
    ],
    color: "#FFAB91",
  },
  {
    name: "Warburtons",
    slug: "warburtons",
    image: "/case/warburtons.webp",
    description: "We partnered with Warburtons to showcase their product range through food and family lifestyle creators.",
    stats: [
      { label: "ROAS", value: "3.6x" },
      { label: "VIEWS", value: "4M" },
      { label: "BRAND LIFT", value: "22%" },
    ],
    color: "#B388FF",
  },
  {
    name: "Rolls Royce",
    slug: "rolls-royce",
    image: "/case/rolls.jpg",
    description: "We elevated Rolls-Royce's digital presence through luxury lifestyle and automotive creator partnerships.",
    stats: [
      { label: "ROAS", value: "7.2x" },
      { label: "VIEWS", value: "3M" },
      { label: "LEADS", value: "850" },
    ],
    color: "#26C6DA",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navigation />
      <main 
        className="min-h-screen"
        style={{
          backgroundColor: "#FFDAC1",
          backgroundImage: "radial-gradient(circle at 100% 0%, #FFFFB5 20%, transparent 60%)",
        }}
      >
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto mb-16 lg:mb-24"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-tight mb-6">
              Our <span className="italic text-[#B388FF]">Case Studies</span>
            </h1>
            <p className="text-xl text-[#374151] font-[family-name:var(--font-inter)]">
              Discover how we&apos;ve helped leading brands achieve exceptional results 
              through strategic influencer partnerships.
            </p>
          </motion.div>

          {/* Case Studies Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-8 lg:gap-10"
          >
            {caseStudies.map((study) => (
              <motion.div
                key={study.slug}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                {/* Card Container with Glass Effect */}
                <div 
                  className="rounded-3xl p-6 transition-all duration-300"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.8)",
                    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.08)",
                  }}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-white/20 group-hover:border-[#B388FF]/50 transition-colors duration-300">
                    <img
                      src={study.image}
                      alt={study.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] font-[family-name:var(--font-fraunces)] uppercase tracking-wide">
                      {study.name}
                    </h3>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="w-12 h-12 rounded-full bg-gradient-to-r from-[#B388FF] to-[#CE93D8] flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <ArrowUpRight className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  <p className="text-[#4B5563] mb-6 font-[family-name:var(--font-inter)] leading-relaxed">
                    {study.description}
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-3">
                    {study.stats.map((stat) => (
                      <span
                        key={stat.label}
                        className="px-4 py-2 rounded-full text-sm font-semibold font-[family-name:var(--font-inter)] transition-colors duration-300"
                        style={{
                          backgroundColor: `${study.color}20`,
                          color: study.color,
                        }}
                      >
                        {stat.value} {stat.label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] mb-6">
              Ready to be our next <span className="italic text-[#B388FF]">success story?</span>
            </h2>
            <p className="text-xl text-[#374151] mb-10 font-[family-name:var(--font-inter)]">
              Let&apos;s create a campaign that drives real results for your brand.
            </p>
            <Link href="/#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-lg font-semibold font-[family-name:var(--font-inter)]"
                style={{
                  background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                  boxShadow: "0 10px 40px rgba(179, 136, 255, 0.4)",
                }}
              >
                Start Your Campaign
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}
