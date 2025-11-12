"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [clicked, setClicked] = useState(false);
  const tickingRef = useRef(false);

  // Efficient scroll handler using requestAnimationFrame
  useEffect(() => {
    const update = () => {
      const y = window.scrollY || 0;
      setVisible(y > 300);

      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));

      tickingRef.current = false;
    };

    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    setClicked(true);
    window.setTimeout(() => setClicked(false), 520);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  // SVG ring geometry
  const size = 52;
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed bottom-6 right-6 z-[60] flex items-center justify-center
        ${
          visible
            ? "opacity-100 scale-100"
            : "opacity-0 scale-75 pointer-events-none"
        }
        transition-all duration-300 ease-out`}
      aria-hidden={!visible}
    >
      <button
        onClick={scrollToTop}
      
     
        className={`group relative flex items-center justify-center w-12 h-12 rounded-full
          bg-blue-950 text-white border border-blue-950 shadow-[0_4px_12px_rgba(15,23,42,0.45)]
          cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out
          overflow-visible scroll-btn`}
      >
        {/* SVG: thin light-blue progress ring */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="block absolute"
          aria-hidden
        >
          {/* background circle (darker blue) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={stroke}
            fill="transparent"
          />

          {/* progress ring (light blue) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="white"
            strokeWidth={stroke}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />
        </svg>

        {/* Lucide white arrow (animated) */}
        <ArrowUp
          className={`absolute w-5 h-5 text-white transition-transform duration-300 ease-out
            ${clicked ? "scroll-spin" : "scroll-icon-float"}`}
          strokeWidth={2}
        />
      </button>
    </div>
  );
}
