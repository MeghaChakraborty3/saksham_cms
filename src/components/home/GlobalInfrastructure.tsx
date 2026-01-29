"use client";
import { HomeSection } from "@/types/home.type";
import Image from "next/image";
import Link from "next/link";
import React from "react";

// interface GlobalCard {
//   title: string;
//   button: string;
//   img: string;`
//   link: string;
//   size: string;
// }

// const golobCard: GlobalCard[] = [
//   {
//     title: "BEVERAGE STUDIO",
//     button: "Book a Session",
//     img: "/assets/images/beverage.png",
//     link: "#",
//     size: "col-span-1 row-span-1 md:row-span-2",
//   },
//   {
//     title: "DISTRIBUTION CENTER",
//     button: "View Locations",
//     img: "/assets/images/distribution.png",
//     link: "#",
//     size: "col-span-1 row-span-1",
//   },
//   {
//     title: "EXPERT ASSISTANCE",
//     button: "Connect With Us",
//     img: "/assets/images/assistance.jpg",
//     link: "#",
//     size: "col-span-1 row-span-1",
//   },
// ];

interface GlobalProps {
  data: HomeSection | undefined;
}

export default function GlobalInfrastructure({ data }: GlobalProps) {
  if (!data || !data.subsections?.length) {
    return null;
  }

  const getSizeClass = (index: number) => {
    const sizes = [
      "col-span-1 row-span-1 md:row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
    ];
    return sizes[index] || "col-span-1 row-span-1";
  };

  return (
    <section className="py-10 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Title & Description */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-12">
          <h2 className="sec-title text-2xl md:text-4xl font-semibold">
            {data.title}
          </h2>
          <p
            className="sec-details mt-4"
            dangerouslySetInnerHTML={{ __html: data.shortDescription || "" }}
          ></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[200px] 2xl:auto-rows-[300px] 4xl:auto-rows-[400px]">
          {data.subsections.map((card, i) => {
            const buttonMatch = card.description?.match(/<p[^>]*>(.*?)<\/p>/);
            const buttonText = buttonMatch ? buttonMatch[1] : "Learn More";

            return (
              <div
                key={card.id}
                className={`relative rounded-xl overflow-hidden shadow-lg group flex items-center justify-center text-white ${getSizeClass(
                  i
                )}`}
              >
                {/* Background Image */}
                {card.image && (
                  <Image
                    src={card.image}
                    alt={card.title || "Card Image"}
                    fill
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ objectPosition: "center" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={85}
                  />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Content */}
                {/* <div className="relative text-center z-10 p-6">
                  <h3 className="text-lg md:text-xl font-bold mb-6 tracking-widest">
                    {card.title}
                  </h3>
                  <Link
                    href={card.slug ? `/${card.slug}` : "#"}
                    className="site_btn"
                  >
                    {buttonText}
                  </Link>
                </div> */}
                <div className="relative text-center z-10 p-6">
                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold mb-3 tracking-widest">
                    {card.title}
                  </h3>

                  {/* Description under title */}
                  {card.description && (
                    <div
                      className="text-sm md:text-base text-white/90 mb-6"
                      dangerouslySetInnerHTML={{ __html: card.description }}
                    />
                  )}

                  {/* CTA Button using subtitle */}
                  {card.subtitle && (
                    card.cta ? (
                      <Link
                        href={card.cta}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="site_btn"
                      >
                        {card.subtitle}
                      </Link>
                    ) : (
                      <span className="site_btn opacity-70 cursor-not-allowed">
                        {card.subtitle}
                      </span>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
