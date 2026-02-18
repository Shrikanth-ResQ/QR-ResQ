import { ShoppingCart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const RAZORPAY_URL = "https://rzp.io/rzp/okoCKu0";

export default function StickyMobileCTA() {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-3 py-3 bg-gradient-to-t from-[#020617] via-[#020617]/95 to-transparent">
      <a
        href={RAZORPAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#1DA1F2] text-white font-black text-base shadow-[0_0_30px_rgba(29,161,242,0.5)] active:scale-95 transition-transform"
        data-testid="sticky-cta-btn"
      >
        <ShoppingCart size={18} />
        {t.price_cta}
      </a>
    </div>
  );
}
