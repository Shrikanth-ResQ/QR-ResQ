import { useState, useEffect, useCallback } from "react";
import { PhoneCall, ShoppingCart, MapPin, Star, Shield, Users, Truck, CheckCircle, X } from "lucide-react";

const NOTIFICATIONS = [
  { icon: PhoneCall, title: "Emergency Contact Notified", sub: "Family alerted in 3 seconds", color: "#FF4D4D" },
  { icon: ShoppingCart, title: "Ravi from Bengaluru", sub: "Just purchased QR-ResQ", color: "#1DA1F2" },
  { icon: MapPin, title: "New Order — Mysuru", sub: "Car label shipped today", color: "#1DA1F2" },
  { icon: Star, title: "5-Star Review", sub: '"Saved my life!" — Priya K.', color: "#F5C518" },
  { icon: Shield, title: "Emergency Resolved", sub: "Contact reached in 8 seconds", color: "#FF4D4D" },
  { icon: Users, title: "500+ Labels Sold", sub: "This week in Karnataka", color: "#1DA1F2" },
  { icon: Truck, title: "Order Dispatched", sub: "Mangaluru — Arriving tomorrow", color: "#1DA1F2" },
  { icon: CheckCircle, title: "New Registration", sub: "Auto driver from Hubli", color: "#22C55E" },
  { icon: ShoppingCart, title: "Siddaiah from Dharwad", sub: "Ordered 3 bike labels", color: "#1DA1F2" },
  { icon: PhoneCall, title: "Wrong Parking Alert", sub: "Owner contacted instantly", color: "#FF4D4D" },
  { icon: Star, title: "Customer Feedback", sub: '"Peace of mind!" — Suresh M.', color: "#F5C518" },
  { icon: MapPin, title: "New Order — Belgaum", sub: "2 car labels ordered", color: "#1DA1F2" },
  { icon: Shield, title: "Accident Response", sub: "Family reached in 12 seconds", color: "#FF4D4D" },
  { icon: Users, title: "Partner Joined", sub: "New dealer in Udupi district", color: "#22C55E" },
  { icon: Truck, title: "Delivered Successfully", sub: "Tumkur — Customer verified", color: "#1DA1F2" },
  { icon: ShoppingCart, title: "Meena from Hassan", sub: "Just purchased for scooter", color: "#1DA1F2" },
  { icon: CheckCircle, title: "QR Scan Detected", sub: "Emergency protocol activated", color: "#FF4D4D" },
  { icon: Star, title: "4.9/5 Rating", sub: "Based on 2,340 reviews", color: "#F5C518" },
  { icon: MapPin, title: "Bulk Order — Shimoga", sub: "10 labels for fleet", color: "#1DA1F2" },
  { icon: PhoneCall, title: "Contact Successful", sub: "Breakdown assistance called", color: "#FF4D4D" },
  { icon: Users, title: "Growing Community", sub: "5,000+ protected vehicles", color: "#22C55E" },
  { icon: ShoppingCart, title: "Karthik from Davangere", sub: "Ordered bike + car combo", color: "#1DA1F2" },
];

export default function NotificationPopup() {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
    setVisible(true);
  }, []);

  useEffect(() => {
    // Show first notification after 2.5s
    const firstShow = setTimeout(() => {
      setVisible(true);
    }, 2500);

    // Start cycling notifications every 8 seconds (5s visible + 3s gap)
    const cycleInterval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        showNext();
      }, 1500); // 1.5s gap between notifications
    }, 8000);

    return () => {
      clearTimeout(firstShow);
      clearInterval(cycleInterval);
    };
  }, [showNext]);

  const current = NOTIFICATIONS[currentIndex];
  const IconComponent = current.icon;

  return (
    <div
      className={`fixed top-20 right-4 z-50 transition-all duration-500 ease-out ${
        visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
      data-testid="notification-popup"
    >
      <div className="bg-[#0B1F3B]/95 border border-white/10 rounded-xl p-3 flex items-center gap-3 shadow-[0_0_25px_rgba(29,161,242,0.2)] backdrop-blur-md max-w-[260px]">
        {/* Pulsing icon */}
        <div className="relative flex-shrink-0">
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${current.color}15` }}
          >
            <IconComponent size={16} style={{ color: current.color }} />
          </div>
          <div 
            className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full animate-pulse border border-[#0B1F3B]"
            style={{ backgroundColor: current.color }}
          />
        </div>
        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-xs leading-tight" style={{ color: current.color }}>{current.title}</p>
          <p className="text-white/50 text-[10px] mt-0.5">{current.sub}</p>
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
