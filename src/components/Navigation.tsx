"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";

const navItems = [
  { name: "Services", href: "/#services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "For Influencers", href: "/for-influencers" },
  { name: "Contact", href: "/#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "top-4 w-[95%] max-w-7xl"
            : "top-0 w-full"
        }`}
      >
        <div 
          className={`transition-all duration-500 ease-in-out ${
            isScrolled
              ? "bg-white/70 backdrop-blur-xl shadow-lg border border-white/20 rounded-full px-6"
              : "bg-transparent px-6 lg:px-8 max-w-7xl mx-auto"
          }`}
        >
          <div className={`flex items-center justify-between ${isScrolled ? "h-16" : "h-20"}`}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold font-[family-name:var(--font-fraunces)]"
              >
                <span className="text-[#121212]">myfann</span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  whileHover={{ y: -2 }}
                  className="text-[#1A1A1A] hover:text-[#B388FF] transition-colors text-sm font-medium font-[family-name:var(--font-inter)]"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <motion.a
                href="/#contact"
                whileHover={{ scale: 1.02, x: 3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold font-[family-name:var(--font-inter)]"
                style={{
                  background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                  boxShadow: "0 10px 30px rgba(179, 136, 255, 0.3)",
                }}
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-medium text-[#1A1A1A] font-[family-name:var(--font-inter)]"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                href="/#contact"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-white text-lg font-semibold mt-4"
                style={{
                  background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                }}
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
