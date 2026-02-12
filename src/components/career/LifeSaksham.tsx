"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const images: string[] = [
  "/assets/images/Life @ Saksham 1.jpeg",
  "/assets/images/Life @ Saksham 2.jpeg",
  "/assets/images/Life @ Saksham 3.jpeg",
  "/assets/images/Life @ Saksham 4.jpeg",
  "/assets/images/Life @ Saksham 5.jpeg",
  "/assets/images/Life @ Saksham 6.jpeg",
  "/assets/images/Life @ Saksham 7.png",
  "/assets/images/Life @ Saksham 8.jpg",
];

export default function LifeSaksham() {
  return (
    <section className="py-10 md:py-20 bg-white">
      <div className="container ">
        {/* Heading */}
        <div className="mb-6 md:mb-12 max-w-3xl mx-auto text-center">
          <h2 className="sec-title">Life @ Saksham</h2>
          <p className="sec-details">  vitae, voluptatum quibusdam vel impedit id velit labore quis autem at culpa temporibus ipsum. Iste, sed aspernatur?</p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3 },
          }}
          className="lifeSwiper"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="relative overflow-hidden  transition-all duration-500">
                <Image
                  src={img}
                  alt={`Life Saksham ${index}`}
                  width={600}
                  height={600}
                  className="w-full h-30 md:h-100 4xl:h-120! object-cover transition-transform duration-500"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
