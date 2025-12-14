"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

type BrandRequestForm = {
  brandName: string;
  contactName: string;
  email: string;
  message: string;
};

function isContactTriggerAnchor(el: Element | null) {
  if (!el) return false;
  const a = el.closest(
    'a[href="#contact"], a[href="/#contact"], a[href$="#contact"]'
  );
  return Boolean(a);
}

export default function BrandRequestProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [form, setForm] = useState<BrandRequestForm>({
    brandName: "",
    contactName: "",
    email: "",
    message: "",
  });

  const isValid = useMemo(() => {
    return (
      form.brandName.trim().length > 1 &&
      form.contactName.trim().length > 1 &&
      form.email.trim().length > 3 &&
      form.message.trim().length > 5
    );
  }, [form]);

  const close = useCallback(() => {
    setOpen(false);
    setStatus("idle");
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    if (typeof window === "undefined") return;
    const shouldOpen = window.sessionStorage.getItem("open-brand-request") === "1";
    if (!shouldOpen) return;
    window.sessionStorage.removeItem("open-brand-request");
    setOpen(true);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!isContactTriggerAnchor(target)) return;
      e.preventDefault();
      if (typeof window === "undefined") return;

      if (pathname !== "/") {
        window.sessionStorage.setItem("open-brand-request", "1");
        router.push("/#contact");
        return;
      }

      if (window.location.hash !== "#contact") {
        window.location.hash = "contact";
      }

      setOpen(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const onOpenEvent = () => setOpen(true);

    document.addEventListener("click", onDocClick, true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-brand-request", onOpenEvent as EventListener);

    return () => {
      document.removeEventListener("click", onDocClick, true);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-brand-request", onOpenEvent as EventListener);
    };
  }, [close, pathname, router]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === "submitting") return;

    try {
      setStatus("submitting");
      const res = await fetch("/api/brand-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ brandName: "", contactName: "", email: "", message: "" });
      setTimeout(() => close(), 1200);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <>
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <div className="absolute inset-0 bg-black/40" onClick={close} />

            <div className="absolute inset-0 flex items-center justify-center px-6">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] as const }}
                className="w-full max-w-xl rounded-3xl p-[1px]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(179,136,255,0.9), rgba(38,198,218,0.75), rgba(255,184,154,0.85))",
                }}
              >
                <div
                  className="relative rounded-[23px] p-8 md:p-10"
                  style={{
                    background: "rgba(255, 255, 255, 0.75)",
                    backdropFilter: "blur(18px)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                  }}
                >
                  <button
                    type="button"
                    onClick={close}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/70 border border-white/70 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5 text-[#121212]" />
                  </button>

                  <div className="mb-7">
                    <h3 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-fraunces)] text-[#121212]">
                      Work with us
                    </h3>
                    <p className="mt-3 text-[#374151] font-[family-name:var(--font-inter)]">
                      Share a few details and we’ll get back to you.
                    </p>
                  </div>

                  <form onSubmit={onSubmit} className="space-y-4">
                    <label className="block">
                      <span className="block text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)] mb-2">
                        Brand name
                      </span>
                      <input
                        value={form.brandName}
                        onChange={(e) => setForm((p) => ({ ...p, brandName: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                        placeholder="Your brand"
                        required
                      />
                    </label>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)] mb-2">
                        Your name
                      </span>
                      <input
                        value={form.contactName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, contactName: e.target.value }))
                        }
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                        placeholder="Jane Doe"
                        required
                      />
                    </label>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)] mb-2">
                        Work email
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)]"
                        placeholder="name@brand.com"
                        required
                      />
                    </label>

                    <label className="block">
                      <span className="block text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)] mb-2">
                        What are you looking to achieve?
                      </span>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-white/70 focus:outline-none focus:ring-2 focus:ring-[#B388FF]/50 font-[family-name:var(--font-inter)] min-h-[120px]"
                        placeholder="Campaign goals, timelines, budget range, deliverables..."
                        required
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
                        {status === "submitting" ? "Sending..." : "Request a call"}
                      </motion.button>

                      {status === "success" && (
                        <span className="text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)]">
                          Sent!
                        </span>
                      )}
                      {status === "error" && (
                        <span className="text-sm font-semibold text-[#121212] font-[family-name:var(--font-inter)]">
                          Try again.
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
