"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

interface Category {
    id: number;
    name: string;
    slug: string;
    brandLogo: string;
}




export default function FilterBar({ categories }: { categories: Category[] }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    // const [mobileOpenId, setMobileOpenId] = useState<number | null>(null);
    // const [hoveredDropdown, setHoveredDropdown] = useState<number | null>(null);


    const handleSearchSubmit = (value?: string) => {
        setMobileSearchOpen(false);
    };
    return (
        <header className="w-full bg-white shadow-sm">
            <div className="container flex items-center justify-between gap-4 py-2">
                {/* ✅ Brand Logo */}
                <div className="flex-shrink-0 w-20 md:w-30">
                    {categories?.length > 0 && categories[0]?.brandLogo ? (
                        <Image
                            // src="/assets/images/teisseire-logo.png"
                            src={categories[0]?.brandLogo || "/assets/images/teisseire-logo.png"}
                            alt="brand logo"
                            width={200}
                            height={40}
                            className="object-contain py-2"
                        />
                    ) : (
                        <div className="text-gray-400 text-sm">No Logo</div>
                    )}
                </div>


                {/*  Desktop Navigation (flat, same as static design) */}
                <nav className="hidden xl:block flex-1 overflow-visible">
                    <ul className="flex items-center gap-6 py-1">
                        {/* 🏠 Home */}
                        <li>
                            <Link
                                href="/"
                                className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                            >
                                Home
                            </Link>
                        </li>

                        {/*  Dynamic categories */}
                        {categories?.length > 0 ? (
                            categories.map((cat) => (
                                <li key={cat.id}>
                                    <Link
                                        href={`/category/${cat.slug}`}
                                        className="inline-flex items-center text-base 4xl:text-xl  px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                                    >
                                        {cat.name}
                                    </Link>
                                </li>
                            ))
                        ) : (
                            <li className="text-gray-500 text-base 4xl:text-xl">No categories available</li>
                        )}

                        {/*  Static More Dropdown (same as your static code) */}
                        <li className="relative group">
                            <button className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium">
                                More
                                <svg
                                    className="ml-2 h-3 w-3 transform transition-transform duration-150 group-hover:-rotate-180"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>

                            <ul className="absolute top-full left-0 z-50 p-2 bg-white w-48 rounded-lg shadow-lg mt-2  hidden group-hover:block">
                                <li>
                                    <Link
                                        href="/new-arrivals"
                                        className="block px-3 py-2 hover:bg-gray-100 rounded"
                                    >
                                        New Arrivals
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/offers"
                                        className="block px-3 py-2 hover:bg-gray-100 rounded"
                                    >
                                        Offers
                                    </Link>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </nav>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const val = (e.currentTarget.querySelector("#search-desktop") as HTMLInputElement)?.value;
                        handleSearchSubmit(val);
                    }}
                    className="hidden sm:block max-w-lg 2xl:max-w-2xl mx-auto"
                >
                    <div className="relative">
                        <svg
                            className="absolute left-3 top-1/2 -mt-[2px] transform -translate-y-1/2 w-5 h-5 text-btn"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <input
                            id="search-desktop"
                            name="q"
                            type="search"
                            placeholder="Search for products"
                            className="w-full pl-10 pr-4 py-3 rounded-sm border-2 border-btn bg-white text-base md:text-xl placeholder-btn focus:outline-none"
                            aria-label="Search"
                        />
                    </div>
                </form>

                {/* ✅ Mobile Menu Button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="xl:hidden p-2 rounded-md border border-gray-300 text-gray-700"
                    aria-label="Toggle navigation"
                >
                    {mobileOpen ? "✕" : "☰"}
                </button>
            </div>

            {mobileOpen && (
                <nav className="xl:hidden bg-white border-t border-gray-200">
                    <ul className="flex flex-col py-3">
                        <li>
                            <Link
                                href="/"
                                className="block px-4 py-2 text-secondary hover:text-black font-medium"
                                onClick={() => setMobileOpen(false)}
                            >
                                Home
                            </Link>
                        </li>

                        {categories?.length > 0 &&
                            categories.map((cat) => (
                                <li key={cat.id}>
                                    <Link
                                        href={`/category/${cat.slug}`}
                                        className="block px-4 py-2 text-secondary hover:text-black font-medium"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}

                        <li className="border-t mt-2">
                            <Link
                                href="/new-arrivals"
                                className="block px-4 py-2 text-secondary hover:text-black font-medium"
                                onClick={() => setMobileOpen(false)}
                            >
                                New Arrivals
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/offers"
                                className="block px-4 py-2 text-secondary hover:text-black font-medium"
                                onClick={() => setMobileOpen(false)}
                            >
                                Offers
                            </Link>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
