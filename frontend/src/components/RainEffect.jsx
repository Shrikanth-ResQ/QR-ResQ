import { useEffect, useRef } from "react";

const DROP_COUNT = 80;

export default function RainEffect() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < DROP_COUNT; i++) {
      const drop = document.createElement("div");
      drop.className = "rain-drop";

      const left = Math.random() * 100;
      const duration = 0.7 + Math.random() * 1.3;
      const delay = Math.random() * 3;
      const height = 15 + Math.random() * 25;
      const opacity = 0.08 + Math.random() * 0.25;
      const width = Math.random() > 0.7 ? 2 : 1;

      drop.style.cssText = `
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
        height: ${height}px;
        opacity: ${opacity};
        width: ${width}px;
      `;

      container.appendChild(drop);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden z-[1]"
      aria-hidden="true"
    />
  );
}
