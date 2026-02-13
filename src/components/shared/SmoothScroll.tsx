"use client";

import { useEffect } from "react";

// Create a minimal Lenis type definition
interface LenisInstance {
  raf: (time: number) => void;
  scrollTo: (
    target: number | string | HTMLElement,
    options?: {
      duration?: number;
      offset?: number;
      easing?: (t: number) => number;
      immediate?: boolean;
      lock?: boolean;
    },
  ) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
  on: (event: string, callback: (event: unknown) => void) => void;
  off: (event: string, callback: (event: unknown) => void) => void;
}

interface LenisOptions {
  duration?: number;
  easing?: (t: number) => number;
  smooth?: boolean;
  smoothTouch?: boolean;
  touchMultiplier?: number;
  wheelMultiplier?: number;
  smoothWheel?: boolean;
  syncTouch?: boolean;
  syncTouchLerp?: number;
  lerp?: number;
  infinite?: boolean;
  orientation?: "vertical" | "horizontal";
  gestureOrientation?: "vertical" | "horizontal" | "both";
  wrapper?: Window | HTMLElement;
  content?: HTMLElement;
  wheelEventsTarget?: HTMLElement;
}

// Dynamically import Lenis to avoid SSR issues
let Lenis: new (options?: LenisOptions) => LenisInstance;

export default function SmoothScroll() {
  useEffect(() => {
    // Dynamically import Lenis on client side only
    import("@studio-freight/lenis")
      .then((module) => {
        Lenis = module.default;

        const lenis = new Lenis({
          duration: 1.5,
          smooth: true,
          smoothTouch: true,
          touchMultiplier: 1.0,
          wheelMultiplier: 0.9,

          easing: (t: number) => {
            if (t < 0.5) {
              return 0.5 * Math.pow(t * 2, 3);
            }
            return 0.5 * (Math.pow((t - 1) * 2, 3) + 2);
          },

          lerp: 0.04,
          syncTouch: true,
          syncTouchLerp: 0.03,
          smoothWheel: true,
        });

        // RAF setup
        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Add CSS for smooth scrolling
        const style = document.createElement("style");
        style.textContent = `
        html.lenis, html.lenis body {
          height: auto;
        }
        
        html.lenis {
          overflow: auto;
        }
        
        .lenis.lenis-smooth {
          scroll-behavior: auto !important;
        }
        
        .lenis.lenis-stopped {
          overflow: hidden;
        }
        
        :target {
          scroll-margin-top: 50px;
        }
      `;
        document.head.appendChild(style);

        // Add lenis classes
        document.documentElement.classList.add("lenis", "lenis-smooth");

        // Cleanup function
        return () => {
          lenis.destroy();
          document.head.removeChild(style);
          document.documentElement.classList.remove("lenis", "lenis-smooth");
        };
      })
      .catch((error) => {
        console.error("Failed to load Lenis:", error);
      });
  }, []);

  return null;
}
