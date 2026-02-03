"use client";

import { HomeSection } from "@/types/home.type";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";


interface CategoryProps {
  data: HomeSection | undefined;
}

const Category = ({ data }: CategoryProps) => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsDesktop(window.innerWidth >= 768);

    if (window.innerWidth < 768) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const index = Number(entry.target.getAttribute("data-index"));
            if (entry.isIntersecting) {
              setTimeout(() => {
                setVisibleItems((prev) => [...new Set([...prev, index])]);
              }, index * 200);
            } else {
              setVisibleItems((prev) => prev.filter((i) => i !== index));
            }
          });
        },
        { threshold: 0.5 }
      );

      itemRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, []);

  if (!data) {
    return null;
  }


  return (
    <section className="py-10 md:py-20">
      <div className="container">
        <div className="text-center max-w-2xl 4xl:max-w-4xl mx-auto pb-8 md:pb-12">
          <h2 className="sec-title">{data.title}</h2>
          <div
            className="sec-details"
            dangerouslySetInnerHTML={{ __html: data.shortDescription }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {data?.subsections.map((item, index) => (
            <div
              key={item.id}
              data-index={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="relative group overflow-hidden shadow-2xl rounded-xl"
            >
              {/* Image */}
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={500}
                  className="w-full h-60 sm:h-80 md:h-100 lg:h-120 object-cover transition-transform duration-500 group-hover:scale-110 "
                />
              )}
              {/* Overlay */}
              <div
                className={`absolute inset-0 p-4 md:p-8 flex flex-col items-center justify-center text-center 
                              transition-opacity duration-500 ${isDesktop
                    ? "opacity-0 group-hover:opacity-100"
                    : visibleItems.includes(index)
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                style={{ background: "rgba(201, 155, 43, 0.71)" }}
              >
                <h3 className="text-white text-lg sm:text-2xl md:text-4xl font-medium mb-2 font-satisfy">
                  {item.title}
                </h3>
                <div
                  className="text-white text-xs sm:text-base md:text-xl font-normal pt-2 md:pt-10"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;