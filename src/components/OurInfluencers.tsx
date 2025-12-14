"use client";

import { motion } from "framer-motion";

const videos = [
  { src: "/influ/2cWSIEdaQtsoXUXP9cOivOOLQ.mp4" },
  { src: "/influ/RtH4xdiJxH0dBELRWTvdOoEqMBc.mp4" },
  { src: "/influ/a2eV8Iimze2Qc15OIrwbMJn5Rvk.mp4" },
  { src: "/influ/byOlRDsgQVEnvYM9Nis4WPFHmeU.mp4" },
  { src: "/influ/mlnt8OWD6tvShCiSzdMmslHuPKs.mp4" },
  { src: "/influ/tic0gLc1BwSjQsbmqQctWdaQE.mp4" },
  { src: "/influ/vNrLiepzM8OVjJ4Qnu0w82q151Y.mp4" },
];

export default function OurInfluencers() {
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center max-w-4xl mx-auto mb-14"
        >
          <span className="block text-[#1A1A1A] text-sm font-bold tracking-[0.2em] mb-4 uppercase font-[family-name:var(--font-inter)]">
            Our Influencers
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-[0.95]">
            A glimpse into
            <br />
            <span className="italic">our creators</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden py-8 mask-gradient">
        <div className="flex animate-scroll hover:[animation-play-state:paused] gap-6 w-max px-6">
          {[...videos, ...videos].map((video, index) => (
            <motion.div
              key={`${video.src}-${index}`}
              whileHover={{ y: -10, rotate: -1 }}
              className="w-[260px] sm:w-[300px] md:w-[320px] flex-shrink-0 rounded-[28px] overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.8)",
                boxShadow: "0 12px 36px rgba(31, 38, 135, 0.10)",
              }}
            >
              <div className="relative aspect-[9/16]">
                <video
                  className="w-full h-full object-cover"
                  src={video.src}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
