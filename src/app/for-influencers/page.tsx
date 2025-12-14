"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  primaryPlatform: "TikTok" | "Instagram" | "YouTube" | "Twitch" | "Other" | "";
  handle: string;
  followerCount: string;
  niches: string[];
  portfolioUrl: string;
  message: string;
};

const nicheOptions = [
  "Food",
  "Beauty",
  "Fashion",
  "Fitness",
  "Lifestyle",
  "Parenting",
  "Tech",
  "Gaming",
  "Travel",
  "Home",
  "Other",
];

export default function ForInfluencersPage() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    primaryPlatform: "",
    handle: "",
    followerCount: "",
    niches: [],
    portfolioUrl: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const isValid = useMemo(() => {
    const required =
      form.fullName.trim().length > 1 &&
      form.email.trim().length > 3 &&
      form.primaryPlatform !== "" &&
      form.handle.trim().length > 1;
    return required;
  }, [form]);

  const toggleNiche = (niche: string) => {
    setForm((prev) => {
      const has = prev.niches.includes(niche);
      return {
        ...prev,
        niches: has ? prev.niches.filter((n) => n !== niche) : [...prev.niches, niche],
      };
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === "submitting") return;

    try {
      setStatus("submitting");
      const res = await fetch("/api/influencers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        primaryPlatform: "",
        handle: "",
        followerCount: "",
        niches: [],
        portfolioUrl: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 3500);
    }
  };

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
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
              className="text-center max-w-4xl mx-auto mb-14"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 border border-white/60 text-sm font-semibold text-[#1A1A1A] font-[family-name:var(--font-inter)]">
                For Influencers
              </span>
              <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-fraunces)] text-[#1A1A1A] leading-[0.95]">
                Join our <span className="italic">creator roster</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-[#374151] font-[family-name:var(--font-inter)]">
                Get matched with brands that fit your vibe. Share your details below and we’ll reach out when the right opportunities land.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
              >
                <div
                  className="rounded-3xl p-8 lg:p-10"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.8)",
                    boxShadow: "0 12px 36px rgba(31, 38, 135, 0.10)",
                  }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-[#111111] font-[family-name:var(--font-fraunces)] mb-3">
                    Influencer Sign Up
                  </h2>
                  <p className="text-[#4B5563] font-[family-name:var(--font-inter)] mb-8">
                    Tell us about you. We’ll only use this to contact you about relevant campaigns.
                  </p>

                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Full Name *
                        </span>
                        <input
                          value={form.fullName}
                          onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          placeholder="Jane Creator"
                          required
                        />
                      </label>

                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Email *
                        </span>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          placeholder="you@email.com"
                          required
                        />
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Phone (optional)
                        </span>
                        <input
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          placeholder="+44..."
                        />
                      </label>

                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Location (optional)
                        </span>
                        <input
                          value={form.location}
                          onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          placeholder="London, UK"
                        />
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Primary Platform *
                        </span>
                        <select
                          value={form.primaryPlatform}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              primaryPlatform: e.target.value as FormState["primaryPlatform"],
                            }))
                          }
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          required
                        >
                          <option value="">Select...</option>
                          <option value="TikTok">TikTok</option>
                          <option value="Instagram">Instagram</option>
                          <option value="YouTube">YouTube</option>
                          <option value="Twitch">Twitch</option>
                          <option value="Other">Other</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                          Handle / Link *
                        </span>
                        <input
                          value={form.handle}
                          onChange={(e) => setForm((p) => ({ ...p, handle: e.target.value }))}
                          className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                          placeholder="@yourhandle or profile URL"
                          required
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                        Follower Count (optional)
                      </span>
                      <input
                        value={form.followerCount}
                        onChange={(e) => setForm((p) => ({ ...p, followerCount: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                        placeholder="e.g. 25,000"
                      />
                    </label>

                    <div>
                      <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-3">
                        Niches (optional)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {nicheOptions.map((niche) => {
                          const active = form.niches.includes(niche);
                          return (
                            <button
                              key={niche}
                              type="button"
                              onClick={() => toggleNiche(niche)}
                              className="px-3 py-2 rounded-full text-sm font-semibold border transition-colors font-[family-name:var(--font-inter)]"
                              style={
                                active
                                  ? {
                                      background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                                      borderColor: "transparent",
                                      color: "white",
                                    }
                                  : {
                                      background: "rgba(255,255,255,0.55)",
                                      borderColor: "rgba(255,255,255,0.75)",
                                      color: "#111111",
                                    }
                              }
                            >
                              {niche}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                        Portfolio / Media Kit (optional)
                      </span>
                      <input
                        value={form.portfolioUrl}
                        onChange={(e) => setForm((p) => ({ ...p, portfolioUrl: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                        placeholder="https://..."
                      />
                    </label>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)] mb-2">
                        Anything else? (optional)
                      </span>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)] min-h-[120px]"
                        placeholder="Tell us what brands you love, typical rates, examples of top-performing content..."
                      />
                    </label>

                    <div className="pt-2 flex items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={!isValid || status === "submitting"}
                        className="inline-flex items-center justify-center px-7 py-4 rounded-full text-white text-base font-semibold font-[family-name:var(--font-inter)] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                          background: "linear-gradient(135deg, #B388FF 0%, #CE93D8 100%)",
                          boxShadow: "0 10px 30px rgba(179, 136, 255, 0.35)",
                        }}
                      >
                        {status === "submitting" ? "Submitting..." : "Sign Up"}
                      </motion.button>

                      {status === "success" && (
                        <span className="text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)]">
                          Submitted! We’ll be in touch.
                        </span>
                      )}
                      {status === "error" && (
                        <span className="text-sm font-semibold text-[#111111] font-[family-name:var(--font-inter)]">
                          Something went wrong. Try again.
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
                className="space-y-6"
              >
                <div
                  className="rounded-3xl p-8"
                  style={{
                    background: "rgba(255, 255, 255, 0.55)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    boxShadow: "0 12px 36px rgba(31, 38, 135, 0.08)",
                  }}
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-[family-name:var(--font-fraunces)] mb-3">
                    What happens next?
                  </h3>
                  <div className="space-y-3 text-[#374151] font-[family-name:var(--font-inter)]">
                    <p>We review applications weekly.</p>
                    <p>We match creators to campaigns based on audience fit and content style.</p>
                    <p>You’ll get briefed, contracted, and paid on time — every time.</p>
                  </div>
                </div>

                <div
                  className="rounded-3xl p-8"
                  style={{
                    background: "rgba(255, 255, 255, 0.55)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    boxShadow: "0 12px 36px rgba(31, 38, 135, 0.08)",
                  }}
                >
                  <h3 className="text-2xl font-bold text-[#111111] font-[family-name:var(--font-fraunces)] mb-3">
                    Tips to get accepted
                  </h3>
                  <div className="space-y-3 text-[#374151] font-[family-name:var(--font-inter)]">
                    <p>Share your best-performing profile link.</p>
                    <p>Tell us your niche and what your audience loves.</p>
                    <p>Include a media kit/portfolio if you have one.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
