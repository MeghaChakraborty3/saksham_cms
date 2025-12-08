"use client";
import Image from "next/image";
import React from "react";

interface SectionItem {
    id: number;
    image: string;
    title: string;
    slug: string;
}

interface CategoryBannerProps {
    sections: SectionItem[];
}

export default function CategoryBanner({ sections }: CategoryBannerProps) {
    if (!sections || sections.length === 0) return null;

    const item = sections[0];

    return (
        <section className="py-5 md:py-10 bg-soft-gold">
            <div className="w-full">
                <Image
                    // src={item.image || "/assets/images/fallback.png"}
                    src={`${item?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                    alt={item.title || "Banner Image"}
                    width={1920}
                    height={300}
                    className="w-full h-auto"
                    priority
                    unoptimized
                />
            </div>
        </section>
    );
}
