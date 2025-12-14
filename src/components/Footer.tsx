"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram, Linkedin, Twitter, Youtube, ArrowRight } from "lucide-react";

const footerLinks = {
  company: [
    { name: "Services", href: "/#services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "For Influencers", href: "/for-influencers" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ],
  resources: [
    { name: "FAQs", href: "/#faq" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "For Influencers", href: "/for-influencers" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/myfann_official/", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold font-[family-name:var(--font-fraunces)] text-[#B388FF]">myfann</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Influencer marketing that drives ROI. We connect brands with 
              authentic creators who deliver real results.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B388FF] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 3 }}
                    className="text-gray-400 hover:text-[#B388FF] transition-colors text-sm"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 3 }}
                    className="text-gray-400 hover:text-[#B388FF] transition-colors text-sm"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <p className="text-white font-medium">Email</p>
                <a href="mailto:hello@myfann.com" className="hover:text-[#B388FF] transition-colors">
                  hello@myfann.com
                </a>
              </li>
              <li>
                <p className="text-white font-medium">Phone</p>
                <a href="tel:+15551234567" className="hover:text-[#B388FF] transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <p className="text-white font-medium">Office</p>
                <p>Soho, London, remote</p>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-white font-medium mb-3">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm focus:outline-none focus:border-[#B388FF] transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-[#B388FF] to-[#CE93D8] flex items-center justify-center"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 MyFann. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[#B388FF] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#B388FF] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#B388FF] transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
