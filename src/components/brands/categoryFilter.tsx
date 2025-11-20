"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";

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
    const [mobileOpenId, setMobileOpenId] = useState<number | "more" | null>(null);


    const mobileMenuRef = useRef<HTMLDivElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement | null>(null);

    // Keep your dynamic logic
    const mainCategories = categories.slice(0, 3);
    const moreCategories = categories.slice(3);

    const handleSearchSubmit = (value?: string) => {
        setMobileSearchOpen(false);
    };

    // --- Static UI logic imported from your static code ---

    // Close on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (mobileOpen) {
                if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
                    setMobileOpen(false);
                    setMobileOpenId(null);
                }
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [mobileOpen]);

    // ESC close
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMobileOpen(false);
                setMobileOpenId(null);
                setMobileSearchOpen(false);
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = mobileOpen || mobileSearchOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen, mobileSearchOpen]);

    // Auto focus mobile search input
    useEffect(() => {
        if (mobileSearchOpen) {
            const t = setTimeout(() => searchInputRef.current?.focus(), 100);
            return () => clearTimeout(t);
        }
    }, [mobileSearchOpen]);

    return (
        <header className="w-full bg-white shadow-sm">
            <div className="container flex items-center justify-between gap-4 py-2">

                {/* Brand Logo */}
                <div className="flex-shrink-0 w-20 md:w-30">
                    {categories?.length > 0 && categories[0]?.brandLogo ? (
                        <Image
                            src={categories[0]?.brandLogo}
                            alt="brand logo"
                            width={200}
                            height={40}
                            className="object-contain py-2"
                        />
                    ) : (
                        <div className="text-gray-400 text-sm">No Logo</div>
                    )}
                </div>

                {/* -------------------- DESKTOP NAV (UNCHANGED) -------------------- */}
                <nav className="hidden xl:block flex-1 overflow-visible">
                    <ul className="flex items-center gap-6 py-1">
                        <li>
                            <Link
                                href="/"
                                className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                            >
                                Home
                            </Link>
                        </li>

                        {mainCategories.map((cat) => (
                            <li key={cat.id}>
                                {/* <Link
                                    href={`/category/${cat.slug}`}
                                    className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                                    
                                >
                                    {cat.name}
                                </Link> */}
                                <span className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium cursor-not-allowed">
                                    {cat.name}
                                </span>
                            </li>
                        ))}

                        {moreCategories.length > 0 && (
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

                                <ul className="absolute top-full left-0 z-50 p-2 bg-white w-48 rounded-lg shadow-lg mt-2 hidden group-hover:block">
                                    {moreCategories.map((cat) => (
                                        <li key={cat.id}>
                                            {/* <Link
                                                href={`/category/${cat.slug}`}
                                                className="block px-3 py-2 hover:bg-gray-100 rounded"
                                            >
                                                {cat.name}
                                            </Link> */}

                                            <span className="block px-3 py-2 hover:bg-gray-100 rounded cursor-not-allowed">
                                                {cat.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        )}
                    </ul>
                </nav>

                {/* Desktop search untouched */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const val = (e.currentTarget.querySelector("#search-desktop") as HTMLInputElement)?.value;
                        handleSearchSubmit(val);
                    }}
                    className="hidden sm:block max-w-lg mx-auto"
                >
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-btn" viewBox="0 0 20 20" fill="none">
                            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" />
                            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
                        </svg>

                        <input
                            id="search-desktop"
                            type="search"
                            placeholder="Search for products"
                            className="w-full pl-10 pr-4 py-3 rounded-sm border-2 border-btn text-base bg-white"
                        />
                    </div>
                </form>

                {/* Mobile Buttons */}
                <div className="xl:hidden flex items-center gap-3">
                    <button
                        aria-label="Open search"
                        onClick={() => setMobileSearchOpen(true)}
                        className="p-2 rounded hover:bg-gray-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-700"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
                        </svg>
                    </button>

                    {/* Mobile Filter Icon */}
                    <button
                        aria-label="Open menu"
                        onClick={() => setMobileOpen(true)}
                        className="rounded hover:bg-gray-100 p-2"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-700"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <line x1="4" y1="21" x2="4" y2="14" />
                            <line x1="4" y1="10" x2="4" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="12" />
                            <line x1="12" y1="8" x2="12" y2="3" />
                            <line x1="20" y1="21" x2="20" y2="16" />
                            <line x1="20" y1="12" x2="20" y2="3" />
                            <circle cx="4" cy="12" r="2" fill="currentColor" />
                            <circle cx="12" cy="8" r="2" fill="currentColor" />
                            <circle cx="20" cy="16" r="2" fill="currentColor" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ------------------------ MOBILE SEARCH OVERLAY ------------------------ */}
            <div
                className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${mobileSearchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <div
                    className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${mobileSearchOpen ? "opacity-100" : "opacity-0"
                        }`}
                    onClick={() => setMobileSearchOpen(false)}
                />

                <div
                    className={`relative w-full max-w-lg mx-4 transition-transform duration-300 ${mobileSearchOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
                        }`}
                >
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const val = (e.currentTarget.querySelector("#search-mobile") as HTMLInputElement)?.value;
                                handleSearchSubmit(val);
                            }}
                            className="flex items-center gap-3 px-4 py-3"
                        >
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
                            </svg>

                            <input
                                id="search-mobile"
                                ref={searchInputRef}
                                type="search"
                                placeholder="Search for products..."
                                className="flex-1 bg-transparent outline-none text-base"
                            />

                            <button onClick={() => setMobileSearchOpen(false)} className="p-2 rounded hover:bg-gray-100">
                                ✕
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* --------------------------- MOBILE DRAWER --------------------------- */}
            <div
                className={`fixed inset-0 z-50 transition-opacity duration-200 ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"
                    }`}
            >
                {/* Backdrop */}
                <div
                    className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${mobileOpen ? "opacity-100" : "opacity-0"
                        }`}
                    onClick={() => {
                        setMobileOpen(false);
                        setMobileOpenId(null);
                    }}
                />

                {/* Drawer */}
                <div
                    ref={mobileMenuRef}
                    className={`fixed left-0 right-0 bottom-0 bg-white rounded-t-xl shadow-xl max-h-[80vh] overflow-auto transform transition-transform duration-300 ${mobileOpen ? "translate-y-0" : "translate-y-full"
                        }`}
                >
                    <div className="px-4 pt-4 pb-6">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <div className="w-20">
                                <Image
                                    src={categories[0]?.brandLogo || "/assets/images/mutti-logo.webp"}
                                    alt="logo"
                                    width={160}
                                    height={34}
                                    className="object-contain"
                                />

                            </div>
                            <button
                                onClick={() => {
                                    setMobileOpen(false);
                                    setMobileOpenId(null);
                                }}
                                className="p-2 rounded hover:bg-gray-100"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Menu List */}
                        <nav className="mt-4">
                            <ul className="flex flex-col divide-y">

                                {/* Home */}
                                <li className="py-3">
                                    <Link
                                        href="/"
                                        className="text-base font-medium text-black block"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        Home
                                    </Link>
                                </li>

                                {/* Dynamic main categories */}
                                {mainCategories.map((cat) => (
                                    <li key={cat.id} className="py-3">
                                        <Link
                                            href={`/category/${cat.slug}`}
                                            className="text-base font-medium text-black block"
                                            onClick={() => setMobileOpen(false)}
                                        >
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}

                                {/* More categories — collapsible */}
                                {moreCategories.length > 0 && (
                                    <li className="py-3">
                                        <button
                                            onClick={() =>
                                                setMobileOpenId(mobileOpenId === "more" ? null : "more")
                                            }
                                            className="w-full flex items-center justify-between font-medium text-black cursor-pointer"
                                        >
                                            <span>More</span>

                                            {/* Arrow Icon */}
                                            <svg
                                                className={`w-5 h-5 transition-transform duration-200 ${mobileOpenId === "more" ? "rotate-180" : ""
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M6 9l6 6 6-6"
                                                />
                                            </svg>
                                        </button>

                                        {/* Collapsible Content */}
                                        <ul
                                            className={`pl-4 overflow-hidden transition-all duration-300 ${mobileOpenId === "more" ? "max-h-96 mt-2" : "max-h-0"
                                                }`}
                                        >
                                            {moreCategories.map((cat) => (
                                                <li key={cat.id} className="py-2">
                                                    <Link
                                                        href={`/category/${cat.slug}`}
                                                        className="text-base text-black block"
                                                        onClick={() => setMobileOpen(false)}
                                                    >
                                                        {cat.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                )}

                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
}
