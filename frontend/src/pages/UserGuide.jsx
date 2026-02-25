import { motion } from "framer-motion";
import { ShoppingCart, CheckCircle, Download } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";
const LABEL_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/l3hl2ppt_Car%20label%20front%20gumming%20%283.5%20x%202%20in%29%20%283%29.png";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function UserGuide() {
  const { t } = useLanguage();

  const steps = [
    { num: "01", title: t.guide1_title, desc: t.guide1_desc, color: "#1DA1F2", tips: ["Order on our website or through Razorpay link", "Payment is 100% secure via Razorpay", "You will receive a unique QR label by post"] },
    { num: "02", title: t.guide2_title, desc: t.guide2_desc, color: "#1DA1F2", tips: ["Call or WhatsApp our support team", "Provide your label serial number", "Register up to 3 emergency contacts"] },
    { num: "03", title: t.guide3_title, desc: t.guide3_desc, color: "#FF4D4D", tips: ["Wipe the surface clean and dry", "Peel off the backing carefully", "Press firmly for 30 seconds", "Best placed on windshield inside or bumper outside"] },
    { num: "04", title: t.guide4_title, desc: t.guide4_desc, color: "#1DA1F2", tips: ["Open your phone camera", "Point at the QR code", "It should connect to your registered contact", "If it doesn't, contact support immediately"] },
    { num: "05", title: t.guide5_title, desc: t.guide5_desc, color: "#1DA1F2", tips: ["Contact support anytime via WhatsApp or email", "Updates are free of cost", "No limit on how many times you can update"] },
  ];

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#1DA1F2] text-xs font-bold uppercase tracking-widest mb-4">
              — Getting Started —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-4">
              {t.guide_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-base">{t.guide_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Steps Timeline */}
      <section className="py-12 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-[#1DA1F2]/50 via-[#F5C518]/30 to-transparent hidden sm:block" />

            <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-8">
              {steps.map((step, i) => (
                <motion.div key={step.num} variants={fadeUp} className="flex gap-5 sm:gap-8">
                  {/* Step Number */}
                  <div className="flex-shrink-0 sm:ml-0">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-heading font-black text-sm border-2 relative z-10"
                      style={{ background: "#020617", borderColor: step.color, color: step.color }}>
                      {step.num}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="glass-card p-6 flex-1">
                    <h3 className="font-heading font-semibold text-xl tracking-tight mb-2" style={{ color: step.color }}>{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-4">{step.desc}</p>
                    <ul className="space-y-2">
                      {step.tips.map((tip) => (
                        <li key={tip} className="flex items-start gap-2 text-white/50 text-xs">
                          <CheckCircle size={12} className="mt-0.5 flex-shrink-0" style={{ color: step.color }} />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Image */}
      <section className="py-12 px-4 bg-[#0B1F3B]/30">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-heading font-black text-3xl uppercase mb-4 text-white">What You'll Receive</h2>
            <ul className="space-y-3 mb-6">
              {[
                "1x Premium Waterproof QR Label",
                "1x Activation code card",
                "Setup instructions inside packaging",
                "24/7 Support access",
                "Lifetime QR service",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/65 text-sm">
                  <CheckCircle size={15} className="text-[#1DA1F2] flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <a
              href={RAZORPAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF4D4D] text-white font-black px-8 py-4 rounded-xl hover:bg-[#e03e3e] transition-all shadow-[0_0_25px_rgba(255,77,77,0.4)]"
              data-testid="guide-buy-btn"
            >
              <ShoppingCart size={18} /> Order Now — ₹999
            </a>
          </div>
          <div className="flex justify-center">
            <div className="glass-card p-4 float-anim max-w-xs w-full">
              <img src={LABEL_IMG} alt="QR-ResQ Label" className="w-full rounded-xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
