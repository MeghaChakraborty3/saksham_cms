"use client";

import React from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";

export default function Events({ data }: { data: NewsEventSection[] }) {
    // 🔹 Automatically detect year-based sections (e.g. "2022-2", "2023-2", "2024-2", "2025-2", etc.)
    const yearSections = data.filter((item) =>
        /^\d{4}-\d+$/.test(item.slug) // matches patterns like "2022-2", "2023-1", etc.
    );

    // Optional: sort by year descending (latest first)
    yearSections.sort((a, b) => b.title.localeCompare(a.title));

    if (!yearSections.length) return null;

    return (
        <section className="py-12 md:py-20 bg-soft-gold">
            <div className="container">
                {/* 🔹 Static Heading */}
                <div className="text-center md:pb-8 pb-14">
                    <h2 className="text-5xl md:text-7xl 4xl:text-8xl font-semibold text-gray tracking-[2px] lg:tracking-[10px]">
                        Latest Event
                    </h2>
                </div>

                <div className="space-y-8 lg:space-y-12">
                    {yearSections.map((item, idx) => {
                        const isEven = idx % 2 === 1;

                        const textClass = `order-1 ${isEven ? "md:order-2" : "md:order-1 md:text-left"
                            }`;
                        const imgWrapperClass = `relative h-48 xl:h-80 2xl:h-100 w-full rounded overflow-hidden order-2 ${isEven ? "md:order-1" : "md:order-2"
                            }`;

                        return (
                            <div
                                key={item.id}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-14 2xl:gap-25 items-center"
                            >
                                {/* Text */}
                                <div className={textClass}>
                                    {/* Year Title */}
                                    {item.title && (
                                        <div className="text-4xl md:text-6xl 4xl:text-7xl font-semibold tracking-[2px] xl:tracking-[15px] text-secondary mb-4 md:mb-8">
                                            {item.title}
                                        </div>
                                    )}

                                    {/* Description */}
                                    <div
                                        className="text-base md:text-xl text-black mb-4"
                                        dangerouslySetInnerHTML={{
                                            __html: item.shortDescription || "",
                                        }}
                                    />

                                    {/* CTA */}
                                    {item.cta && (
                                        <div className="mt-4 md:mt-8">
                                            <div className="site_btn hover:border-btn border-2">
                                                {item.cta}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Image */}
                                <div className={imgWrapperClass}>
                                    <Image
                                        src={item.image || "/assets/images/default.jpg"}
                                        alt={item.title || ""}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
