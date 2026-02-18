import { useState, useEffect } from "react";
import { PhoneCall, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function NotificationPopup() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // First show after 2.5s
    const first = setTimeout(() => setVisible(true), 2500);
    // Hide after 5s
    const hide1 = setTimeout(() => setVisible(false), 7500);
    // Re-show after 12s
    const second = setTimeout(() => setVisible(true), 13000);
    const hide2 = setTimeout(() => setVisible(false), 18000);

    return () => {
      clearTimeout(first);
      clearTimeout(hide1);
      clearTimeout(second);
      clearTimeout(hide2);
    };
  }, []);

  return (
    <div
      className={`fixed top-20 right-4 z-50 transition-all duration-500 ease-out ${
        visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
      data-testid="notification-popup"
    >
      <div className="bg-[#0B1F3B]/95 border border-[#FF4D4D]/40 rounded-xl p-3 flex items-center gap-3 shadow-[0_0_25px_rgba(255,77,77,0.25)] backdrop-blur-md max-w-[240px]">
        {/* Pulsing icon */}
        <div className="relative flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#FF4D4D]/15 flex items-center justify-center">
            <PhoneCall size={16} className="text-[#FF4D4D]" />
          </div>
          <div className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-[#FF4D4D] animate-pulse border border-[#0B1F3B]" />
        </div>
        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-[#FF4D4D] font-bold text-xs leading-tight">{t.hero_notification}</p>
          <p className="text-white/50 text-[10px] mt-0.5">{t.hero_notification_sub}</p>
        </div>
        {/* Close */}
        <button
          onClick={() => setVisible(false)}
          className="text-white/30 hover:text-white/60 transition-colors flex-shrink-0"
          aria-label="Close notification"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
