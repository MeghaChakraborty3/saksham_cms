"use client";
import Image from "next/image";
import React from "react";

interface SectionItem {
    id: number;
    image: string;
    title?: string;
    slug?: string;
}

interface OtherImagesProps {
    sections: SectionItem[];
}

export default function OtherImages({ sections }: OtherImagesProps) {
    if (!sections || sections.length === 0) return null;

    return (
        <section className="py-5 md:py-10 bg-soft-gold">
            {sections.map((item) => (
                <div key={item.id}>
                    <Image
                        // src={item.image || "/assets/images/fallback.png"}
                        src={`${item?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                        alt={item.title || "Separator Image"}
                        width={1920}
                        height={100}
                        className="w-full h-auto object-contain"
                        priority
                        unoptimized
                    />
                </div>
            ))}
        </section>
    );
}
