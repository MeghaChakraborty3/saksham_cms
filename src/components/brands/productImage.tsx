"use client";
import Image from "next/image";
import React from "react";

interface SectionItem {
    id: number;
    image: string;
    title: string;
    shortDescription: string;
    slug: string;
}

interface ProductImagesProps {
    sections: SectionItem[];
}

export default function ProductImages({ sections }: ProductImagesProps) {
    if (!sections || sections.length === 0) return null;

    return (
        <section className="md:py-10 py-5 bg-soft-gold">
            <div className="container">
                <div className="grid grid-cols-2 xl:gap-10 md:gap-6 gap-4">
                    {sections.map((item) => (
                        <div
                            key={item.id}
                            className="overflow-hidden relative rounded-2xl shadow-md bg-white"
                        >
                            <div className="relative">
                                <Image
                                    src={item.image || "/assets/images/fallback.png"}
                                    alt={item.title || "Product Image"}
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
                    ))}
                </div>
            </div>
        </section>
    );
}
