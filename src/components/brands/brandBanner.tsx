"use client";

import React, { useEffect, useRef, useState } from "react";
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
    const [mainNav, setMainNav] = useState<{
        prevEl?: HTMLElement | null;
        nextEl?: HTMLElement | null;
    }>({});
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        setMainNav({
            prevEl: mainPrev.current,
            nextEl: mainNext.current,
        });
    }, []);

    if (!banners || banners.length === 0) return null;

    return (
        <>
            <section className="relative w-full group cursor-pointer">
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
                    className="w-full"
                    onSwiper={(swiper) => {
                        setTimeout(() => {
                            const prev = mainPrev.current;
                            const next = mainNext.current;
                            if (prev && next && swiper.params.navigation) {
                                try {
                                    if (swiper.navigation) swiper.navigation.destroy();
                                } catch (e) { }
                                try {
                                    swiper.navigation.init();
                                    swiper.navigation.update();
                                } catch (e) { }
                            }
                        }, 0);
                    }}
                >
                    {banners.map((banner) => (
                        <SwiperSlide key={banner.id}>
                            <div className="w-full flex justify-center">
                                <Image
                                    src={`${banner?.desktopImage}?tr=orig-true`}
                                    // src={banner.desktopImage}                                   
                                    alt={banner.title || `slide-${banner.id}`}
                                    width={1920}
                                    height={1080}
                                    priority={banner.id === banners[0].id}
                                    className="w-full h-auto"
                                />
                            </div>

                            {/* CTA button on image */}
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
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation Arrows  */}
                <button
                    ref={(el) => {
                        mainPrev.current = el;
                    }}
                    className="absolute top-1/2 left-3 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
                    aria-label="Previous"
                >
                    <ChevronLeft size={20} />
                </button>

                <button
                    ref={(el) => {
                        mainNext.current = el;
                    }}
                    className="absolute top-1/2 right-3 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 bg-white/80 hover:bg-white text-black cursor-pointer rounded-full shadow-lg transition-all duration-300"
                    aria-label="Next"
                >
                    <ChevronRight size={20} />
                </button>
            </section>

            {/* Popup section */}
            {showPopup && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-xl relative w-[90%] max-w-md text-center">
                        <h3 className="text-xl font-semibold mb-4">
                            Popup Opened!
                        </h3>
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
        </>
    );
}
