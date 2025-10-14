"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";

import "swiper/css";
import Link from "next/link";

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
  const swiperRef = useRef<any | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(1);
  const total = slides.length;

  const safeStartAutoplay = () => {
    try {
      if (swiperRef.current?.autoplay?.start)
        swiperRef.current.autoplay.start();
    } catch (e) {}
  };
  const safeStopAutoplay = () => {
    try {
      if (swiperRef.current?.autoplay?.stop) swiperRef.current.autoplay.stop();
    } catch (e) {}
  };

  // Prev with correct wrap-around
  const goPrev = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    const real =
      typeof swiper.realIndex === "number"
        ? swiper.realIndex
        : swiper.activeIndex ?? 0;
    const prevLogical = real - 1;
    if (prevLogical < 0 && typeof swiper.slideToLoop === "function") {
      swiper.slideToLoop(total - 1, 700, true);
    } else {
      swiper.slidePrev(700);
    }
    if (autoPlay) safeStartAutoplay();
  };

  // Next with correct wrap-around
  const goNext = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    const real =
      typeof swiper.realIndex === "number"
        ? swiper.realIndex
        : swiper.activeIndex ?? 0;
    const nextLogical = real + 1;
    if (nextLogical >= total && typeof swiper.slideToLoop === "function") {
      swiper.slideToLoop(0, 700, true);
    } else {
      swiper.slideNext(700);
    }
    if (autoPlay) safeStartAutoplay();
  };

  const handleSwiperInit = (swiper: any) => {
    swiperRef.current = swiper;
    setCurrentIndex((swiper.realIndex ?? swiper.activeIndex) + 1);
    if (autoPlay) setTimeout(() => safeStartAutoplay(), 50);
  };

  const handleSlideChange = (swiper: any) => {
    setCurrentIndex((swiper.realIndex ?? swiper.activeIndex) + 1);
    if (autoPlay) setTimeout(() => safeStartAutoplay(), 20);
  };

  // safety: ensure autoplay runs
  useEffect(() => {
    if (!autoPlay) {
      safeStopAutoplay();
      return;
    }
    safeStartAutoplay();
    const checker = setInterval(() => {
      if (!swiperRef.current) return;
      const running = !!(
        swiperRef.current.autoplay && swiperRef.current.autoplay.running
      );
      if (!running) safeStartAutoplay();
    }, 2000);
    return () => clearInterval(checker);
  }, [autoPlay]);

  return (
    <section className="py-5 md:py-20 bg-soft-gold">
      <div className="container">
        <div className="max-w-4xl pb-8 md:pb-12">
          <h2 className="sec-title">Why Join Saksham?</h2>
          <p className="sec-details">
            Because here, your role matters—and your passion shapes how India
            experiences food & beverages.
          </p>
        </div>

        <div className="relative">
          {/* show next slide partially */}
          <div className="overflow-visible rounded-sm">
            <Swiper
              modules={[Autoplay, Keyboard]}
              onSwiper={handleSwiperInit}
              onSlideChange={handleSlideChange}
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={0}
              loop={true}
              // modern loop clones
              loopAdditionalSlides={slides.length}
              centeredSlides={false}
              keyboard={{ enabled: true }}
              autoplay={
                autoPlay
                  ? {
                      delay: autoPlayDelay,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: false,
                      waitForTransition: false,
                    }
                  : false
              }
              speed={700}
              allowTouchMove={true}
              grabCursor={true}
              breakpoints={{
                1024: {
                  slidesPerView: 1.5,
                  spaceBetween: 32,
                },
              }}
              observer={true}
              observeParents={true}
              watchSlidesProgress={true}
              watchOverflow={true}
            >
              {slides.map((s) => (
                <SwiperSlide key={s.id} className="auto-slide">
                  <div className="w-full ">
                    <div className="flex flex-col lg:flex-row items-stretch gap-6">
                      <div className="w-full overflow-hidden ">
                        <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[420px]">
                          <Image
                            src={s.leftImage}
                            alt={s.title ?? ""}
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 1024px) 100vw, 66vw"
                          />
                        </div>
                      </div>

                      <div className="w-full flex items-center">
                        <div className="max-w-md lg:px-6">
                          {s.title && (
                            <h3 className="mt-3 text-xl md:text-2xl font-semibold text-black">
                              {s.title}
                            </h3>
                          )}
                          {s.copy && (
                            <p className="mt-3 text-base md:text-lg text-drakgray">
                              {s.copy}
                            </p>
                          )}
                          {s.cta && (
                            <div className="mt-4">
                              <Link
                                className="inline-flex items-center gap-2 rounded-md border border-btn px-4 py-2 text-base font-medium text-btn"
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

          {/* Fraction + Arrows centered below */}
          <div className="hidden md:flex absolute left-1/2 -bottom-16 transform -translate-x-1/2 items-center gap-3 z-20">
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex items-center justify-center w-10 h-12 bg-btn text-white shadow-sm hover:brightness-95 transition-all cursor-pointer"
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

            <div className="min-w-[44px] text-sm md:text-base font-medium text-black text-center">
              {currentIndex} / {total}
            </div>

            <button
              onClick={goNext}
              aria-label="Next slide"
              className="flex items-center justify-center w-10 h-12 bg-btn text-white shadow-sm hover:brightness-95 transition-all cursor-pointer"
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

          {/* Mobile arrows */}
          <div className="md:hidden mt-6 flex items-center justify-center gap-4">
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-9 h-9 bg-btn text-white shadow-sm cursor-pointer"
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

            <div className="min-w-[44px] text-sm font-medium text-black text-center">
              {currentIndex} / {total}
            </div>

            <button
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-9 h-9 bg-btn text-white shadow-sm cursor-pointer"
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
        </div>
      </div>
    </section>
  );
}
