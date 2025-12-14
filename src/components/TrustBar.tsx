"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const brandCards = [
  { name: "Nike", color: "#B388FF", logo: "/logo/Nike Swoosh.svg", invert: false },
  { name: "Vodafone", color: "#26C6DA", logo: "/logo/Vodafone-OhdwqILat_brandlogos.net.svg", invert: false },
  { name: "HelloFresh", color: "#FFB89A", logo: "/logo/HelloFresh New.svg", invert: false },
  { name: "Monzo", color: "#FF8A80", logo: "/logo/monzo-logo-brandlogos.net_pbllq0tp0.svg", invert: false },
  { name: "Revolut", color: "#CE93D8", logo: "/logo/Revolut-OnxFhcUcN_brandlogos.net.svg", invert: false },
  { name: "Sky Sports", color: "#4DD0E1", logo: "/logo/sky-sports-2025-logo-brandlogos.net_r92r49cf3.svg", invert: false },
  { name: "Sainsburys", color: "#FFAB91", logo: "/logo/sainsburys-logo-brandlogos.net_pams7ethf.svg", invert: false },
  { name: "Virgin Media", color: "#B388FF", logo: "/logo/virgin-media-logo-brandlogos.net_6jp21ekq1.svg", invert: false },
  { name: "Clarks", color: "#26C6DA", logo: "/logo/clarks-logo-brandlogos.net_rpv19v01j.svg", invert: false },
  { name: "Lush", color: "#FFB89A", logo: "/logo/lush-logo-brandlogos.net_f2nnz4kvn.svg", invert: false },
  { name: "Avon", color: "#FF8A80", logo: "/logo/Avon-O7r9ut2pI_brandlogos.net.svg", invert: false },
  { name: "ITV", color: "#CE93D8", logo: "/logo/itv-logo-brandlogos.net_53zsynhjn.svg", invert: false },
  { name: "Fujifilm", color: "#4DD0E1", logo: "/logo/fujifilm-logo-with-slogan-logo-brandlogos.net_08859t7it.svg", invert: false },
  { name: "Lycamobile", color: "#FFAB91", logo: "/logo/lycamobile-logo-brandlogos.net_606lkk8e5.svg", invert: false },
  { name: "Warburtons", color: "#B388FF", logo: "/logo/warburtons-logo-brandlogos.net_yhzq1ff6j.svg", invert: false },
  { name: "Rolls Royce", color: "#26C6DA", logo: "/logo/rolls-royce-holdings-logo-brandlogos.net_pivudt7gh.svg", invert: false },
];

export default function TrustBar() {
  return (
    <section className="py-4 lg:py-8 relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] mb-6">
            Trusted by leading brands
          </h2>
          <p className="text-lg text-[#374151] max-w-xl mx-auto font-[family-name:var(--font-inter)]">
            From startups to Fortune 500 companies, we help brands connect 
            with the right creators for maximum impact.
          </p>
        </motion.div>
      </div>

      {/* Infinite Scroll Container with 3D perspective */}
      <div 
        className="relative mt-8"
        style={{
          perspective: "1000px",
          perspectiveOrigin: "center center",
        }}
      >
        {/* Row 1 */}
        <div 
          className="flex overflow-hidden group"
          style={{
            transform: "rotateX(10deg) rotateY(-5deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
            {[...brandCards, ...brandCards].map((brand, index) => (
              <motion.div
                key={`row1-${brand.name}-${index}`}
                whileHover={{ 
                  scale: 1.08, 
                  y: -10,
                  zIndex: 50,
                }}
                className="flex-shrink-0 w-[280px] h-[180px] mx-3 rounded-2xl flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300 p-8"
                style={{
                  backgroundColor: brand.color,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                }}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={180}
                  height={80}
                  className={`object-contain max-h-[80px] w-auto ${brand.invert ? 'brightness-0 invert' : ''}`}
                />
              </motion.div>
            ))}
          </div>
          <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
            {[...brandCards, ...brandCards].map((brand, index) => (
              <motion.div
                key={`row1-dup-${brand.name}-${index}`}
                whileHover={{ 
                  scale: 1.08, 
                  y: -10,
                  zIndex: 50,
                }}
                className="flex-shrink-0 w-[280px] h-[180px] mx-3 rounded-2xl flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300 p-8"
                style={{
                  backgroundColor: brand.color,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                }}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={180}
                  height={80}
                  className={`object-contain max-h-[80px] w-auto ${brand.invert ? 'brightness-0 invert' : ''}`}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2 - offset and reverse direction */}
        <div 
          className="flex overflow-hidden group mt-6"
          style={{
            transform: "rotateX(10deg) rotateY(-5deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="flex animate-scroll-reverse group-hover:[animation-play-state:paused]">
            {[...brandCards.slice(8), ...brandCards.slice(0, 8)].map((brand, index) => (
              <motion.div
                key={`row2-${brand.name}-${index}`}
                whileHover={{ 
                  scale: 1.08, 
                  y: -10,
                  zIndex: 50,
                }}
                className="flex-shrink-0 w-[280px] h-[180px] mx-3 rounded-2xl flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300 p-8"
                style={{
                  backgroundColor: brand.color,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                }}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={180}
                  height={80}
                  className={`object-contain max-h-[80px] w-auto ${brand.invert ? 'brightness-0 invert' : ''}`}
                />
              </motion.div>
            ))}
          </div>
          <div className="flex animate-scroll-reverse group-hover:[animation-play-state:paused]">
            {[...brandCards.slice(8), ...brandCards.slice(0, 8)].map((brand, index) => (
              <motion.div
                key={`row2-dup-${brand.name}-${index}`}
                whileHover={{ 
                  scale: 1.08, 
                  y: -10,
                  zIndex: 50,
                }}
                className="flex-shrink-0 w-[280px] h-[180px] mx-3 rounded-2xl flex items-center justify-center cursor-pointer shadow-xl transition-all duration-300 p-8"
                style={{
                  backgroundColor: brand.color,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                }}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={180}
                  height={80}
                  className={`object-contain max-h-[80px] w-auto ${brand.invert ? 'brightness-0 invert' : ''}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
