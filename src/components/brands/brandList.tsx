"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { fetchBrandList } from "@/services/brands.service";
interface Brand {
    slug: string;
    name: string;
    image: string;
    logo?: string;
    city?: string;
    category_json?: { name: string }[];
    [key: string]: any; // keep other dynamic fields
}

interface Filters {
    Category: string[];
    Location: string[];
}

interface SelectedFilters {
    Category: string | null;
    Location: string | null;
}

export default function BrandListFilterWise() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [filteredBrands, setFilteredBrands] = useState<Brand[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const [filters, setFilters] = useState<Filters>({
        Category: [],
        Location: [],
    });

    const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
        Category: null,
        Location: null,
    });

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
    const [visibleCards, setVisibleCards] = useState<number[]>([]);

    useEffect(() => {
        const getBrands = async () => {
            try {
                const res = await fetchBrandList();
                console.log("Brands response:", res);

                const brandList: Brand[] = res?.brands || res?.brandData || [];

                setBrands(brandList);
                setFilteredBrands(brandList); // initial display

                // 🔹 Derive filter data dynamically
                const categories: string[] = [
                    ...new Set(
                        brandList.flatMap((b: Brand) =>
                            b.category_json?.map((c) => c.name.trim()) || []
                        )
                    ),
                ];
                const locations: string[] | any = [
                    ...new Set(brandList.map((b) => b.city).filter(Boolean) || []),
                ];

                setFilters({
                    Category: categories,
                    Location: locations,
                });
            } catch (error) {
                console.error("Error fetching brands:", error);
            } finally {
                setLoading(false);
            }
        };

        getBrands();

        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 1024);
        };
        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleFilterSelect = (type: keyof SelectedFilters, value: string) => {
        setSelectedFilters((prev) => ({
            ...prev,
            [type]: prev[type] === value ? null : value, // toggle
        }));
        setOpenDropdown(null);
    };

    useEffect(() => {
        let filtered = brands;

        if (selectedFilters.Category) {
            filtered = filtered.filter((b) =>
                b.category_json?.some((c) => c.name.trim() === selectedFilters.Category)
            );
        }

        if (selectedFilters.Location) {
            filtered = filtered.filter((b) => b.city === selectedFilters.Location);
        }

        setFilteredBrands(filtered);
    }, [selectedFilters, brands]);

    const toggleDropdown = (key: keyof Filters) => {
        setOpenDropdown(openDropdown === key ? null : key);
    };

    if (loading) return <p className="text-center py-10">Loading...</p>;

    return (
        <section id="brands-section" className="md:py-20 py-10">
            <div className="container mx-auto px-4">
                {/* Title */}
                <div className="pb-0 sm:pb-4">
                    <div className="flex items-center justify-center">
                        <hr className="flex-1 border-t border-gray mx-4 hidden sm:block" />
                        <h2 className="sec-title text-center mb-12">Featured Brands</h2>
                        <hr className="flex-1 border-t border-gray mx-4 hidden sm:block" />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 relative">
                    {Object.keys(filters).map((filterType) => (
                        <div key={filterType} className="relative">
                            <button
                                type="button"
                                onClick={() => toggleDropdown(filterType as keyof Filters)}
                                className="relative text-base md:text-lg inline-flex items-center bg-white border rounded-md border-btn px-4 py-2 cursor-pointer shadow-sm text-btn hover:bg-gray-100 focus:outline-none"
                            >
                                <span className="mr-2">
                                    {selectedFilters[filterType as keyof SelectedFilters]
                                        ? `${filterType}: ${selectedFilters[filterType as keyof SelectedFilters]}`
                                        : filterType}
                                </span>
                                <ChevronDown size={18} />
                            </button>

                            {openDropdown === filterType && (
                                <ul className="absolute top-full left-0 w-40 bg-white border border-gray shadow-md mt-1 z-20 rounded-md text-sm md:text-base">
                                    {filters[filterType as keyof Filters].map((option, idx) => (
                                        <li
                                            key={idx}
                                            className={`px-4 py-2 hover:bg-gray-100 text-black rounded-md cursor-pointer ${selectedFilters[filterType as keyof SelectedFilters] === option
                                                ? "bg-amber-100 font-medium"
                                                : ""
                                                }`}
                                            onClick={() =>
                                                handleFilterSelect(filterType as keyof SelectedFilters, option)
                                            }
                                        >
                                            {option}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>

                {/* Brands Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-6">
                    {filteredBrands.map((brand, index) => (
                        <Link
                            key={index}
                            href={`/brands/${brand.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brand-card relative group aspect-square overflow-hidden shadow-md bg-white cursor-pointer"
                        >
                            <Image
                                src={brand.image}
                                alt={brand.name}
                                width={300}
                                height={300}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                unoptimized
                            />

                            <div
                                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${isSmallScreen
                                    ? visibleCards.includes(index)
                                        ? "opacity-100"
                                        : "opacity-0"
                                    : "opacity-0 group-hover:opacity-100"
                                    }`}
                                style={{ background: "rgba(201, 155, 43, 0.8)" }}
                            >
                                <Image
                                    src={brand.logo || brand.image}
                                    alt={`Logo ${index + 1}`}
                                    width={200}
                                    height={60}
                                    className="max-w-[70%] max-h-[70%] object-contain drop-shadow-sm transition-all duration-1000 ease-in-out"
                                    unoptimized
                                />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* No results message */}
                {filteredBrands.length === 0 && (
                    <p className="text-center text-gray-500 mt-8">
                        No brands found for selected filters.
                    </p>
                )}
            </div>
        </section>
    );
}
