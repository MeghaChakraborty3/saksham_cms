"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import FilterBar from "@/components/shared/FilterBar";

type Slide = { id: number; src: string; alt?: string };
type Product = { name: string; img: string; link: string };
type Category = {
  id: number;
  logoSrc: string;
  title: string;
  productSrcs: string[];
  href?: string;
  bgColor?: string;
};

const slides: Slide[] = [
  { id: 1, src: "/assets/images/distributor.jpg", alt: "Slide 1" },
  { id: 2, src: "/assets/images/brand-banner.jpg", alt: "Slide 2" },
  { id: 3, src: "/assets/images/brand-banner.jpg", alt: "Slide 3" },
];

const videoSrc = "/assets/videos/testimonial.mp4";
const poster = "/assets/images/video_banner.jpg";

const products: Product[] = [
  {
    name: "BASIL",
    img: "/assets/images/discover (1).png",
    link: "/brand-list/index",
  },
  {
    name: "BLACKBERRY",
    img: "/assets/images/discover (2).png",
    link: "/product/blackberry",
  },
  {
    name: "BUBBLE GUM",
    img: "/assets/images/discover (3).png",
    link: "/product/bubble-gum",
  },
  {
    name: "BLUEBERRY",
    img: "/assets/images/discover (4).png",
    link: "/product/blueberry",
  },
  {
    name: "STRAWBERRY",
    img: "/assets/images/discover (1).png",
    link: "/product/strawberry",
  },
  {
    name: "MANGO",
    img: "/assets/images/discover (2).png",
    link: "/product/mango",
  },
  {
    name: "LIME",
    img: "/assets/images/discover (3).png",
    link: "/product/lime",
  },
];

