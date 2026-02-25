import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldAlert, QrCode, Phone, Clock, Lock,
  Car, PhoneCall, CheckCircle, Star, ArrowRight,
  Zap, Users, Award, MapPin, Shield, Truck
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import RainEffect from "../components/RainEffect";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";
const INSTAGRAM_URL = "https://www.instagram.com/qrresq/?__pwa=1";

const HERO_BG = "https://static.prod-images.emergentagent.com/jobs/fe7a1984-1f1a-42c9-8bb8-ceedee42c806/images/3e75fe1a59d178188c99876da6f28f9607ae8a942c25fdf4f0caea3e6977f669.png";
const QR_GLOW = "https://static.prod-images.emergentagent.com/jobs/fe7a1984-1f1a-42c9-8bb8-ceedee42c806/images/2fe25d9bd70505f1e0f07280e667253cddfc4fd42b691538861fddbc37ace5eb.png";
const LABEL_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/l3hl2ppt_Car%20label%20front%20gumming%20%283.5%20x%202%20in%29%20%283%29.png";
const COVER_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/3pcso0ms_cover.jpg";
const USECASES_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/yhkofegs_LEBALS%20all%2034.jpg";
const CAR_IMG = "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/9jb0qkc5_LEBALS%20car.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  const { t } = useLanguage();

  const features = [
    { icon: QrCode, title: t.feat1_title, desc: t.feat1_desc, color: "#1DA1F2", glow: "rgba(29,161,242,0.15)" },
    { icon: Lock, title: t.feat2_title, desc: t.feat2_desc, color: "#1DA1F2", glow: "rgba(29,161,242,0.12)" },
    { icon: Clock, title: t.feat3_title, desc: t.feat3_desc, color: "#FF4D4D", glow: "rgba(255,77,77,0.1)" },
    { icon: Award, title: t.feat4_title, desc: t.feat4_desc, color: "#1DA1F2", glow: "rgba(29,161,242,0.15)" },
    { icon: PhoneCall, title: t.feat5_title, desc: t.feat5_desc, color: "#1DA1F2", glow: "rgba(29,161,242,0.12)" },
    { icon: Car, title: t.feat6_title, desc: t.feat6_desc, color: "#FF4D4D", glow: "rgba(255,77,77,0.1)" },
  ];

  const testimonials = [
    { name: t.test1_name, loc: t.test1_loc, text: t.test1_text, initial: "R" },
    { name: t.test2_name, loc: t.test2_loc, text: t.test2_text, initial: "P" },
    { name: t.test3_name, loc: t.test3_loc, text: t.test3_text, initial: "S" },
  ];

  const includes = [t.price_inc1, t.price_inc2, t.price_inc3, t.price_inc4];

  return (
    <div className="bg-[#020617] text-white overflow-x-hidden page-content">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_BG}')` }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3B]/85 via-[#020617]/75 to-[#020617]" />
        {/* Rain */}
        <RainEffect />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">
            {/* Left */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              {/* Badge */}
              <motion.div variants={fadeUp} className="mb-6">
                <span className="inline-flex items-center gap-2 bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 rounded-full px-4 py-2 text-xs font-semibold text-[#FF4D4D] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#FF4D4D] animate-pulse" />
                  {t.hero_badge}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight mb-5"
              >
                {t.hero_headline}
              </motion.h1>

              {/* Sub */}
              <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/65 mb-8 leading-relaxed max-w-lg">
                {t.hero_sub}
              </motion.p>

              {/* Buttons */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
                <motion.a
                  href={RAZORPAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#FF4D4D] text-white font-bold px-7 py-4 rounded-xl text-sm sm:text-base hover:bg-[#e03e3e] transition-all shadow-[0_0_30px_rgba(255,77,77,0.4)]"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid="hero-buy-btn"
                >
                  <ShieldAlert size={18} />
                  {t.hero_cta_primary}
                </motion.a>
                <motion.a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/20 text-white font-semibold px-7 py-4 rounded-xl text-sm sm:text-base hover:bg-white/15 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid="hero-watch-btn"
                >
                  <Phone size={18} />
                  {t.hero_cta_secondary}
                </motion.a>
              </motion.div>

              {/* Trust Pills */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                {[
                  { icon: CheckCircle, label: "No App Needed" },
                  { icon: Lock, label: "Number Private" },
                  { icon: Award, label: "Lifetime Valid" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 text-white/50 text-xs bg-white/5 rounded-lg px-3 py-1.5 border border-white/10">
                    <Icon size={12} className="text-[#1DA1F2]" />
                    {label}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Product */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Ambient Glow */}
                <div className="absolute inset-0 blur-3xl bg-[#1DA1F2]/25 rounded-full scale-110 animate-pulse" />
                {/* Card */}
                <div className="relative glass-card p-5 float-anim glow-blue max-w-sm">
                  <img
                    src={LABEL_IMG}
                    alt="QR-ResQ Emergency Label"
                    className="w-full rounded-xl"
                  />
                  {/* Genuine Badge */}
                  <div className="absolute -top-3 -right-3 bg-[#FF4D4D] text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
                    GENUINE
                  </div>
                  {/* Price Badge */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#1DA1F2] text-white font-black text-sm px-5 py-2 rounded-full shadow-lg whitespace-nowrap">
                    Only ₹999 — Lifetime
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#1DA1F2]" />
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ─────────────────────────────── */}
      <section className="py-8 bg-[#0B1F3B]/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: "5,000+", label: "Labels Sold" },
            { num: "Karnataka", label: "Primary Market" },
            { num: "24/7", label: "Emergency Active" },
            { num: "₹999", label: "One-time Only" },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-2xl sm:text-3xl font-heading font-black text-[#1DA1F2]">{item.num}</div>
              <div className="text-white/50 text-xs mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES GRID ────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#020617]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3">{t.features_title}</h2>
            <p className="text-white/50 text-base max-w-xl mx-auto">{t.features_sub}</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-6 group cursor-default"
                style={{ background: `linear-gradient(135deg, rgba(11,31,59,0.6), ${feat.glow})` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${feat.color}20`, border: `1px solid ${feat.color}30` }}
                >
                  <feat.icon size={22} style={{ color: feat.color }} />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{feat.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS PREVIEW ─────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0B1F3B]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3">{t.how_title}</h2>
            <p className="text-white/50 text-base">{t.how_sub}</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-10 left-[33%] right-[33%] h-px bg-gradient-to-r from-[#1DA1F2]/30 via-[#1DA1F2] to-[#1DA1F2]/30" />

            {[
              { num: "01", title: t.step1_title, desc: t.step1_desc, icon: QrCode, color: "#1DA1F2" },
              { num: "02", title: t.step2_title, desc: t.step2_desc, icon: Car, color: "#1DA1F2" },
              { num: "03", title: t.step3_title, desc: t.step3_desc, icon: ShieldAlert, color: "#FF4D4D" },
            ].map((step) => (
              <motion.div key={step.num} variants={fadeUp} className="text-center">
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full mb-5"
                  style={{ background: `${step.color}15`, border: `2px solid ${step.color}40` }}>
                  <step.icon size={28} style={{ color: step.color }} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-black flex items-center justify-center"
                    style={{ background: step.color, color: "#0B1F3B" }}>
                    {step.num.slice(1)}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">{step.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-10"
          >
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-[#1DA1F2] font-semibold hover:gap-3 transition-all text-sm"
              data-testid="how-it-works-link"
            >
              Learn more <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── USE CASES ────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#020617]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3">{t.usecases_title}</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card p-3 rounded-2xl overflow-hidden"
            >
              <img src={USECASES_IMG} alt="Use cases" className="w-full rounded-xl" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="space-y-5"
            >
              {[
                { num: "01", title: t.usecase1, desc: t.usecase1_desc, color: "#FF4D4D" },
                { num: "02", title: t.usecase2, desc: t.usecase2_desc, color: "#F5C518" },
                { num: "03", title: t.usecase3, desc: t.usecase3_desc, color: "#1DA1F2" },
              ].map((uc) => (
                <motion.div key={uc.num} variants={fadeUp} className="glass-card p-5 flex items-start gap-4">
                  <span className="font-heading font-black text-3xl leading-none flex-shrink-0" style={{ color: uc.color }}>
                    {uc.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-1" style={{ color: uc.color }}>{uc.title}</h3>
                    <p className="text-white/55 text-sm">{uc.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRODUCT SHOWCASE ─────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0B1F3B]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-3">The Product</h2>
            <p className="text-white/50 text-base">Premium quality — Built for Indian roads</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card p-4 rounded-2xl overflow-hidden group"
            >
              <img src={COVER_IMG} alt="QR-ResQ Product" className="w-full rounded-xl group-hover:scale-105 transition-transform duration-500" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-card p-4 rounded-2xl overflow-hidden group"
            >
              <img src={CAR_IMG} alt="QR-ResQ on Car" className="w-full rounded-xl group-hover:scale-105 transition-transform duration-500" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#020617]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3">{t.testimonials_title}</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {testimonials.map((t_item, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card p-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} className="text-[#1DA1F2] fill-[#1DA1F2]" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-5 italic">"{t_item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 flex items-center justify-center text-[#1DA1F2] font-black text-sm">
                    {t_item.initial}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t_item.name}</div>
                    <div className="text-white/40 text-xs flex items-center gap-1">
                      <MapPin size={10} /> {t_item.loc}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PRICING CTA ──────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#0B1F3B]/40">
        {/* BG Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#1DA1F2]/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-8 sm:p-12 text-center glow-blue"
          >
            {/* Price */}
            <div className="mb-2">
              <span className="text-white/40 text-sm line-through mr-2">₹1,499</span>
              <span className="text-[#1DA1F2] text-xs font-bold bg-[#1DA1F2]/10 border border-[#1DA1F2]/20 px-2 py-0.5 rounded">LAUNCH OFFER</span>
            </div>
            <div className="text-6xl sm:text-7xl font-heading font-black text-[#1DA1F2] mb-1">{t.price_amount}</div>
            <div className="text-white/50 text-sm mb-2">{t.price_sub}</div>
            <div className="text-[#1DA1F2] font-semibold text-sm mb-8">{t.price_validity}</div>

            {/* Includes */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {includes.map((inc) => (
                <div key={inc} className="flex items-center gap-2 text-white/60 text-xs bg-white/5 rounded-lg px-3 py-2">
                  <CheckCircle size={13} className="text-[#1DA1F2] flex-shrink-0" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>

            <motion.a
              href={RAZORPAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#FF4D4D] text-white font-black text-lg py-5 rounded-xl hover:bg-[#e03e3e] transition-all shadow-[0_0_40px_rgba(255,77,77,0.4)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="pricing-buy-btn"
            >
              <ShieldAlert size={22} />
              {t.price_cta}
            </motion.a>

            <p className="text-white/30 text-xs mt-4">Secure payment via Razorpay • Delivered across Karnataka</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
