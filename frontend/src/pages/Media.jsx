import { motion } from "framer-motion";
import { Instagram, ExternalLink, Image } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const INSTAGRAM_URL = "https://www.instagram.com/qrresq/?__pwa=1";

const MEDIA_IMAGES = [
  {
    src: "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/l3hl2ppt_Car%20label%20front%20gumming%20%283.5%20x%202%20in%29%20%283%29.png",
    caption: "QR-ResQ Emergency Label — Front View",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/3pcso0ms_cover.jpg",
    caption: "QR-ResQ Product Packaging",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/oc00cjb9_LEBALS%20all%201.1.jpg",
    caption: "Product Features Overview",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/yhkofegs_LEBALS%20all%2034.jpg",
    caption: "Real-life Use Cases",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/9jb0qkc5_LEBALS%20car.jpg",
    caption: "Four Wheeler Label Variant",
  },
  {
    src: "https://static.prod-images.emergentagent.com/jobs/fe7a1984-1f1a-42c9-8bb8-ceedee42c806/images/2fe25d9bd70505f1e0f07280e667253cddfc4fd42b691538861fddbc37ace5eb.png",
    caption: "QR-ResQ — Premium QR Label Visualization",
  },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function Media() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#020617] text-white page-content">
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F3B]/60 to-[#020617]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-[#1DA1F2] text-xs font-bold uppercase tracking-widest mb-4">
              — In The Spotlight —
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-4">
              {t.media_title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-base">{t.media_sub}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between glass-card p-5 sm:p-6 hover:border-pink-500/30 transition-colors group"
            data-testid="instagram-media-link"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 flex items-center justify-center">
                <Instagram size={22} className="text-pink-400" />
              </div>
              <div>
                <div className="font-bold text-white text-base">@qrresq on Instagram</div>
                <div className="text-white/50 text-sm">{t.media_follow}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[#1DA1F2] text-sm font-semibold group-hover:gap-3 transition-all">
              Follow <ExternalLink size={14} />
            </div>
          </motion.a>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Image size={18} className="text-[#1DA1F2]" />
            <h2 className="font-heading font-bold text-2xl uppercase text-white">{t.media_gallery}</h2>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {MEDIA_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glass-card overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                data-testid={`media-image-${i}`}
              >
                <div className="aspect-square overflow-hidden bg-[#0B1F3B]/30">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <p className="text-white/55 text-xs leading-snug">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Press Note */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#0B1F3B]/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-2xl uppercase mb-6 text-white">{t.media_press}</h2>
          <div className="glass-card p-8 text-center">
            <p className="text-white/50 text-sm mb-5">For press inquiries, media kits, or interview requests, please contact us.</p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1DA1F2] text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#1a8fd6] transition-colors"
              data-testid="press-contact-btn"
            >
              Media Enquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