const sampleCategories: Category[] = [
  {
    id: 1,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "SYRUPS",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 2,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "PUREES",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 3,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "REMIX",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 4,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "SAUCES",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 5,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "COCKTAIL",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 6,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "FLAVORS",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 7,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "SAUCES",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
  {
    id: 8,
    logoSrc: "/assets/images/MATHIEU.png",
    title: "DRINK MIXERS",
    productSrcs: ["/assets/images/remix1.png"],
    href: "#",
  },
];

export default function BrandList() {
  // video refs & state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const controlVisible = !isPlaying || (isPlaying && hovered);

  // Swiper navigation DOM refs (we expose DOM nodes to Swiper via state)
  const mainPrev = useRef<HTMLButtonElement | null>(null);
  const mainNext = useRef<HTMLButtonElement | null>(null);
  const discoverPrev = useRef<HTMLButtonElement | null>(null);
  const discoverNext = useRef<HTMLButtonElement | null>(null);

  // state to hold available nav elements so we can pass them to Swiper on mount
  const [mainNav, setMainNav] = useState<{
    prevEl?: HTMLElement | null;
    nextEl?: HTMLElement | null;
  }>({});
  const [discoverNav, setDiscoverNav] = useState<{
    prevEl?: HTMLElement | null;
    nextEl?: HTMLElement | null;
  }>({});

  useEffect(() => {
    setMainNav({ prevEl: mainPrev.current, nextEl: mainNext.current });
    setDiscoverNav({
      prevEl: discoverPrev.current,
      nextEl: discoverNext.current,
    });
  }, []);

  useEffect(() => {
    const videoRefCurrent = videoRef.current
    return () => {
      if (videoRefCurrent && !videoRefCurrent.paused)
        videoRefCurrent.pause();
    };
  }, []);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (v.paused) {
        await v.play();
        setIsPlaying(true);
      } else {
        v.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      console.warn("Playback prevented:", err);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlay();
    }
  };

  return (
    <>
      {/* ---------- Slider Section ---------- */}
      <section
        className="relative w-full group cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Swiper
          modules={[Navigation, Autoplay]}
          slidesPerView={1}
          navigation={{
            prevEl: mainNav.prevEl as any,
            nextEl: mainNav.nextEl as any,
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          speed={800}
          className="w-full h-[260px] sm:h-[360px] md:h-[500px] lg:h-[640px]"
        >
          {slides.map((s) => (
            <SwiperSlide key={s.id}>
              <div className="relative w-full h-full">
                <Image
                  src={s.src}
                  alt={s.alt || `slide-${s.id}`}
                  fill
                  priority={s.id === 1}
                  sizes="100vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Arrows visible on all devices */}
        <button
          ref={(el) => {
            mainPrev.current = el;
          }}
          className="absolute top-1/2 left-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
          aria-label="Previous"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          ref={(el) => {
            mainNext.current = el;
          }}
          className="absolute top-1/2 right-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
          aria-label="Next"
        >
          <ChevronRight size={20} />
        </button>
      </section>

      {/* filter section */}
      <FilterBar />

      {/* product box section */}
      <section className="md:py-10 py-5 bg-soft-gold">
        <div className="container">
          <div className="grid grid-cols-2 xl:gap-10 md:gap-6 gap-4">
            <div className=" overflow-hidden relative">
              <div className="relative">
                <Image
                  src="/assets/images/product-box-1.png"
                  alt="Brand Box 1"
                  width={875}
                  height={825}
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                  priority
                />
              </div>
            </div>
            <div className=" overflow-hidden relative">
              <div className="relative ">
                <Image
                  src="/assets/images/product-box-2.png"
                  alt="Brand Box 1"
                  width={875}
                  height={825}
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Video Section  ---------- */}
      <section
        className="md:py-10 py-5 bg-soft-gold"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="container">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isPlaying}
            onClick={() => togglePlay()}
            onKeyDown={onKeyDown}
            className="relative rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-btn"
            style={{ cursor: "pointer" }}
          >
            <video
              ref={videoRef}
              src={videoSrc}
              poster={poster}
              className="w-full h-[220px] sm:h-[320px] md:h-[420px] lg:h-[520px] object-cover"
              playsInline
              preload="metadata"
            />

            <div className="absolute inset-0 bg-black/20 pointer-events-none" />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className={`pointer-events-auto select-none flex items-center justify-center transition-opacity duration-150 ${controlVisible ? "opacity-100" : "opacity-0"
                  }`}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255, 255, 255, 0.12)",
                    border: "8px solid rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(180deg, rgba(246,246,246,0.3) 0%, rgba(144,144,144,0.3) 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "inset 0 0 8px rgba(255,255,255,0.4)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {isPlaying ? (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="6"
                          y="5"
                          width="3.8"
                          height="14"
                          rx="0.6"
                          fill="#ffffff"
                        />
                        <rect
                          x="14.2"
                          y="5"
                          width="3.8"
                          height="14"
                          rx="0.6"
                          fill="#ffffff"
                        />
                      </svg>
                    ) : (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M5 3v18l15-9L5 3z" fill="#ffffff" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Discover More Section === */}
      <section className="py-5 bg-soft-gold">
        <div
          className="py-10 bg-center bg-cover mx-auto border-btn border-2"
          style={{ backgroundImage: "url('/assets/images/discover_bg.png')" }}
        >
          <div className="container">
            <div className="pb-6">
              <h2 className="text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]">
                Our Best Seller
              </h2>
            </div>

            <div className="relative flex flex-col items-center xl:py-10">
              <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={20}
                slidesPerView={2}
                navigation={{
                  prevEl: discoverNav.prevEl as any,
                  nextEl: discoverNav.nextEl as any,
                }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                breakpoints={{
                  320: { slidesPerView: 2, spaceBetween: 15 },
                  640: { slidesPerView: 2, spaceBetween: 20 },
                  768: { slidesPerView: 4, spaceBetween: 20 },
                  1024: { slidesPerView: 6, spaceBetween: 25 },
                }}
                className="w-full"
              >
                {products.map((item, index) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={item.link}
                      className="flex flex-col items-center text-center group"
                    >
                      <div className="w-full max-w-[220px]">
                        <Image
                          src={item.img}
                          alt={item.name}
                          width={300}
                          height={240}
                          className="max-h-60 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-4 text-lg font-medium text-secondary">
                        {item.name} <span className="text-lg">›</span>
                      </p>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Desktop Arrows - positioned outside Swiper */}
              <div className="hidden xl:flex justify-between w-full absolute top-1/2 -translate-y-1/2 z-20">
                <button
                  ref={(el) => {
                    discoverPrev.current = el;
                  }}
                  className="bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  ref={(el) => {
                    discoverNext.current = el;
                  }}
                  className="bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Mobile Arrows - below Slider */}
              <div className="flex justify-center gap-4 mt-6 xl:hidden">
                <button
                  ref={(el) => {
                    // also set mobile refs if needed
                    discoverPrev.current = el;
                  }}
                  className="bg-btn shadow-lg rounded-full p-3 focus:outline-none"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <button
                  ref={(el) => {
                    discoverNext.current = el;
                  }}
                  className="bg-btn shadow-lg rounded-full p-3 focus:outline-none"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  Category section */}
      <section className="py-5 bg-soft-gold">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-10">
            {sampleCategories.map((c) => (
              <article
                key={c.id}
                className="relative rounded-2xl overflow-hidden bg-[var(--dark-sea-green)]"
                aria-labelledby={`cat-${c.id}`}
              >
                <div className="pt-6 pb-2 flex justify-center items-end">
                  <div className="mr-3">
                    <Image
                      src="/assets/images/border.png"
                      alt="border"
                      width={80}
                      height={60}
                    />
                  </div>
                  <div className="relative w-full h-24 sm:h-32 xl:h-40">
                    <Image
                      src={c.logoSrc}
                      alt={`${c.title} logo`}
                      fill
                      className="object-contain object-center"
                    />
                  </div>
                  <div className=" ml-3">
                    <Image
                      src="/assets/images/border.png"
                      alt="border"
                      width={80}
                      height={60}
                    />
                  </div>
                </div>

                <h3
                  id={`cat-${c.id}`}
                  className="text-center text-xl md:text-3xl 4xl:text-[40px] font-semibold text-[var(--dark-green)] tracking-wide"
                >
                  {c.title}
                </h3>

                <div className="flex items-center justify-center gap-3 px-2 py-3 md:px-4 md:py-6">
                  {c.productSrcs.slice(0, 3).map((p, idx) => (
                    <div
                      key={idx}
                      className="relative w-3/3 h-24 sm:h-50 xl:h-60"
                    >
                      <Image
                        src={p}
                        alt={`${c.title} product ${idx + 1}`}
                        fill
                        className="object-contain object-center"
                      />
                    </div>
                  ))}
                </div>

                <div className="px-4 pb-6 flex justify-center">
                  <Link
                    href={c.href ?? "#"}
                    className="text-xs 4xl:text-xl uppercase bg-white/90 border text-btn border-btn px-4 py-2 rounded-md shadow-sm hover:bg-white transition"
                    aria-label={`Shop all ${c.title}`}
                  >
                    Shop All
                  </Link>
                </div>

                <div className="pointer-events-none absolute left-0 top-0 h-full w-3 flex flex-col justify-center gap-2 opacity-60">
                  <span className="block w-2 h-10 border-btn rounded-r-md mx-0"></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* image box section */}
      <section className="py-5 md:py-10 bg-soft-gold">
        <div className="container">
          <div className="grid grid-cols-2 xl:gap-10 md:gap-6 gap-4">
            <div className="rounded-lg overflow-hidden">
              <Image
                src="/assets/images/brand_box1.png"
                alt="Brand Box 1"
                width={875}
                height={825}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
                priority
              />
            </div>
            <div className=" overflow-hidden relative">
              <div className="relative">
                <Image
                  src="/assets/images/brand_box1.png"
                  alt="Brand Box 1"
                  width={875}
                  height={825}
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
