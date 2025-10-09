// src/components/WhyJoinSlider.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Slide = {
  id: number;
  leftImage: string;
  rightImage: string;
  eyebrow?: string;
  title?: string;
  copy?: string;
  cta?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    id: 1,
    leftImage: "/assets/images/career-slide(1).jpg",
    rightImage: "/assets/images/career-slide(2).jpg",
    eyebrow: "Innovation at Core",
    title: "Innovation at Core",
    copy: "From gourmet trends to tech-driven distribution, we’re changing the way F&B works.",
    cta: { label: "Learn More", href: "#" },
  },
  {
    id: 2,
    leftImage: "/assets/images/career-slide(2).jpg",
    rightImage: "/assets/images/career-slide(1).jpg",
    eyebrow: "Growth & Learning",
    title: "Grow With Us",
    copy: "We invest in your growth — structured learning, mentorship and real projects.",
    cta: { label: "See roles", href: "#" },
  },
  {
    id: 3,
    leftImage: "/assets/images/career-slide(1).jpg",
    rightImage: "/assets/images/career-slide(2).jpg",
    eyebrow: "People First",
    title: "People First",
    copy: "Collaboration and empathy are at the heart of how we build products and teams.",
    cta: { label: "Our culture", href: "#" },
  },
  {
    id: 4,
    leftImage: "/assets/images/career-slide(2).jpg",
    rightImage: "/assets/images/career-slide(1).jpg",
    eyebrow: "Impact",
    title: "Make an Impact",
    copy: "Be part of something that shapes how India experiences food and beverages.",
    cta: { label: "Apply now", href: "#" },
  },
];

export default function WhyJoinSlider({
  autoPlay = true,
  autoPlayDelay = 4500,
}: {
  autoPlay?: boolean;
  autoPlayDelay?: number;
}) {
  // navigation refs
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<any | null>(null);
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    if (prevRef.current && nextRef.current)
      Promise.resolve().then(() => setNavReady(true));
  }, []);

  useEffect(() => {
    const s = swiperRef.current;
    if (!s || !navReady) return;
    if (!s.params.navigation) s.params.navigation = {};
    s.params.navigation.prevEl = prevRef.current;
    s.params.navigation.nextEl = nextRef.current;
    if (s.navigation) {
      try {
        s.navigation.init();
        s.navigation.update();
      } catch {
        /* ignore */
      }
    }
  }, [navReady]);

  return (
    <section className="py-12 md:py-16 bg-soft-gold">
      <div className="container">
        <div className="max-w-4xl mb-6">
          <h2 className="sec-title">Why Join Saksham?</h2>
          <p className="sec-details">
            Because here, your role matters—and your passion shapes how India
            experiences food & beverages.
          </p>
        </div>

        <div className="relative">
          {/* Swiper */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay, Keyboard]}
            onSwiper={(s) => (swiperRef.current = s)}
            spaceBetween={32}
            slidesPerView={1}
            loop={true}
            pagination={{ type: "fraction" }}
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
            className="rounded-sm"
          >
            {slides.map((s) => (
              <SwiperSlide key={s.id}>
                {/* GRID: left image wider, center text narrower, right image narrow */}
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                  {/* LEFT (wider): set to 6 columns on lg -> larger */}
                  <div className="lg:col-span-6 px-4 lg:px-0">
                    <div className="w-full rounded-sm overflow-hidden shadow-sm">
                      <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[420px]">
                        <Image
                          src={s.leftImage}
                          alt={s.title ?? ""}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* CENTER (text): narrower at 3 columns */}
                  <div className="lg:col-span-3 px-4 lg:px-0">
                    <div className="max-w-md mx-auto lg:mx-0">
                      {s.eyebrow && (
                        <div className="text-sm font-semibold text-secondary">
                          {s.eyebrow}
                        </div>
                      )}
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
                          <a
                            className="inline-flex items-center gap-2 rounded-md border border-btn bg-[#fff8e6] px-4 py-2 text-sm font-medium text-[#6b4a24]"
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
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT (narrower): set to 3 columns */}
                  <div className="lg:col-span-3 px-4 lg:px-0">
                    <div className="w-full rounded-sm overflow-hidden shadow-sm">
                      <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[420px]">
                        <Image
                          src={s.rightImage}
                          alt={s.title ?? ""}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Controls & fraction (centered below) */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              ref={prevRef}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#e6c96a] text-white shadow-sm hover:brightness-95"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 18l-6-6 6-6"
                />
              </svg>
            </button>

            {/* Swiper injects fraction here; CSS below centers it */}
            <div className="text-sm text-gray-700"></div>

            <button
              ref={nextRef}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#e6c96a] text-white shadow-sm hover:brightness-95"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 18l6-6-6-6"
                />
              </svg>
            </button>
          </div>

          <style jsx>{`
            :global(.swiper-pagination) {
              display: flex;
              justify-content: center;
              margin-top: 10px;
              color: #5b4a3b;
            }
            :global(.swiper-pagination-fraction) {
              font-weight: 600;
            }
            :global(.swiper-pagination-bullets) {
              display: none;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
