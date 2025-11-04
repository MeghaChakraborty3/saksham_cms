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

export default function OtherImages({ sections }: OtherImagesProps) {
    if (!sections || sections.length === 0) return null;

    return (
        <section className="py-5 md:py-10 bg-soft-gold">
            <div className="container">
                <div className="grid grid-cols-2 xl:gap-10 md:gap-6 gap-4">
                    {sections.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-lg overflow-hidden relative bg-white shadow-md"
                        >
                            <Image
                                src={item.image || "/assets/images/fallback.png"}
                                alt={item.title || "Other Image"}
                                width={875}
                                height={825}
                                style={{ width: "100%", height: "auto", objectFit: "contain" }}
                                priority
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
