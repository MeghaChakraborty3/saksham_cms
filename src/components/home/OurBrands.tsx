'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { HomeSection } from '@/types/home.type';

interface BrandProps {
  data: HomeSection | undefined;
}

// const logos: Logo[] = [
//   { id: 1, src: "/assets/images/teisseire.png", alt: "Teisseire" },
//   { id: 2, src: "/assets/images/mutti.png", alt: "Mutti" },
//   { id: 3, src: "/assets/images/montanini.png", alt: "Montanini" },
//   { id: 4, src: "/assets/images/5stagioni.png", alt: "5 Stagioni" },
//   { id: 5, src: "/assets/images/scotti.png", alt: "Scotti" },
//   { id: 6, src: "/assets/images/scotti.png", alt: "Scotti" },
// ];

export default function OurBrands({ data }: BrandProps) {
  if (!data) {
    return null;
  }

  return (
    <section className="bg-soft-gold py-10 md:py-20 brands">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-12">
          <h2 className="sec-title">{data?.title}</h2>
          <p
            className="sec-details"
            dangerouslySetInnerHTML={{ __html: data?.shortDescription }}
          />   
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
          {data?.subsections?.map((logo) => (
            <SwiperSlide key={logo.id}>
              <div className="flex justify-center items-center bg-white shadow-md aspect-square p-3">
                {logo.image && (
                  <Image
                    src={logo.image}
                    alt={logo.title}
                    width={200}
                    height={200}
                    className="h-full w-auto object-contain"
                  />
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination flex justify-center gap-4 pt-5 md:pt-15" />
      </div>
    </section>
  );
}