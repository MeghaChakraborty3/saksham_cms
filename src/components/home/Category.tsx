"use client";

import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";


interface Item {
  id: number;
  image: string;
  title: string;
  description: string;
}

const items: Item[] = [
  {
    id: 1,
    image: "/assets/images/impact(1).jpg",
    title: "Mathieu Teisseire Cactus",
    description:
      "Premium Durum Wheat, Bronze-Cut For Perfect Sauce Absorption. Ideal For Pasta Dishes, Salads, And Authentic Italian Recipes.",
  },
  {
    id: 2,
    image: "/assets/images/impact(2).png",
    title: "Italian Sparkling Water",
    description: "Crisp and refreshing, perfect for fine dining experiences.",
  },
  {
    id: 3,
    image: "/assets/images/ipmact(3).png",
    title: "Caramel Syrup",
    description: "Rich caramel syrup, ideal for coffee, desserts and cocktails.",
  },
  {
    id: 4,
    image: "/assets/images/impact(4).png",
    title: "Red Hot Chili Peppers",
    description: "Authentic Italian chili peppers preserved in olive oil.",
  },
  {
    id: 5,
    image: "/assets/images/impact(5).png",
    title: "Mathieu Teisseire Cactus",
    description: "Crispy thin crust base topped with authentic tomato sauce.",
  },
  {
    id: 6,
    image: "/assets/images/impact(6).png",
    title: "Italian Pizza Base",
    description: "Crispy thin crust base topped with authentic tomato sauce.",
  },
];



const Category = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [isDesktop, setIsDesktop] = useState(false); 
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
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
    }
  }, []);

  return (
    <section className="py-10 md:py-20">
      <div className="container">
        <div className="text-center max-w-2xl 4xl:max-w-4xl mx-auto pb-8 md:pb-12">
          <h2 className="sec-title">Our Imported Category</h2>
          <p className="sec-details">
            Explore a wide range of authentic food and beverage categories,
            sourced directly from globally renowned brands.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              data-index={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="relative group overflow-hidden shadow-2xl"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-60 sm:h-80 md:h-100 lg:h-120 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div
                className={`absolute inset-0 p-4 md:p-8 flex flex-col items-center justify-center text-center 
                              transition-opacity duration-500 ${
                                isDesktop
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
                <p className="text-white text-xs sm:text-base md:text-xl font-normal pt-2 md:pt-10">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
