"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";

interface Category {
    id: number;
    name: string;
    slug: string;
    parent_id: number | null;
}

export default function FilterBar({ categories }: { categories: Category[] }) {
    const [openId, setOpenId] = useState<number | string | null>(null);
    const hoverTimeoutRef = useRef<number | null>(null);
    const CLOSE_DELAY = 150;

    // ✅ STEP 1 — Build category tree (parent → children → grandchildren)
    function buildCategoryTree(cats: Category[]) {
        const map = new Map<number, any>();
        const roots: any[] = [];

        cats.forEach((cat) => {
            map.set(cat.id, { ...cat, children: [] });
        });

        cats.forEach((cat) => {
            if (cat.parent_id) {
                const parent = map.get(cat.parent_id);
                if (parent) parent.children.push(map.get(cat.id));
            } else {
                roots.push(map.get(cat.id));
            }
        });

        return roots;
    }

    const categoryTree = buildCategoryTree(categories);

    // ✅ STEP 2 — Extract all top-level child categories (children of main categories)
    const topCategories = categoryTree.flatMap((main) => main.children || []);

    // ✅ Recursive dropdown rendering for subcategories
    const renderSubMenu = (subcats: Category[] | any[]) => {
        return (
            <ul className="p-2 bg-white border rounded-lg shadow-lg mt-2 min-w-[180px]">
                {subcats.map((sub) => (
                    <li key={sub.id} className="relative group">
                        <Link
                            href={`/category/${sub.slug}`}
                            className="block px-3 py-2 hover:bg-gray-100 rounded"
                        >
                            {sub.name}
                        </Link>

                        {sub.children && sub.children.length > 0 && (
                            <div className="absolute left-full top-0 mt-0 ml-1 hidden group-hover:block">
                                {renderSubMenu(sub.children)}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        );
    };

    const clearHoverTimeout = () => {
        if (hoverTimeoutRef.current) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
    };

    return (
        <header className="w-full bg-white shadow-sm">
            <div className="container flex items-center justify-between gap-4">
                {/* Logo */}
                <div className="flex-shrink-0 w-25 md:w-36">
                    <Image
                        src="/assets/images/teisseire-logo.png"
                        alt="logo"
                        width={200}
                        height={40}
                        className="object-contain"
                    />
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden xl:block flex-1 overflow-visible">
                    <ul className="flex items-center gap-6 py-1">

                        {/* 🏠 Home link */}
                        <li>
                            <Link
                                href="/"
                                className="inline-flex items-center text-base px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                            >
                                Home
                            </Link>
                        </li>

                        {/* Dynamic categories */}
                        {topCategories.map((cat) => (
                            <li
                                key={cat.id}
                                className="relative"
                                onMouseEnter={() => {
                                    clearHoverTimeout();
                                    setOpenId(cat.id);
                                }}
                                onMouseLeave={() => {
                                    hoverTimeoutRef.current = window.setTimeout(() => {
                                        setOpenId((prev) => (prev === cat.id ? null : prev));
                                    }, CLOSE_DELAY);
                                }}
                            >
                                <Link
                                    href="#"
                                    className="inline-flex items-center text-base px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setOpenId((prev) => (prev === cat.id ? null : cat.id));
                                    }}
                                >
                                    {cat.name}
                                    {cat.children?.length > 0 && (
                                        <svg
                                            className={`ml-2 h-3 w-3 transform transition-transform duration-150 ${openId === cat.id ? "-rotate-180" : ""
                                                }`}
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    )}
                                </Link>

                                {cat.children?.length > 0 && openId === cat.id && (
                                    <div className="absolute top-full left-0 z-50">
                                        {renderSubMenu(cat.children)}
                                    </div>
                                )}
                            </li>
                        ))}

                        {/* ⋯ More dropdown */}
                        <li
                            className="relative"
                            onMouseEnter={() => setOpenId("more")}
                            onMouseLeave={() => setOpenId(null)}
                        >
                            <button className="inline-flex items-center text-base px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium">
                                More
                                <svg
                                    className={`ml-2 h-3 w-3 transform transition-transform duration-150 ${openId === "more" ? "-rotate-180" : ""
                                        }`}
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

                            {openId === "more" && (
                                <ul className="absolute top-full left-0 z-50 p-2 bg-white border rounded-lg shadow-lg mt-2 min-w-[180px]">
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
                            )}
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
