import { Link } from "react-router-dom";
import { MapPin, Globe, Instagram, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";
const INSTAGRAM_URL = "https://www.instagram.com/qrresq/?__pwa=1";

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav_home, href: "/" },
    { label: t.nav_how_it_works, href: "/how-it-works" },
    { label: t.nav_faq, href: "/faq" },
    { label: t.nav_user_guide, href: "/user-guide" },
    { label: t.nav_media, href: "/media" },
    { label: t.nav_become_partner, href: "/become-partner" },
  ];

  return (
    <footer className="bg-[#020617] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <div className="bg-white rounded-2xl px-3 py-2 inline-block shadow-lg mb-3">
                <img
                  src="https://customer-assets.emergentagent.com/job_qr-resq-emergency/artifacts/gm0u4le8_final%20psd%20new%201.jpg"
                  alt="QR-ResQ Ring and Rescue"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">{t.footer_tagline}</p>
            <a
              href={RAZORPAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1DA1F2] text-white font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-[#1a8fd6] transition-colors"
              data-testid="footer-buy-btn"
            >
              {t.price_cta}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">{t.footer_quick_links}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/50 hover:text-[#1DA1F2] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">{t.footer_contact_us}</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-white/50 text-sm">
                <MapPin size={14} className="mt-0.5 text-[#1DA1F2] flex-shrink-0" />
                <span>{t.contact_address}</span>
              </div>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <Globe size={14} className="text-[#1DA1F2]" />
                <a href="https://www.qrresq.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1DA1F2] transition-colors">
                  {t.contact_website}
                </a>
              </div>
            </div>
            <div className="mt-5">
              <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">{t.footer_follow}</h4>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/50 hover:text-[#1DA1F2] text-sm transition-colors"
                data-testid="footer-instagram-link"
              >
                <Instagram size={16} />
                @qrresq
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} QR-ResQ. {t.footer_rights}
          </p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#1DA1F2] animate-pulse" />
            <span className="text-white/30 text-xs">24/7 Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
