"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const influencerCards = [
  {
    id: 1,
    name: "Diana Hughes",
    followers: "8.4K",
    niche: "FASHION",
    handle: "@beingmommywithstyle",
    avatar: "/herocards/dianahughes.jpg",
    engagement: "3.8%",
    avgLikes: "320",
    campaigns: "25+",
    color: "from-[#FFB89A] to-[#FFAB91]",
    rotation: -8,
    top: "0%",
    left: "5%",
  },
  {
    id: 2,
    name: "Forest Nash",
    followers: "2.8K",
    niche: "FITNESS",
    handle: "@forest.nash",
    avatar: "/herocards/forestnash.jpg",
    engagement: "6.5%",
    avgLikes: "182",
    campaigns: "15+",
    color: "from-[#26C6DA] to-[#4DD0E1]",
    rotation: 6,
    top: "8%",
    left: "45%",
  },
  {
    id: 3,
    name: "Amanda",
    followers: "2.7K",
    niche: "BEAUTY",
    handle: "@mandasays_",
    avatar: "/herocards/amanda.jpg",
    engagement: "5.2%",
    avgLikes: "145",
    campaigns: "10+",
    color: "from-[#B388FF] to-[#CE93D8]",
    rotation: -5,
    top: "35%",
    left: "15%",
  },
  {
    id: 4,
    name: "James Thomas",
    followers: "1.1K",
    niche: "LIFESTYLE",
    handle: "@jamesthomas110",
    avatar: "/herocards/jamesthomas.jpg",
    engagement: "7.1%",
    avgLikes: "78",
    campaigns: "3+",
    color: "from-[#CE93D8] to-[#FFB89A]",
    rotation: 8,
    top: "42%",
    left: "50%",
  },
];

export default function Hero() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const handleCardClick = (id: number) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <section className="relative min-h-screen overflow-visible">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-40 lg:pt-40 lg:pb-48">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] font-[family-name:var(--font-fraunces)] text-[#1A1A1A]"
            >
              Amplify your brand with{" "}
              <span className="italic">creators who convert.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="mt-6 text-lg md:text-xl text-[#374151] max-w-xl mx-auto lg:mx-0 font-[family-name:var(--font-inter)]"
            >
              Data-driven influencer partnerships that drive real results—from 
              awareness to conversion. Launch your campaign in 48 hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#B388FF] to-[#CE93D8] text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow font-[family-name:var(--font-inter)]"
              >
                Start Your Campaign
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#case-study"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold text-lg hover:bg-[#1A1A1A] hover:text-white transition-colors font-[family-name:var(--font-inter)]"
              >
                View Case Studies
              </motion.a>
            </motion.div>
          </div>

          {/* Right - Floating Influencer Cards */}
          <div className="relative h-[600px] lg:h-[700px] overflow-visible">
            <AnimatePresence>
              {influencerCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 60, rotate: card.rotation }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    rotate: activeCard === card.id ? 0 : card.rotation,
                    scale: activeCard === card.id ? 1.15 : 1,
                    zIndex: activeCard === card.id ? 100 : influencerCards.length - index,
                    x: activeCard === card.id ? "10%" : 0,
                  }}
                  transition={{ 
                    duration: 0.5, 
                    delay: activeCard ? 0 : index * 0.1,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  onClick={() => handleCardClick(card.id)}
                  className="absolute cursor-pointer"
                  style={{
                    top: card.top,
                    left: card.left,
                  }}
                >
                  <motion.div
                    animate={{ 
                      y: activeCard === card.id ? 0 : [0, -12, 0],
                    }}
                    transition={{
                      duration: 4 + index * 0.5,
                      repeat: activeCard === card.id ? 0 : Infinity,
                      ease: "easeInOut",
                    }}
                    className={`w-64 md:w-72 lg:w-80 rounded-2xl bg-gradient-to-br ${card.color} p-5 shadow-2xl transition-shadow ${activeCard === card.id ? 'shadow-[0_35px_60px_-15px_rgba(0,0,0,0.4)]' : ''}`}
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-white/70 text-xs uppercase tracking-wider">{card.niche}</p>
                        <p className="text-white font-bold text-xl mt-1">{card.name}</p>
                        <p className="text-white/60 text-sm">{card.handle}</p>
                      </div>
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        {card.avatar ? (
                          <img
                            src={card.avatar}
                            alt={card.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-white text-2xl font-bold">{card.name.charAt(0)}</span>
                        )}
                      </div>
                    </div>

                    {/* Card Stats */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-white/60 text-xs">Followers</p>
                        <p className="text-white font-bold text-lg">{card.followers}</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-white/60 text-xs">Engagement</p>
                        <p className="text-white font-bold text-lg">{card.engagement}</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-white/60 text-xs">Avg. Likes</p>
                        <p className="text-white font-bold text-lg">{card.avgLikes}</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3">
                        <p className="text-white/60 text-xs">Campaigns</p>
                        <p className="text-white font-bold text-lg">{card.campaigns}</p>
                      </div>
                    </div>

                    {/* Click hint */}
                    {activeCard !== card.id && (
                      <p className="text-white/40 text-xs text-center mt-3">Click to expand</p>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
