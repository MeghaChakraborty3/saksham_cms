"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

// === Types ===
interface Brand {
  image: string;
  logo: string;
  link: string;
}

type FilterKey = "Category" | "Brand" | "Location";

interface Filters {
  [key: string]: string[];
}

// === Static Data (Exactly Like Yours) ===
const brands: Brand[] = [
  {
    image: "/assets/images/brand(1).png",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand1",
  },
  {
    image: "/assets/images/brand(2).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand2",
  },
  {
    image: "/assets/images/brand(3).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand3",
  },
  {
    image: "/assets/images/brand(4).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand4",
  },
  {
    image: "/assets/images/brand(5).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand5",
  },
  {
    image: "/assets/images/brand(6).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand6",
  },
  {
    image: "/assets/images/brand(7).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand7",
  },
  {
    image: "/assets/images/brand(8).png",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand8",
  },
  {
    image: "/assets/images/brand(9).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand9",
  },
  {
    image: "/assets/images/brand(10).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand10",
  },
  {
    image: "/assets/images/brand(11).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand11",
  },
  {
    image: "/assets/images/brand(12).png",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand12",
  },
  {
    image: "/assets/images/brand(13).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand13",
  },
  {
    image: "/assets/images/brand(14).png",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand14",
  },
  {
    image: "/assets/images/brand(15).jpg",
    logo: "/assets/images/loreto_logo.png",
    link: "https://example.com/brand15",
  },
];

const filters: Filters = {
  Category: ["Fashion", "Electronics", "Beauty", "Sports"],
  Brand: ["Loreto", "Zara", "Nike", "Apple"],
  Location: ["Delhi", "Mumbai", "Bangalore", "Kolkata"],
};

export default function BrandList() {
  const [openDropdown, setOpenDropdown] = useState<FilterKey | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // IntersectionObserver for staggered animation on scroll
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const cards = document.querySelectorAll(".brand-card");

    cards.forEach((card, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => [...new Set([...prev, index])]);
            }, index * 200); // Stagger effect
          } else {
            setVisibleCards((prev) => prev.filter((i) => i !== index));
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(card);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const toggleDropdown = (filter: FilterKey) => {
    setOpenDropdown(openDropdown === filter ? null : filter);
  };

  return (
    <div className="w-full min-h-screen bg-soft-gold">
      {/* === Banner Section === */}
      <section
        className="relative w-full h-40 md:h-80 bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/assets/images/brand_banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="page-m-title text-white">Brands</h1>
        </div>
      </section>

      {/* === Featured Brands Section === */}
      <section id="brands-section" className="md:py-20 py-10">
        <div className="container mx-auto px-4">
          <div className="pb-0 sm:pb-4">
            <div className="flex items-center justify-center">
              <hr className="flex-1 border-t border-gray mx-4 hidden sm:block" />
              <h2 className="sec-title text-center mb-12">Featured Brands</h2>
              <hr className="flex-1 border-t border-gray mx-4 hidden sm:block" />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 relative">
            {Object.keys(filters).map((filter) => {
              const key = filter as FilterKey;
              return (
                <div key={filter} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(key)}
                    className="relative text-base md:text-lg inline-flex items-center bg-white border rounded-md border-btn px-4 py-2 shadow-sm text-btn hover:bg-gray-light cursor-pointer focus:outline-none"
                  >
                    <span className="mr-2">{filter}</span>
                    <ChevronDown size={18} />
                  </button>

                  {openDropdown === key && (
                    <ul className="absolute top-full left-0 w-40 bg-white border border-gray shadow-md mt-1 z-20 rounded-md text-lg md:text-xl">
                      {filters[key].map((option, idx) => (
                        <li
                          key={idx}
                          className="px-4 py-2 text-base md:text-lg hover:bg-gray-light text-black rounded-md cursor-pointer"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Brands Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-6">
            {brands.map((brand, index) => (
              <Link
                key={index}
                href={brand.link}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-card relative group aspect-square overflow-hidden shadow-md bg-white cursor-pointer rounded-md"
              >
                <Image
                  src={brand.image}
                  alt={`Brand ${index + 1}`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  unoptimized // because images are local
                />

                <div
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ease-in-out
                    ${
                      isSmallScreen
                        ? visibleCards.includes(index)
                          ? "opacity-100"
                          : "opacity-0"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  style={{ background: "rgba(201, 155, 43, 0.8)" }}
                >
                  <Image
                    src={brand.logo}
                    alt={`Logo ${index + 1}`}
                    width={200}
                    height={60}
                    className="max-w-[70%] max-h-[70%] object-contain drop-shadow-sm transition-all duration-1000 ease-in-out"
                    unoptimized
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
