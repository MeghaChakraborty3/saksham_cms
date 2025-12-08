"use client";
import Image from "next/image";
import React from "react";

interface SectionItem {
    id: number;
    image: string;
    title: string;
    slug: string;
}

interface OtherImagesProps {
    sections: SectionItem[];
}

export default function BannerImages({ sections }: OtherImagesProps) {
    if (!sections || sections.length === 0) return null;

    const [banner, ...others] = sections;

    return (
        <section className="py-5 md:py-10 bg-soft-gold">
            {banner && (
                <div className="w-full">
                    <Image
                        //   src={banner.image || "/assets/images/fallback.png"}
                        src={`${banner?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                        alt={banner.title || "Banner Image"}
                        width={1920}
                        height={800}
                        className="w-full h-auto"
                        priority
                        unoptimized
                    />
                </div>
            )}

            {others.length > 0 && (
                <div className="container mx-auto">
                    <div className="grid sm:grid-cols-2 xl:gap-10 md:gap-8 gap-5 pt-10">
                        {others.map((item) => (
                            <div
                                key={item.id}
                                className="relative overflow-hidden rounded-xl"
                            >
                                <Image
                                    // src={item.image || "/assets/images/fallback.png"}
                                    src={`${item?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                                    alt={item.title || "Other Image"}
                                    width={1920}
                                    height={281}
                                    className="w-full h-full object-cover"
                                    unoptimized
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
