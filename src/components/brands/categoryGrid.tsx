"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";


interface Category {
    id: number;
    name: string;
    slug: string;
    image: string;
    logoSrc?: string;
    productSrcs?: string[];
    href?: string;
}

export default function CategoryGrid({ categories,
    brandColor }: {
        categories: Category[]
        brandColor?: string
    }) {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [navReady, setNavReady] = useState(false);

    useEffect(() => {
        setNavReady(true);
    }, []);

    return (
        <section className="py-5 bg-soft-gold relative">
            <div className="container mx-auto px-4 relative">
                {/* 🔹 Navigation buttons */}
                <div className="absolute top-1/2 left-2 right-2 z-10 flex justify-between px-2">
                    <button
                        ref={prevRef}
                        className="bg-white/90 hover:bg-white text-gray-700 rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer transition"
                        aria-label="Previous"
                    >
                        <span className="text-2xl">‹</span>
                    </button>
                    <button
                        ref={nextRef}
                        className="bg-white/90 hover:bg-white text-gray-700 rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer transition"
                        aria-label="Next"
                    >
                        <span className="text-2xl">›</span>
                    </button>
                </div>

                {/* Swiper Slider */}
                {navReady && (
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            nextEl: nextRef.current,
                            prevEl: prevRef.current,
                        }}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        loop={true}
                        speed={800}
                        spaceBetween={20}
                        slidesPerView={4.5}
                        breakpoints={{
                            320: { slidesPerView: 1.5 },
                            640: { slidesPerView: 2.5 },
                            1024: { slidesPerView: 3.3 },
                            1400: { slidesPerView: 4.5 },
                        }}
                        className="w-full rounded-2xl"
                    >
                        {categories.map((c) => (
                            <SwiperSlide key={c.id}>
                                {/* <article
                                    className="relative rounded-2xl overflow-hidden bg-[#d52322]"
                                    aria-labelledby={`cat-${c.id}`}
                                > */}
                                <article
                                    className="relative rounded-2xl overflow-hidden"
                                    style={{ backgroundColor: brandColor || "#d52322" }}
                                >
                                    {/* <div className="relative w-full h-24 sm:h-32 xl:h-40">
                                        <Image
                                            src={c.logoSrc || "/assets/images/mutti-logo.webp"}
                                            alt={`${c.name} logo`}
                                            fill
                                            className="object-contain object-center p-4"
                                        />
                                    </div> */}

                                    <h3
                                        id={`cat-${c.id}`}
                                        className="text-center text-xl md:text-3xl 4xl:text-6xl h-30 lg:h-34 font-semibold text-white tracking-wide pt-4 "
                                    >
                                        {c.name}
                                    </h3>

                                    <div className="flex items-center justify-center gap-3 p-2">
                                        {(c.productSrcs || [c.image])
                                            .slice(0, 3)
                                            .map((p: string, idx: number) => (
                                                <div key={idx} className="relative w-3/3 h-24 sm:h-50">
                                                    <Image
                                                        src={p || "/assets/images/placeholder.png"}
                                                        alt={`${c.name} product ${idx + 1}`}
                                                        fill
                                                        className="object-contain object-center"
                                                    />
                                                </div>
                                            ))}
                                    </div>

                                    <div className="px-4 pb-6 flex justify-center">
                                        {/* <Link
                                            href={`/category/${c.slug}`}
                                            className="text-xs 4xl:text-xl uppercase bg-white border text-red px-4 py-2 rounded-md shadow-sm hover:bg-white transition"
                                            aria-label={`Shop all ${c.name}`}
                                        >
                                            Explore
                                        </Link> */}
                                        <Link
                                            href={`/category/${c.slug}`}
                                            className="text-xs 4xl:text-xl uppercase bg-white border px-4 py-2 rounded-md shadow-sm hover:bg-white transition"
                                            aria-label={`Shop all ${c.name}`}
                                            style={{
                                                color: brandColor || "#d52322",
                                                borderColor: brandColor || "#d52322",
                                            }}
                                        >
                                            Explore
                                        </Link>

                                    </div>
                                </article>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
}
