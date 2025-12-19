"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
  ArrowBigLeft,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "swiper/css";
import { useEffect } from "react";

interface ProductItem {
  id: string;
  name: string;
  images: string;
  link: string;
  baseImage: string;
}

interface BestSellerProps {
  products: ProductItem[];
}

export default function BestSeller({ products }: BestSellerProps) {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;

      swiperRef.current.navigation.destroy();
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  // Desktop: show arrows only if more than 3 products
  const showDesktopArrows = products.length > 3;

  // Mobile: always show arrows
  const showMobileArrows = true;

  if (!products || products.length === 0)
    return <p className="text-center py-10">No products available.</p>;

  return (
    <section className="py-5 bg-soft-gold px-2">
      <div
        className="py-10 bg-center bg-cover mx-auto border-btn border-2"
        style={{ backgroundImage: "url('/assets/images/seller_bg.png')" }}
      >
        <div className="container">
          {/* Section Title */}
          <div className="pb-6">
            <h2 className="text-2xl md:text-40 text-secondary font-semibold tracking-[2px]">
              Our Best Seller
            </h2>
          </div>

          {/* Slider Section */}
          <div className="relative flex flex-col items-center ">
            <Swiper
              modules={[Navigation, Autoplay]}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop={showDesktopArrows}
              breakpoints={{
                320: { slidesPerView: 2, spaceBetween: 15 },
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 25 },
              }}
              onBeforeInit={(swiper) => {
                if (
                  typeof swiper.params.navigation !== "boolean" &&
                  swiper.params.navigation
                ) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                }
              }}
              className="w-full"
            >
              {products.map((item, index) => (
                <SwiperSlide key={index}>
                  <Link
                    href={item.link || "#"}
                    className="flex flex-col items-center text-center group xl:py-10"
                  >
                    <div className="w-full">
                      <Image
                        // src={
                        //   item.baseImage || "/assets/images/default-gallery.jpg"
                        // }
                        src={
                          `${item?.baseImage}?tr=orig-true` ||
                          "/assets/images/default-gallery.jpg"
                        }
                        alt={item.name}
                        width={600}
                        height={240}
                        className="h-40  md:h-80 4xl:h-100! w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        unoptimized
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-2 w-full justify-center ">
                      <p className="truncate   text-lg 4xl:text-22! font-medium text-secondary">
                        {item.name}
                      </p>

                      <span className="text-base md:text-2xl shrink-0 text-secondary">
                        <ChevronRight className="w-5 h-5" />
                      </span>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Desktop Arrows — only if more than 3 products */}
            {showDesktopArrows && (
              <div className="hidden xl:flex justify-between w-full absolute top-1/2 -translate-y-1/2 z-20 left-0 right-0 px-4">
                <button
                  ref={prevRef}
                  className="bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none hover:bg-btn/80 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  ref={nextRef}
                  className="bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none hover:bg-btn/80 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>
            )}

            {/* Mobile Arrows — ALWAYS SHOW */}
            {showMobileArrows && (
              // <div className="flex justify-center gap-4 mt-6 xl:hidden">
              //   <button
              //     ref={prevRef}
              //     className="bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors"
              //   >
              //     <ChevronLeft className="w-4 h-4 text-white" />
              //   </button>
              //   <button
              //     ref={nextRef}
              //     className="bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors"
              //   >
              //     <ChevronRight className="w-4 h-4 text-white" />
              //   </button>
              // </div>
              <div className="flex justify-center gap-4 mt-6 xl:hidden">
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors  cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>

                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  className="bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors  cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
