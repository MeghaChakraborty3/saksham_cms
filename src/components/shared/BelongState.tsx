"use client";

import React, { useEffect, useRef, useState } from "react";

type Stat = {
  id: string | number;
  value: number;
  suffix?: string;
  title: string;
  subtitle?: string;
};

const defaultStats: Stat[] = [
  {
    id: 1,
    value: 500,
    suffix: "+",
    title: "Premium global brands represented in India",
  },
  {
    id: 2,
    value: 20,
    suffix: "+",
    title: "Cities across India with Shaksham's distribution presence",
  },
  {
    id: 3,
    value: 1000,
    suffix: "+",
    title: "Trusted partners clients, and distributors nationwide",
  },
];

export default function BelongStats({
  stats = defaultStats,
  duration = 1500,
}: {
  stats?: Stat[];
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white md:py-20 py-10">
      <div className="container">
        <div className="">
          <div className="max-w-5xl">
            <h3 className="sec-title">
              You Belong At Shaksham
            </h3>
            <p className="sec-details">
              Every individual brings a unique story, talent, and perspective.
              At Shaksham, we nurture an environment where everyone feels
              respected, valued, and empowered to grow—because together, we
              thrive as one team.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap:5 sm:gap:15  md:gap-30  4xl:!gap-50 mt-8 items-start ">
            {stats.map((s) => (
              <StatCard
                key={s.id}
                stat={s}
                animate={visible}
                duration={duration}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function StatCard({
  stat,
  animate,
  duration,
}: {
  stat: Stat;
  animate: boolean;
  duration: number;
}) {
  const [display, setDisplay] = useState<string>("0");
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    // detect reduced motion preference
    if (typeof window !== "undefined" && "matchMedia" in window) {
      prefersReducedMotion.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }
  }, []);

  useEffect(() => {
    if (!animate || startedRef.current) return;
    startedRef.current = true;

    // If user prefers reduced motion, jump to final value immediately
    if (prefersReducedMotion.current) {
      setDisplay(stat.value.toLocaleString() + (stat.suffix ?? ""));
      return;
    }

    const start = performance.now();
    const from = 0;
    const to = stat.value;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / Math.max(1, duration));
      const eased = easeOutCubic(t);
      const current = Math.round(from + (to - from) * eased);
      setDisplay(current.toLocaleString() + (t === 1 ? stat.suffix ?? "" : ""));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate, stat.value, stat.suffix, duration]);

  return (
    <div className="flex flex-col">
      <div className="text-4xl md:text-5xl xl:text-6 4xl:!text-7xl font-extrabold text-secondary leading-none tracking-widest">
        {display}
      </div>
      <div className=" text-base md:text-xl 4xl:!text-22 text-drakgray font-medium mt-4 ">
        {stat.title}
      </div>
    </div>
  );
}
