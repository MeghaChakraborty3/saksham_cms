"use client";
import Image from "next/image";
import React from "react";

interface RecipeLifeStyleItem {
    id: number;
    image: string;
    alt?: string;
    description?: string;
}

interface RecipeLifeStyleProps {
    sections: RecipeLifeStyleItem[];
}

export default function RecipeLifeStyle({ sections }: RecipeLifeStyleProps) {
    if (!sections || sections.length === 0) return null;

    return (
        <section className="py-5 md:py-10 bg-soft-gold">
            <div className="container">
                {/* 🔹 Heading */}
                <div className="pb-6">
                    <h2 className="text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]">
                        Recipe
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 xl:gap-10 md:gap-6 gap-4">
                    {sections.map((item) => (
                        <div
                            key={item.id}
                            className="group relative rounded-lg overflow-hidden cursor-pointer"
                        >
                            {/* Image */}
                            <Image
                                src={item.image || "/assets/images/fallback.png"}
                                alt={item.alt || "Recipe Image"}
                                width={1000}
                                height={1000}
                                priority
                                className="w-full h-[300px] md:h-[500px] xl:h-[600px] 2xl:h-[700px] object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Description Overlay */}
                            {/* {item.description && (
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-center items-center text-center p-6">
                                    <p className="text-white text-3xl md:text-4xl 2xl:text-6xl max-w-md shelby-font">
                                        dangerouslySetInnerHTML={{ __html: item.description }}
                                    </p>
                                </div>

                            )} */}
                            {item.description && (
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-center items-center text-center p-6">
                                    <div
                                        className="text-white text-3xl md:text-4xl 2xl:text-6xl max-w-md shelby-font"
                                        dangerouslySetInnerHTML={{ __html: item.description }}
                                    />
                                </div>
                            )}

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
