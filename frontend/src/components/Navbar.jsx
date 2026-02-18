import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: t.nav_home, href: "/" },
    { label: t.nav_how_it_works, href: "/how-it-works" },
    { label: t.nav_faq, href: "/faq" },
    { label: t.nav_contact, href: "/contact" },
    { label: t.nav_media, href: "/media" },
    { label: t.nav_user_guide, href: "/user-guide" },
    { label: t.nav_become_partner, href: "/become-partner" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B1F3B]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0" data-testid="nav-logo">
          <div className="flex flex-col leading-none">
            <span className="text-xl sm:text-2xl font-black tracking-tight">
              <span className="text-[#F5C518]">QR-</span>
              <span className="text-[#FF4D4D]">ResQ</span>
            </span>
            <span className="text-[10px] text-white/40 tracking-widest uppercase">Ring and Rescue</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-5">
          {navLinks.slice(0, 6).map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm transition-colors hover:text-[#1DA1F2] ${
                location.pathname === link.href ? "text-[#1DA1F2]" : "text-white/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all hover:bg-white/15"
            data-testid="language-toggle"
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "text-white" : "text-white/40"}>EN</span>
            <span className="text-white/30 mx-0.5">|</span>
            <span className={lang === "kn" ? "text-white" : "text-white/40"}>ಕನ್ನಡ</span>
          </button>

          {/* Buy Button */}
          <a
            href={RAZORPAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#1DA1F2] hover:bg-[#1a8fd6] text-white font-bold text-sm px-4 py-2 rounded-lg transition-all shadow-[0_0_20px_rgba(29,161,242,0.3)] hover:shadow-[0_0_30px_rgba(29,161,242,0.5)]"
            data-testid="nav-buy-btn"
          >
            <ShoppingCart size={14} />
            {t.nav_buy}
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden text-white p-1"
            data-testid="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-[#0B1F3B]/98 backdrop-blur-2xl border-t border-white/10 animate-in slide-in-from-top-2">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`block px-3 py-3 rounded-lg text-sm transition-colors ${
                  location.pathname === link.href
                    ? "bg-[#1DA1F2]/10 text-[#1DA1F2]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                data-testid={`mobile-nav-${link.href.replace("/", "")}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/10">
              <a
                href={RAZORPAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#1DA1F2] text-white font-bold text-sm px-4 py-3 rounded-lg"
                data-testid="mobile-buy-btn"
              >
                <ShoppingCart size={16} />
                {t.nav_buy}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
