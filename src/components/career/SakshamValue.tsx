"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface FeatureItem {
  image: string;
  title: string;
  points: string[];
}

const features: FeatureItem[] = [
  {
    image: "/assets/images/Professionalism.png",
    title: "PROFESSIONALISM",
    points: [
      "Lead with a vision and develop your team",
      "Show Accountability & Discipline",
      "Anticipate and Embrace Change",
    ],
  },
  {
    image: "/assets/images/Transparency.png",
    title: "TRANSPARENCY",
    points: [
      "Be open to new ideas",
      "Have open communication",
      "Build trust and show Trust",
    ],
  },
  {
    image: "/assets/images/Growth.png",
    title: "GROWTH",
    points: [
      "Aim 25% CAGR for your business",
      "Work smart - Focus on your area of control",
      "Manage inputs and Measure outputs",
    ],
  },

  {
    image: "/assets/images/Integrity.png",
    title: "INTEGRITY",
    points: [
      "Being honest and truthful in actions",
      "See something – say something",
      "Ownership mindset",
    ],
  },

  {
    image: "/assets/images/Innovation.jpg",
    title: "INNOVATION",
    points: [
      "Challenge status quo",
      "Look outside the box",
      "Have a growth mindset",
    ],
  },
];

export default function SakshamValue() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-10 md:py-20 bg-soft-gold">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-left mb-8 md:mb-12">
          <h2 className="sec-title">SAKSHAM VALUES</h2>
          <p className="sec-details">
            We provide secure, fast and premium quality services.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
          className="pb-5! "
        >
          {features.map((item, index) => (
            <SwiperSlide
              key={index}
              className="h-auto! bg-white p-8 rounded-2xl shadow-md hover:shadow-lg  transition duration-300   border border-gray"
            >
              <div className="">
                {/* Image */}
                <div className="mb-6 w-20 h-20 md:h-30 md:w-30 4xl:h-50! 4xl:w-50!  flex items-center justify-center rounded-full shadow-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={100}
                    height={100}
                    className=" object-contain p-3 "
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-22 4xl:text-2xl! font-semibold mb-4 text-primary">
                  {item.title}
                </h3>

                {/* Points */}
                <ul className="space-y-2 text-primary text-sm md:text-base 4xl:text-22 list-disc pl-5">
                  {item.points.map((point, i) => (
                    <li key={i}>
                      <div className="flex items-start gap-2">
                        <span>{point}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Bottom Arrows */}
        <div className="flex justify-center gap-4 mt-3 md:mt-6">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-12 h-12 bg-btn text-white cursor-pointer rounded-full shadow-md  transition flex items-center justify-center"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-12 h-12 bg-btn text-white cursor-pointer rounded-full shadow-md  transition flex items-center justify-center"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
