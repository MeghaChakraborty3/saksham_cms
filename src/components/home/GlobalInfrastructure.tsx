"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface GlobalCard {
  title: string;
  button: string;
  img: string;
  link: string;
  size: string;
}

const golobCard: GlobalCard[] = [
  {
    title: "BEVERAGE STUDIO",
    button: "Book a Session",
    img: "/assets/images/beverage.png",
    link: "#",
    size: "col-span-1 row-span-1 md:row-span-2",
  },
  {
    title: "DISTRIBUTION CENTER",
    button: "View Locations",
    img: "/assets/images/distribution.png",
    link: "#",
    size: "col-span-1 row-span-1",
  },
  {
    title: "EXPERT ASSISTANCE",
    button: "Connect With Us",
    img: "/assets/images/assistance.jpg",
    link: "#",
    size: "col-span-1 row-span-1",
  },
];

export default function GlobalInfrastructure() {
  return (
    <section className="py-10 md:py-20 ">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto pb-8 md:pb-12">
          <h2 className="sec-title">Global infrastructure</h2>
          <p className="sec-details">
            Our strong infrastructure ensures quality, consistency, and
            world-class service — from expert guidance to modern facilities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[200px] 2xl:auto-rows-[300px] 4xl:auto-rows-[400px]">
          {golobCard.map((card, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden shadow-lg group flex items-center justify-center text-white ${card.size}`}
            >
              <Image
                src={card.img}
                alt={card.title}
                fill
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ objectPosition: "center" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative text-center">
                <h2 className="text-lg md:text-xl font-bold mb-8 tracking-widest">
                  {card.title}
                </h2>
                <Link href={card.link} className="site_btn">
                  {card.button}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
