import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Users, TrendingUp, Package, HeartHandshake, Send } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function BecomePartner() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", business: "", city: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post(`${BACKEND_URL}/api/partner`, form);
      setStatus("success");
      setForm({ name: "", business: "", city: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const benefits = [
    { icon: TrendingUp, title: t.partner_benefit1, color: "#1DA1F2" },
    { icon: Package, title: t.partner_benefit2, color: "#1DA1F2" },
    { icon: HeartHandshake, title: t.partner_benefit3, color: "#FF4D4D" },
    { icon: TrendingUp, title: t.partner_benefit4, color: "#1DA1F2" },
  ];

  const karnatakaDistricts = [
    "Bengaluru Urban", "Bengaluru Rural", "Mysuru", "Mangaluru", "Hubli-Dharwad",
    "Belagavi", "Ballari", "Vijayapura", "Kalaburagi", "Davangere",
    "Shivamogga", "Tumakuru", "Hassan", "Udupi", "Chikkamagaluru",
    "Kodagu", "Mandya", "Raichur", "Koppal", "Yadgir", "Other",
  ];

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#F5C518] text-xs font-bold uppercase tracking-widest mb-4">
              — Grow With Us —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-4">
              {t.partner_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-base max-w-xl mx-auto">{t.partner_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-2xl uppercase mb-6 text-white text-center">{t.partner_why_title}</h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {benefits.map((b, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card p-5 text-center">
                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: `${b.color}15`, border: `1px solid ${b.color}30` }}>
                  <b.icon size={18} style={{ color: b.color }} />
                </div>
                <p className="text-white/70 text-xs leading-snug">{b.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partner Form */}
      <section className="py-10 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-[#F5C518]/15 flex items-center justify-center">
                <Users size={18} className="text-[#F5C518]" />
              </div>
              <h2 className="font-heading font-bold text-2xl tracking-tight mb-6 text-white">Partner Application</h2>
            </div>

            {status === "success" && (
              <div className="mb-5 flex items-center gap-3 bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 rounded-xl p-4" data-testid="partner-success">
                <CheckCircle size={18} className="text-[#1DA1F2]" />
                <span className="text-white/80 text-sm">{t.partner_success}</span>
              </div>
            )}

            {status === "error" && (
              <div className="mb-5 flex items-center gap-3 bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 rounded-xl p-4" data-testid="partner-error">
                <AlertCircle size={18} className="text-[#FF4D4D]" />
                <span className="text-white/80 text-sm">Something went wrong. Please try again.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_name}</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#F5C518]/60 transition-colors"
                    data-testid="partner-name-input" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_business}</label>
                  <input type="text" name="business" required value={form.business} onChange={handleChange}
                    placeholder="Shop or business name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#F5C518]/60 transition-colors"
                    data-testid="partner-business-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_city}</label>
                  <select name="city" required value={form.city} onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#F5C518]/60 transition-colors"
                    data-testid="partner-city-select">
                    <option value="" className="bg-[#0B1F3B]">Select City</option>
                    {karnatakaDistricts.map((d) => (
                      <option key={d} value={d} className="bg-[#0B1F3B]">{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_phone}</label>
                  <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#F5C518]/60 transition-colors"
                    data-testid="partner-phone-input" />
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_email}</label>
                <input type="email" name="email" required value={form.email} onChange={handleChange}
                  placeholder="business@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#F5C518]/60 transition-colors"
                  data-testid="partner-email-input" />
              </div>

              <div>
                <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.partner_message}</label>
                <textarea name="message" rows={3} value={form.message} onChange={handleChange}
                  placeholder="Tell us about your business and how you plan to sell QR-ResQ..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#F5C518]/60 transition-colors resize-none"
                  data-testid="partner-message-input" />
              </div>

              <motion.button type="submit" disabled={status === "loading"}
                className="flex items-center justify-center gap-2 w-full bg-[#1DA1F2] text-white font-bold py-4 rounded-xl hover:bg-[#1a8fd6] transition-colors disabled:opacity-60 text-sm"
                whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                data-testid="partner-submit-btn">
                <Send size={16} />
                {status === "loading" ? "Submitting..." : t.partner_submit}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
