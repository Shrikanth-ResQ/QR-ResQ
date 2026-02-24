import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Globe, Instagram, MessageCircle, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const INSTAGRAM_URL = "https://www.instagram.com/qrresq/?__pwa=1";
const WHATSAPP_URL = "https://wa.me/919000000000?text=Hi%2C%20I%20need%20help%20with%20QR-ResQ";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post(`${BACKEND_URL}/api/contact`, form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#1DA1F2] text-xs font-bold uppercase tracking-widest mb-4">
              — We're Here For You —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-4">
              {t.contact_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-base">{t.contact_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Address Card */}
            <div className="glass-card p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1DA1F2]/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#1DA1F2]" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white mb-1">Our Address</div>
                  <div className="text-white/55 text-sm leading-relaxed">{t.contact_address}</div>
                </div>
              </div>
            </div>

            {/* Website */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5C518]/10 flex items-center justify-center flex-shrink-0">
                  <Globe size={18} className="text-[#F5C518]" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white mb-1">Website</div>
                  <a href="https://www.qrresq.com" target="_blank" rel="noopener noreferrer"
                    className="text-[#1DA1F2] text-sm hover:underline">{t.contact_website}</a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-3 hover:border-[#25D366]/40 transition-colors group"
              data-testid="whatsapp-btn"
            >
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} className="text-[#25D366]" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">{t.contact_whatsapp}</div>
                <div className="text-white/40 text-xs">Typically replies in minutes</div>
              </div>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-3 hover:border-pink-500/30 transition-colors"
              data-testid="instagram-link"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center flex-shrink-0">
                <Instagram size={18} className="text-pink-400" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">@qrresq</div>
                <div className="text-white/40 text-xs">Follow us on Instagram</div>
              </div>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              <h2 className="font-heading font-bold text-2xl tracking-tight mb-6 text-white">Send Us a Message</h2>

              {status === "success" && (
                <div className="mb-5 flex items-center gap-3 bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 rounded-xl p-4" data-testid="contact-success">
                  <CheckCircle size={18} className="text-[#1DA1F2]" />
                  <span className="text-white/80 text-sm">{t.contact_success}</span>
                </div>
              )}

              {status === "error" && (
                <div className="mb-5 flex items-center gap-3 bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 rounded-xl p-4" data-testid="contact-error">
                  <AlertCircle size={18} className="text-[#FF4D4D]" />
                  <span className="text-white/80 text-sm">Something went wrong. Please try again.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.contact_name}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Ravi Kumar"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#1DA1F2]/60 transition-colors"
                      data-testid="contact-name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.contact_phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#1DA1F2]/60 transition-colors"
                      data-testid="contact-phone-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.contact_email}</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ravi@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#1DA1F2]/60 transition-colors"
                    data-testid="contact-email-input"
                  />
                </div>

                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">{t.contact_message}</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#1DA1F2]/60 transition-colors resize-none"
                    data-testid="contact-message-input"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex items-center justify-center gap-2 w-full bg-[#1DA1F2] text-white font-bold py-4 rounded-xl hover:bg-[#1a8fd6] transition-colors disabled:opacity-60"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  data-testid="contact-submit-btn"
                >
                  <Send size={16} />
                  {status === "loading" ? "Sending..." : t.contact_submit}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
