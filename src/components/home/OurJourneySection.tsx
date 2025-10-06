'use client';

import { HomeSection } from '@/app/page';
import React, { useRef, useEffect, useState } from 'react';

interface JourneyStat {
  value: number;
  label: string;
}

interface JourneyProps {
  data: HomeSection | undefined;
}

// Custom Hook for Count Animation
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

// Stat Component
interface JourneyStatProps {
  value: number;
  label: string;
  inView: boolean;
}

const JourneyStat: React.FC<JourneyStatProps> = ({ value, label, inView }) => {
  const count = useCountUp(inView ? value : 0, 1200);

  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary mb-4 tracking-[3px] md:tracking-[10px]">
        {count}+
      </span>
      <span className="text-base md:text-xl text-drakgray">{label}</span>
    </div>
  );
};

// Main Component
const OurJourneySection = ({ data }: JourneyProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState<boolean>(false);

  
  const stats: JourneyStat[] = React.useMemo(() => {
    if (!data?.subsections?.length) return [];

    return data.subsections.map((item) => {
      
      const match = item.description?.match(/<p[^>]*>(\d+)<\/p>/i);
      const value = match ? parseInt(match[1], 10) : 0;

      return {
        value,
        label: item.title, 
      };
    });
  }, [data]);

  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 } 
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  if (!data || stats.length === 0) {
    return null;
  }

  return (
    <section className="md:py-20 py-10" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray mb-8 md:mb-12 tracking-[5px] md:tracking-[10px]">
          {data.title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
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