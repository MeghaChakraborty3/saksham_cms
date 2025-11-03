"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Category {
    id: number;
    name: string;
    slug: string;
    image: string;
    parent_id: number | null;
}

interface Props {
    categories: Category[];
}

const logoSrc = "/assets/images/MATHIEU.png";

export default function CategoryGrid({ categories }: Props) {
    // ✅ Step 1: Find all top-level parent IDs (categories with parent_id = null)
    const parentIds = categories.filter(cat => cat.parent_id === null).map(cat => cat.id);

    // ✅ Step 2: Only include categories that are *direct children* of top-level parents
    const childCategories = categories.filter(cat => parentIds.includes(cat.parent_id as number));

    console.log(childCategories, "Filtered child categories (no grandchildren)");

    return (
        <section className="py-10 bg-[#f8f2e4]">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-6 md:gap-10">
                    {childCategories.map((cat) => (
                        <article
                            key={cat.id}
                            className="rounded-[20px] overflow-hidden bg-[#cfe0cc] flex flex-col justify-between shadow-sm hover:shadow-md transition"
                        >
                            {/* Logo */}
                            <div className="flex justify-center items-center pt-6">
                                <Image
                                    src={logoSrc}
                                    alt="Mathieu Teisseire logo"
                                    width={160}
                                    height={100}
                                    className="object-contain"
                                />
                            </div>

                            {/* Category name */}
                            <h3 className="text-center text-xl md:text-2xl font-semibold text-[#0a5c2b] uppercase tracking-wide py-2">
                                {cat.name}
                            </h3>

                            {/* Category image */}
                            <div className="relative w-full h-48 sm:h-56 flex justify-center items-center">
                                <Image
                                    src={cat.image || "/assets/images/placeholder.png"}
                                    alt={`${cat.name} image`}
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            {/* Button */}
                            <div className="py-6 flex justify-center">
                                <Link
                                    href={`/category/${cat.slug}`}
                                    className="uppercase text-[14px] font-medium bg-white text-[#0a5c2b] border border-[#0a5c2b] px-6 py-2 rounded-md hover:bg-[#0a5c2b] hover:text-white transition"
                                >
                                    Shop All
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
