"use client";
import Image from "next/image";
import React, { useState } from "react";

interface RecipeLifeStyleItem {
  id: number;
  image: string;
  alt?: string;
  description?: string;
}

interface RecipeLifeStyleProps {
  sections: RecipeLifeStyleItem[];
}

export default function RecipeLifeStyle({ sections }: RecipeLifeStyleProps) {
  const PAGE_SIZE = 6;
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, sections.length));
  };
  if (!sections || sections.length === 0) return null;
  return (
    <section className="py-5 md:py-10 bg-soft-gold">
      <div className="container">
        {/* Heading */}
        <div className="pb-6">
          <h2 className="text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]">
            Recipe
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:gap-10 md:gap-6 gap-4">
          {sections.slice(0, visibleCount).map((item) => (
            <div
              key={item.id}
              className="group relative rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <Image
                // src={item.image || "/assets/images/fallback.png"}
                src={
                  `${item?.image}?tr=orig-true` || "/assets/images/fallback.png"
                }
                alt={item.alt || "Recipe Image"}
                width={1000}
                height={1000}
                priority
                className="w-full h-50 md:h-100 2xl:h-130 4xl:h-180! object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />

              {/* Description Overlay */}
              {item.description && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-center items-center text-center p-6">
                  <div
                    className="text-white text-3xl md:text-4xl 2xl:text-6xl max-w-md allura-regular"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load more button (outside .map, design unchanged) */}
        {visibleCount < sections.length && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="site_btn border-btn border-2 md:px-10!"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
