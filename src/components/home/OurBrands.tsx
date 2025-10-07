'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';

// Define types
interface Logo {
  id: number;
  src: string;
  alt: string;
}

const logos: Logo[] = [
  { id: 1, src: "/assets/images/teisseire.png", alt: "Teisseire" },
  { id: 2, src: "/assets/images/mutti.png", alt: "Mutti" },
  { id: 3, src: "/assets/images/montanini.png", alt: "Montanini" },
  { id: 4, src: "/assets/images/5stagioni.png", alt: "5 Stagioni" },
  { id: 5, src: "/assets/images/scotti.png", alt: "Scotti" },
  { id: 6, src: "/assets/images/scotti.png", alt: "Scotti" },
];

export default function OurBrands() {
  return (
    <section className="bg-soft-gold py-10 md:py-20  brands">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto pb-8 md:pb-12">
            <h2 className="sec-title">Our Imported Brands</h2>
            <p className="sec-details">
              A curated selection of globally renowned food and beverage brands,
              sourced directly from Italy, France, and Spain.
            </p>
          </div>
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true, el: ".custom-pagination" }}
            spaceBetween={20}
            slidesPerView={3}
            breakpoints={{
              320: { slidesPerView: 3 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
          >
            {logos.map((logo) => (
              <SwiperSlide key={logo.id}>
                <div className="flex justify-center items-center bg-white shadow-md aspect-square p-3">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={200}
                    height={200}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="custom-pagination flex justify-center gap-4 pt-5 md:pt-15" />
        </div>
      </section>
  );
}