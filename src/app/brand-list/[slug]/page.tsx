"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

// === Types ===
interface Product {
    name: string;
    img: string;
    link: string;
}

// === Static Data ===
const products: Product[] = [
    { name: "BASIL", img: "/assets/images/discover (1).png", link: "/product/basil" },
    { name: "BLACKBERRY", img: "/assets/images/discover (2).png", link: "/product/blackberry" },
    { name: "BUBBLE GUM", img: "/assets/images/discover (3).png", link: "/product/bubble-gum" },
    { name: "BLUEBERRY", img: "/assets/images/discover (4).png", link: "/product/blueberry" },
    { name: "STRAWBERRY", img: "/assets/images/discover (1).png", link: "/product/strawberry" },
];

// === Main Component ===
const BrandDetails = () => {
    return (
        <>
            {/* === Product Details Section === */}
            <section className="py-10 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <Image
                                src="/assets/images/Mathieu_Teisseire.png"
                                alt="Mathieu Teisseire"
                                width={500}
                                height={300}
                                className="w-30 md:w-45 mb-6"
                            />
                            <h2 className="text-3xl md:text-4xl 4xl:text-5xl font-bold text-black mb-4">
                                Mathieu Teisseire
                            </h2>
                            <p className="text-black leading-relaxed text-lg md:text-xl 4xl:text-2xl">
                                Established in 1720 in the French Alps, is France’s leading
                                syrup brand with nearly 300 years of heritage. Originally
                                producing liqueurs, it shifted to non-alcoholic syrups, offering
                                a wide range for sodas, teas, coffees, smoothies, mocktails, and
                                cocktails.
                            </p>
                        </div>
                        <div className="flex justify-center items-center">
                            <Image
                                src="/assets/images/Teisseire_Bottle.png"
                                alt="Teisseire Bottle"
                                width={600}
                                height={400}
                                className="h-auto w-[80%] max-w-md object-contain"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* === Flavour Origins Banner === */}
            <section
                className="py-16 md:py-24 relative bg-cover bg-center text-white text-center"
                style={{ backgroundImage: "url('/assets/images/origins_banner.jpg')" }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative max-w-4xl mx-auto px-6">
                    <h2 className="sec-title !text-white mb-6">FLAVOUR ORIGINS</h2>
                    <p className="text-lg md:text-xl leading-relaxed tracking-wider">
                        Native to tropical regions from Africa to Southeast Asia, Basil is
                        known as the “royal plant.” Most often used as sweet basil in
                        western cuisine, it adds freshness to dishes like pesto.
                    </p>
                </div>
            </section>

            {/* === Discover More Section === */}
            
            <section className="py-10 md:py-20">
                <div
                    className="py-10 bg-center bg-cover border-2 border-btn mx-auto"
                    style={{ backgroundImage: "url('/assets/images/discover_bg.png')" }}
                >
                    <div className="container relative px-4">
                        <div className="pb-6 text-center">
                            <h2 className="sec-title">Discover More Mathieu Teisseire</h2>
                        </div>

                        <div className="relative flex flex-col items-center">
                            {/* Swiper Carousel */}
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                spaceBetween={20}
                                slidesPerView={2}
                                navigation={{
                                    nextEl: ".custom-next",
                                    prevEl: ".custom-prev",
                                }}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                }}
                                loop={true}
                                breakpoints={{
                                    320: { slidesPerView: 2, spaceBetween: 15 },
                                    640: { slidesPerView: 2, spaceBetween: 20 },
                                    768: { slidesPerView: 3, spaceBetween: 20 },
                                    1024: { slidesPerView: 4, spaceBetween: 25 },
                                }}
                                className="w-full"
                            >
                                {products.map((item, index) => (
                                    <SwiperSlide key={index} className="!mr-4">
                                        <Link
                                            href={item.link}
                                            className="flex flex-col items-center text-center group"
                                        >
                                            <Image
                                                src={item.img}
                                                alt={item.name}
                                                width={300}
                                                height={240}
                                                className="max-h-60 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <p className="mt-4 text-lg font-medium text-secondary">
                                                {item.name} <span className="text-lg">›</span>
                                            </p>
                                        </Link>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Desktop Arrows - Outside Swiper */}
                            <div className="hidden xl:flex justify-between w-full absolute top-1/2 -translate-y-1/2 z-20 px-4">
                                <button className="custom-prev bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none">
                                    <ChevronLeft className="w-6 h-6 text-white" />
                                </button>
                                <button className="custom-next bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none">
                                    <ChevronRight className="w-6 h-6 text-white" />
                                </button>
                            </div>

                            {/* Mobile Arrows - Below Slider */}
                            <div className="flex justify-center gap-4 mt-6 xl:hidden">
                                <button className="custom-prev bg-btn shadow-lg rounded-full p-3 focus:outline-none">
                                    <ChevronLeft className="w-5 h-5 text-white" />
                                </button>
                                <button className="custom-next bg-btn shadow-lg rounded-full p-3 focus:outline-none">
                                    <ChevronRight className="w-5 h-5 text-white" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BrandDetails;