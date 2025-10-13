
"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { Link } from "lucide-react";

type Slide = {
  id: number;
  leftImage: string;
  title?: string;
  copy?: string;
  cta?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    id: 1,
    leftImage: "/assets/images/career-slide(1).jpg",
    title: "Innovation at Core",
    copy: "From gourmet trends to tech-driven distribution, we’re changing the way F&B works.",
    cta: { label: "Learn More", href: "#" },
  },
  {
    id: 2,
    leftImage: "/assets/images/career-slide(2).jpg",
    title: "Grow With Us",
    copy: "We invest in your growth — structured learning, mentorship and real projects.",
    cta: { label: "See roles", href: "#" },
  },
  {
    id: 3,
    leftImage: "/assets/images/career-slide(1).jpg",
    title: "People First",
    copy: "Collaboration and empathy are at the heart of how we build products and teams.",
    cta: { label: "Our culture", href: "#" },
  },
  {
    id: 4,
    leftImage: "/assets/images/career-slide(2).jpg",
    title: "Make an Impact",
    copy: "Be part of something that shapes how India experiences food and beverages.",
    cta: { label: "Apply now", href: "#" },
  },
];

export default function JoinSaksham({
  autoPlay = true,
  autoPlayDelay = 4500,
}: {
  autoPlay?: boolean;
  autoPlayDelay?: number;
}) {
  // store swiper instance here
  const swiperRef = useRef<any | null>(null);

  // helpers to move slides (safe-check instance)
  const goPrev = () => {
    if (swiperRef.current && typeof swiperRef.current.slidePrev === "function") {
      swiperRef.current.slidePrev();
    }
  };
  const goNext = () => {
    if (swiperRef.current && typeof swiperRef.current.slideNext === "function") {
      swiperRef.current.slideNext();
    }
  };

  return (
    <section className="py-12 md:py-16 bg-soft-gold">
      <div className="container">
        <div className="max-w-4xl pb-8 md:pb-12">
          <h2 className="sec-title">Why Join Saksham?</h2>
          <p className="sec-details">
            Because here, your role matters—and your passion shapes how India
            experiences food & beverages.
          </p>
        </div>

        <div className="relative">
          {/* Show next slide partially */}
          <div className="overflow-visible rounded-sm">
            <Swiper
              modules={[Pagination, Autoplay, Keyboard]}
              onSwiper={(s) => (swiperRef.current = s)}
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
            loopAdditionalSlides={slides.length}
              centeredSlides={false}
              pagination={{ el: ".custom-fraction", type: "fraction" }}
              keyboard={{ enabled: true }}
              autoplay={
                autoPlay
                  ? {
                      delay: autoPlayDelay,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
                  : false
              }
              breakpoints={{
                1024: {
                  slidesPerView: 1.5,
                  spaceBetween: 32,
                },
              }}
            >
              {slides.map((s) => (
                <SwiperSlide key={s.id} className="auto-slide">
                  <div className="w-full shadow-sm">
                    <div className="flex flex-col lg:flex-row items-stretch gap-6">
                      {/* Image section */}
                      <div className="w-full overflow-hidden shadow-sm">
                        <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[420px]">
                          <Image
                            src={s.leftImage}
                            alt={s.title ?? ""}
                            fill
                            style={{
                              objectFit: "cover",
                              objectPosition: "center",
                            }}
                            sizes="(max-width: 1024px) 100vw, 66vw"
                          />
                        </div>
                      </div>

                      {/* Text section */}
                      <div className="w-full flex items-center">
                        <div className="max-w-md px-4 lg:px-0">
                          {s.title && (
                            <h3 className="mt-3 text-xl md:text-2xl font-semibold text-black">
                              {s.title}
                            </h3>
                          )}
                          {s.copy && (
                            <p className="mt-3 text-sm md:text-base text-gray-700">
                              {s.copy}
                            </p>
                          )}
                          {s.cta && (
                            <div className="mt-4">
                              <Link
                                className="inline-flex items-center gap-2 border border-btn px-4 py-2 text-base font-medium text-btn"
                                href={s.cta.href}
                              >
                                {s.cta.label}
                                <svg
                                  className="w-4 h-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Desktop arrows: right side */}
          <div className="hidden md:flex absolute left-3/6 -bottom-20 transform -translate-y-1/2 items-center gap-3 z-20">
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 bg-btn text-white shadow-sm hover:brightness-95"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="custom-fraction text-sm text-black font-medium" />

            <button
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 bg-btn text-white shadow-sm hover:brightness-95"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Mobile arrows: center bottom */}
          <div className="md:hidden mt-6 flex items-center justify-center gap-4">
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-9 h-9 bg-btn text-white shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="custom-fraction text-sm text-black font-medium" />

            <button
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-btn text-white shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <style jsx>{`
            :global(.swiper-slide) {
              display: flex;
              align-items: stretch;
              transition: transform 300ms ease;
            }

            :global(.auto-slide > div) {
              width: 100%;
            }

            :global(.swiper-wrapper) {
              align-items: stretch;
            }

            :global(.custom-fraction) {
              min-width: 56px;
              text-align: center;
            }

            .overflow-visible :global(.swiper-wrapper) {
              overflow: visible;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
