"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect, useCallback } from "react";

interface Variant {
    src: string;
    label?: string;
}

interface GalleryItem {
    slug: string;
    title: string;
    image?: string;
    src?: string;
    alt?: string;
    variants?: Variant[];
    subsections?: {
        image: string;
        title?: string;
    }[];
}

interface GalleryProps {
    data: GalleryItem[];
}

export default function Gallery({ data }: GalleryProps) {
    // --- HOOKS ---
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [activeVariant, setActiveVariant] = useState(0);
    const [selectedVariantMap, setSelectedVariantMap] = useState<Record<number, number>>({});
    const modalRef = useRef<HTMLDivElement | null>(null);

    // --- FILTER GALLERY ITEMS ---
    const galleryItems = data.filter(
        (item) =>
            item.slug.includes("mixology-training-2") ||
            item.slug.includes("product-innovation-2") ||
            item.slug.includes("tasting-session-2") ||
            item.slug.includes("live-demonstrations-2")
    );

    // --- HELPERS ---
    const getVariantsForIndex = useCallback(
        (idx: number): Variant[] => {
            const item = galleryItems[idx];
            if (Array.isArray(item.variants) && item.variants.length > 0) {
                return item.variants;
            }
            return [{ src: item.image || item.src || "/assets/images/default-gallery.jpg", label: item.title }];
        },
        [galleryItems]
    );

    const openModal = (idx: number) => {
        setActiveIndex(idx);
        setActiveVariant(selectedVariantMap[idx] ?? 0);
        setOpen(true);
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        setOpen(false);
        document.body.style.overflow = "";
    };

    const variantNext = useCallback(() => {
        const variants = getVariantsForIndex(activeIndex);
        const next = (activeVariant + 1) % variants.length;
        setActiveVariant(next);
        setSelectedVariantMap((m) => ({ ...m, [activeIndex]: next }));
    }, [activeIndex, activeVariant, getVariantsForIndex]);

    const variantPrev = useCallback(() => {
        const variants = getVariantsForIndex(activeIndex);
        const prev = (activeVariant - 1 + variants.length) % variants.length;
        setActiveVariant(prev);
        setSelectedVariantMap((m) => ({ ...m, [activeIndex]: prev }));
    }, [activeIndex, activeVariant, getVariantsForIndex]);

    // const chooseVariantForActiveItem = (variantIdx: number) => {
    //     setSelectedVariantMap((m) => ({ ...m, [activeIndex]: variantIdx }));
    //     setActiveVariant(variantIdx);
    // };

    // --- KEYBOARD EVENTS ---
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (!open) return;
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowRight") variantNext();
            if (e.key === "ArrowLeft") variantPrev();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [open, variantNext, variantPrev]);

    const activeItem = galleryItems[activeIndex];
    const variants = getVariantsForIndex(activeIndex);
    const displayed = variants[activeVariant];

    // --- EARLY RETURN ---
    if (!data || data.length === 0) return null;

    return (
        <section className="py-10 md:py-20 bg-soft-gold">
            <div className="container mx-auto px-4">
                <div className="pb-8 md:pb-12 text-center">
                    <h2 className="sec-title">Gallery</h2>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                    {galleryItems.map((item, idx) => (
                        <article
                            key={idx}
                            onClick={() => openModal(idx)}
                            className="group border-2 border-btn rounded-sm bg-white cursor-pointer transition hover:shadow-lg"
                        >
                            <div className="overflow-hidden" style={{ background: "#f8f3ec" }}>
                                <div className="relative h-56 sm:h-64 md:h-80 4xl:!h-100">
                                    <Image
                                        src={item.image || item.src || "/assets/images/default-gallery.jpg"}
                                        alt={item.alt || item.title || "Gallery image"}
                                        width={400}
                                        height={400}
                                        className="object-cover w-full h-full border-b-2 border-btn group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="bg-white px-3 py-3 border-t border-btn text-center">
                                    <span className="text-base md:text-lg 4xl:!text-2xl font-semibold text-black tracking-wide">
                                        {item.title}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* --- MODAL POPUP --- */}
            {open && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    <div className="absolute inset-0 bg-black/60" onClick={closeModal} aria-hidden="true" />

                    <div ref={modalRef} className="relative z-10 max-w-6xl w-full bg-white rounded-lg shadow-xl overflow-hidden">
                        {/* header */}
                        <div className="flex items-center justify-between p-3 border-b border-gray-200">
                            <div>
                                <h3 className="text-lg font-semibold">{activeItem.title}</h3>
                                <p className="text-sm text-darkgray">
                                    Variant - {activeVariant + 1} / {variants.length}
                                </p>
                            </div>
                            <button
                                onClick={closeModal}
                                aria-label="Close"
                                className="px-2 py-1 rounded hover:bg-gray cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        {/* content */}
                        <div className="p-4 md:p-6 overflow-y-auto">
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Left: Big image */}
                                <div className="md:flex-1 flex items-center justify-center relative">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            variantPrev();
                                        }}
                                        aria-label="Previous variant"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer"
                                    >
                                        ‹
                                    </button>

                                    <Image
                                        src={displayed.src}
                                        alt={displayed.label || activeItem.title}
                                        width={800}
                                        height={600}
                                        className="h-[25vh] sm:h-[40vh] lg:h-[60vh] object-cover w-full cursor-pointer rounded-sm"
                                        onClick={variantNext}
                                    />

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            variantNext();
                                        }}
                                        aria-label="Next variant"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer"
                                    >
                                        ›
                                    </button>
                                </div>

                                {/* Right: Thumbnails */}
                                {/* <div className="md:w-70">
                                    <div className="mb-3">
                                        <h4 className="font-medium text-lg">{activeItem.title}</h4>
                                    </div>

                                    <div className="mt-4">
                                        <p className="text-sm font-semibold mb-2">More Images</p>
                                        <div className="grid grid-cols-3 gap-2 overflow-y-auto h-[15vh] sm:h-[25vh] lg:h-[45vh]">
                                            {activeItem.subsections && activeItem.subsections.length > 0
                                                ? activeItem.subsections.map((sub, si) => (
                                                    <button
                                                        key={si}
                                                        onClick={() => chooseVariantForActiveItem(si)}
                                                        className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border ${si === activeVariant ? "border-btn border-2 ring-btn" : "border-gray-200"
                                                            } bg-white`}
                                                    >
                                                        <Image
                                                            src={sub.image || "/assets/images/default-gallery.jpg"}
                                                            alt={sub.title || `subsection ${si + 1}`}
                                                            width={80}
                                                            height={80}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </button>
                                                ))
                                                : variants.map((v, vi) => (
                                                    <button
                                                        key={vi}
                                                        onClick={() => chooseVariantForActiveItem(vi)}
                                                        className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border ${vi === activeVariant ? "border-btn border-2 ring-btn" : "border-gray-200"
                                                            } bg-white`}
                                                    >
                                                        <Image
                                                            src={v.src || "/assets/images/default-gallery.jpg"}
                                                            alt={v.label || `variant ${vi + 1}`}
                                                            width={80}
                                                            height={80}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </button>
                                                ))}
                                        </div>
                                    </div>
                                </div> */}

                                <div className="md:w-70">
                                    <div className="mb-3">
                                        <h4 className="font-medium text-lg">{activeItem.title}</h4>
                                    </div>

                                    <div className="mt-4">
                                        <p className="text-sm font-semibold mb-2">More Images</p>
                                        <div className="grid grid-cols-3 gap-2 overflow-y-auto h-[15vh] sm:h-[25vh] lg:h-[45vh]">
                                            {activeItem.subsections && activeItem.subsections.length > 0 ? (
                                                activeItem.subsections.map((sub, si) => (
                                                    <div
                                                        key={si}
                                                        className="flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border border-gray-200 bg-white"
                                                    >
                                                        <Image
                                                            src={sub.image || "/assets/images/default-gallery.jpg"}
                                                            alt={sub.title || `subsection ${si + 1}`}
                                                            width={80}
                                                            height={80}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                ))
                                            ) : (
                                                variants.map((v, vi) => (
                                                    <div
                                                        key={vi}
                                                        className="flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border border-gray-200 bg-white"
                                                    >
                                                        <Image
                                                            src={v.src || "/assets/images/default-gallery.jpg"}
                                                            alt={v.label || `variant ${vi + 1}`}
                                                            width={80}
                                                            height={80}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
