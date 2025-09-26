'use client';

import React, { useRef, useEffect, useState } from 'react';

interface Stat {
  value: number;
  label: string;
}

const stats: Stat[] = [
  { value: 23, label: "Years in Business" },
  { value: 50, label: "Cities Presence" },
  { value: 200, label: "Distributor Network" },
  { value: 400, label: "SKUs across India" },
];

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    let start = 0;
    if (!target) return;

    const increment = target / (duration / 16);
    let raf: number;

    function animate() {
      start += increment;
      if (start < target) {
        setCount(Math.floor(start));
        raf = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    }

    animate();

    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return count;
}

interface JourneyStatProps {
  value: number;
  label: string;
  inView: boolean;
}

const JourneyStat: React.FC<JourneyStatProps> = ({ value, label, inView }) => {
  const count = useCountUp(inView ? value : 0, 1200);

  return (
    <div className="flex flex-col">
      <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary mb-4 tracking-[3px] md:tracking-[10px]">
        {count}+
      </span>
      <span className="text-base md:text-2xl text-drakgray">{label}</span>
    </div>
  );
};

const OurJourneySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.9 }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section className="md:py-20 py-10" ref={ref}>
      <div className="container">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray mb-8 md:mb-12 tracking-[5px] md:tracking-[10px]">
          Our Journey
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <JourneyStat
              key={stat.label}
              value={stat.value}
              label={stat.label}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurJourneySection;
