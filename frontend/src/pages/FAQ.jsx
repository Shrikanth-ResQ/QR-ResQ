import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShieldAlert } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

export default function FAQ() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    { q: t.faq1_q, a: t.faq1_a },
    { q: t.faq2_q, a: t.faq2_a },
    { q: t.faq3_q, a: t.faq3_a },
    { q: t.faq4_q, a: t.faq4_a },
    { q: t.faq5_q, a: t.faq5_a },
    { q: t.faq6_q, a: t.faq6_a },
    { q: t.faq7_q, a: t.faq7_a },
    { q: t.faq8_q, a: t.faq8_a },
    { q: t.faq9_q, a: t.faq9_a },
    { q: t.faq10_q, a: t.faq10_a },
  ];

  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#1DA1F2] text-xs font-bold uppercase tracking-widest mb-4">
              — Got Questions? —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-4">
              {t.faq_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-base">{t.faq_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Accordion */}
      <section className="py-8 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glass-card overflow-hidden"
                data-testid={`faq-item-${i}`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left gap-4"
                  aria-expanded={openIdx === i}
                >
                  <span className="font-semibold text-sm sm:text-base text-white leading-snug pr-2">{faq.q}</span>
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ background: openIdx === i ? "rgba(29,161,242,0.2)" : "rgba(255,255,255,0.05)" }}
                  >
                    {openIdx === i
                      ? <Minus size={16} className="text-[#1DA1F2]" />
                      : <Plus size={16} className="text-white/60" />
                    }
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: openIdx === i ? "auto" : 0, opacity: openIdx === i ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 glass-card p-8 text-center"
          >
            <h3 className="font-heading font-bold text-2xl tracking-tight mb-2 text-white">Still Have Questions?</h3>
            <p className="text-white/50 text-sm mb-5">Contact our support team — we reply within 24 hours.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-white/15 transition-colors"
              >
                Contact Support
              </a>
              <a
                href={RAZORPAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FF4D4D] text-white font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-[#e03e3e] transition-colors"
                data-testid="faq-buy-btn"
              >
                <ShieldAlert size={14} /> Buy Now ₹999
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
