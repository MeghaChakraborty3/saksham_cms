"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import type { Swiper as SwiperType } from "swiper";

interface Banner {
    id: number;
    desktopImage: string;
    mobileImage?: string;
    ctaText?: string;
    ctaUrl?: string;
    title?: string;
}

export default function BrandBanner({ banners }: { banners: Banner[] }) {
    const mainPrev = useRef<HTMLButtonElement | null>(null);
    const mainNext = useRef<HTMLButtonElement | null>(null);
    const [showPopup, setShowPopup] = useState(false);

    if (!banners || banners.length === 0) return null;

    return (
        <section className="relative w-full group cursor-pointer">
            {/* ✅ Swiper Carousel */}
            <Swiper
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                navigation={{
                    prevEl: mainPrev.current,
                    nextEl: mainNext.current,
                }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop
                speed={800}
                className="w-full h-[260px] sm:h-[360px] md:h-[500px] lg:h-[640px]"
                onBeforeInit={(swiper: SwiperType) => {
                    if (swiper.params.navigation && typeof swiper.params.navigation !== "boolean") {
                        swiper.params.navigation.prevEl = mainPrev.current;
                        swiper.params.navigation.nextEl = mainNext.current;
                    }
                }}
            >
                {banners.map((banner) => (
                    <SwiperSlide key={banner.id}>
                        <div className="relative w-full h-full">
                            <Image
                                src={banner.desktopImage}
                                alt={banner.title || "Brand Banner"}
                                fill
                                priority
                                sizes="100vw"
                                style={{ objectFit: "cover" }}
                            />

                            {/* CTA button */}
                            {banner.ctaText && (
                                <div className="absolute bottom-8 left-8 z-20">
                                    <button
                                        onClick={() => setShowPopup(true)}
                                        className="bg-white/80 hover:bg-white text-black px-6 py-2 rounded-lg font-semibold shadow-lg transition-all duration-300"
                                    >
                                        {banner.ctaText}
                                    </button>
                                </div>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* ✅ Navigation Buttons */}
            <button
                ref={mainPrev}
                className="absolute top-1/2 left-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
                aria-label="Previous"
            >
                <ChevronLeft size={20} />
            </button>

            <button
                ref={mainNext}
                className="absolute top-1/2 right-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
                aria-label="Next"
            >
                <ChevronRight size={20} />
            </button>

            {/* ✅ Popup */}
            {showPopup && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-xl relative w-[90%] max-w-md text-center">
                        <h3 className="text-xl font-semibold mb-4">Popup Opened!</h3>
                        <p className="text-gray-600 mb-6">
                            This popup appears when you click the CTA button.
                        </p>
                        <button
                            onClick={() => setShowPopup(false)}
                            className="bg-black text-white px-5 py-2 rounded-lg"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
