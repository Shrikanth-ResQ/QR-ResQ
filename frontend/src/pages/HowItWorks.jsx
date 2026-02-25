import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { QrCode, Sticker, ShieldAlert, ArrowRight, CheckCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";
const FEATURES_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/oc00cjb9_LEBALS%20all%201.1.jpg";
const LABEL_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/l3hl2ppt_Car%20label%20front%20gumming%20%283.5%20x%202%20in%29%20%283%29.png";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      num: "01",
      color: "#1DA1F2",
      title: t.step1_title,
      desc: t.step1_desc,
      details: [
        "Visit our website and click Buy Now",
        "Complete payment of ₹999 via Razorpay",
        "Your label will be delivered in 5-7 days",
        "Contact support to register emergency contacts",
      ],
    },
    {
      num: "02",
      color: "#1DA1F2",
      title: t.step2_title,
      desc: t.step2_desc,
      details: [
        "Clean the windshield or bumper area",
        "Peel the protective backing",
        "Apply firmly to the surface",
        "The waterproof adhesive holds forever",
      ],
    },
    {
      num: "03",
      color: "#FF4D4D",
      title: t.step3_title,
      desc: t.step3_desc,
      details: [
        "Anyone with a smartphone can scan the QR",
        "They are connected via a virtual call system",
        "Your registered emergency contact is notified",
        "Your real phone number remains hidden",
      ],
    },
  ];

  const whyItems = [
    "QR-ResQ is a smart solution that connects vehicle owners with others in case of emergencies, no-parking disputes, or vehicle towing.",
    "It uses a QR code linked to a virtual phone number, allowing people to contact you without revealing your real number.",
    "Works 24/7 without requiring any app installation on either end.",
    "One-time purchase with lifetime service — no subscriptions or renewals.",
  ];

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#1DA1F2] text-xs font-bold uppercase tracking-widest mb-4">
              — Step by Step —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-5">
              {t.how_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-lg">{t.how_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Step card */}
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="glass-card p-8">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-heading font-black text-5xl" style={{ color: step.color }}>{step.num}</span>
                    <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${step.color}50, transparent)` }} />
                  </div>
                  <h2 className="font-heading font-bold text-2xl tracking-tight mb-2" style={{ color: step.color }}>{step.title}</h2>
                  <p className="text-white/60 text-base mb-5 leading-relaxed">{step.desc}</p>
                  <ul className="space-y-2">
                    {step.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-white/55">
                        <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: step.color }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Visual */}
              <div className={`flex justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl blur-2xl opacity-20" style={{ background: step.color }} />
                  {i === 0 && (
                    <div className="glass-card p-6 rounded-2xl text-center">
                      <div className="text-6xl font-heading font-black" style={{ color: step.color }}>₹999</div>
                      <div className="text-white/50 text-sm mt-2">One-time payment</div>
                      <a href={RAZORPAY_URL} target="_blank" rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 bg-[#FF4D4D] text-white font-bold px-6 py-3 rounded-xl text-sm"
                        data-testid="hiw-buy-btn">
                        Order Now <ArrowRight size={14} />
                      </a>
                    </div>
                  )}
                  {i === 1 && (
                    <img src={LABEL_IMG} alt="Apply label" className="w-64 rounded-xl shadow-2xl" />
                  )}
                  {i === 2 && (
                    <div className="glass-card p-6 rounded-2xl max-w-xs">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-[#FF4D4D]/20 flex items-center justify-center">
                          <ShieldAlert size={18} className="text-[#FF4D4D]" />
                        </div>
                        <div>
                          <div className="text-[#FF4D4D] font-bold text-sm">Emergency Alert</div>
                          <div className="text-white/40 text-xs">QR Scanned by bystander</div>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-[#FF4D4D] animate-pulse ml-auto" />
                      </div>
                      <div className="text-white/60 text-xs">Connecting to emergency contact...</div>
                      <div className="mt-3 h-1 rounded-full bg-white/10">
                        <div className="h-1 rounded-full bg-[#FF4D4D] w-3/4" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What is QR-ResQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0B1F3B]/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-heading font-bold text-2xl tracking-tight mb-5 text-[#1DA1F2]">What is QR-ResQ?</h2>
              <ul className="space-y-4">
                {whyItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/65 text-sm leading-relaxed">
                    <div className="w-6 h-6 rounded-full bg-[#1DA1F2]/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#1DA1F2] text-xs font-bold">
                      {i + 1}
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <h3 className="font-heading font-bold text-xl uppercase text-[#F5C518] mb-3">Why You Need It:</h3>
                <ul className="space-y-2">
                  {[
                    "Your actual phone number stays hidden",
                    "No need to leave personal details on windshields",
                    "Anyone can scan in case of accidental emergencies",
                    "Can contact vehicle owners for wrong parking, towing alerts",
                    "Just scan and connect with a single tap",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/55 text-sm">
                      <CheckCircle size={13} className="text-[#F5C518] flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img src={FEATURES_IMG} alt="Features" className="w-full rounded-2xl shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <motion.a
          href={RAZORPAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#FF4D4D] text-white font-black text-lg px-10 py-5 rounded-xl shadow-[0_0_30px_rgba(255,77,77,0.4)] hover:bg-[#e03e3e] transition-all"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          data-testid="hiw-bottom-cta"
        >
          <ShieldAlert size={22} /> {t.price_cta}
        </motion.a>
      </section>
    </div>
  );
}
