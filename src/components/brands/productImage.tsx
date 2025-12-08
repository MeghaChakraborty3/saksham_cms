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

    if (sections.length === 1) {
        const item = sections[0];

        return (
            <section className="py-5 md:py-10 bg-soft-gold">

                <div className="w-full overflow-hidden rounded-xl">
                    <Image
                        src={`${item?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                        // src={item.image || "/assets/images/fallback.png"}
                        alt={item.title || "Banner Image"}
                        width={1920}
                        height={500}
                        className="w-full h-auto object-cover"
                        priority
                    />
                </div>

            </section>
        );
    }

    return (
        <section className="md:py-10 py-5 bg-soft-gold">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 grid-cols-1 xl:gap-10 md:gap-8 gap-5">

                    {/* Main Full Height Image */}
                    {sections[0] && (
                        <div className="relative overflow-hidden rounded-xl">
                            {/* <Image
                                src={sections[0].image || "/assets/images/fallback.png"}
                                // src={sections?.[0]?.image ? sections[0].image : "/assets/images/fallback.png?tr=orig-true"}
                                alt={sections[0].title || "Main Product Image"}
                                width={621}
                                height={400}
                                className="w-full h-full object-cover"
                                priority
                            /> */}

                            <Image
                                src={`${sections[0]?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                                alt={sections[0]?.title || "Main Product Image"}
                                width={621}
                                height={400}
                                priority
                            />
                        </div>
                    )}

                    {/* Right Side Two Stacked Images */}
                    <div className="grid grid-rows-2 xl:gap-10 md:gap-8 gap-5">
                        {sections[1] && (
                            <div className="relative overflow-hidden rounded-xl">
                                <Image
                                    src={`${sections[1]?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                                    alt={sections[1].title || "Product Image 1"}
                                    width={600}
                                    height={300}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                            </div>
                        )}

                        {sections[2] && (
                            <div className="relative overflow-hidden rounded-xl">
                                <Image
                                    src={`${sections[2]?.image}?tr=orig-true` || "/assets/images/fallback.png"}
                                    alt={sections[2].title || "Product Image 2"}
                                    width={600}
                                    height={300}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
