"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";

export default function Events({ data }: { data: NewsEventSection[] }) {
    const [open, setOpen] = useState(false);
    const [activeEvent, setActiveEvent] = useState<NewsEventSection | null>(null);
    const [activeVariant, setActiveVariant] = useState(0);
    const modalRef = useRef<HTMLDivElement | null>(null);

    // 🔹 Filter only year-based sections
    const yearSections = data.filter((item) => /^\d{4}-\d+$/.test(item.slug));
    yearSections.sort((a, b) => b.title.localeCompare(a.title));



    const openModal = (eventItem: NewsEventSection) => {
        setActiveEvent(eventItem);
        setActiveVariant(0);
        setOpen(true);
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        setOpen(false);
        setActiveEvent(null);
        document.body.style.overflow = "";
    };

    const variantNext = useCallback(() => {
        if (!activeEvent?.subsections) return;
        setActiveVariant((prev) => (prev + 1) % activeEvent.subsections.length);
    }, [activeEvent]);

    const variantPrev = useCallback(() => {
        if (!activeEvent?.subsections) return;
        setActiveVariant(
            (prev) => (prev - 1 + activeEvent.subsections.length) % activeEvent.subsections.length
        );
    }, [activeEvent]);

    // 🔹 Keyboard Navigation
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

    if (!yearSections.length) return null;

    return (
        <section className="py-12 md:py-20 bg-soft-gold">
            <div className="container">
                {/* 🔹 Static Heading */}
                <div className="text-center md:pb-8 pb-14">
                    <h2 className="text-5xl md:text-7xl 4xl:text-8xl font-semibold text-gray tracking-[2px] lg:tracking-[10px]">
                        Latest Event
                    </h2>
                </div>

                <div className="space-y-8 lg:space-y-12">
                    {yearSections.map((item, idx) => {
                        const isEven = idx % 2 === 1;

                        const textClass = `order-1 ${isEven ? "md:order-2" : "md:order-1 md:text-left"
                            }`;
                        const imgWrapperClass = `relative h-48 xl:h-80 2xl:h-100 w-full rounded overflow-hidden order-2 ${isEven ? "md:order-1" : "md:order-2"
                            }`;

                        return (
                            <div
                                key={item.id}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-14 2xl:gap-25 items-center"
                            >
                                {/* Text */}
                                <div className={textClass}>
                                    {item.title && (
                                        <div className="text-4xl md:text-6xl 4xl:text-7xl font-semibold tracking-[2px] xl:tracking-[15px] text-secondary mb-4 md:mb-8">
                                            {item.title}
                                        </div>
                                    )}

                                    <div
                                        className="text-base md:text-xl text-black mb-4"
                                        dangerouslySetInnerHTML={{
                                            __html: item.shortDescription || "",
                                        }}
                                    />

                                    {/* CTA → Opens Popup */}
                                    {item.cta && (
                                        <div className="mt-4 md:mt-8">
                                            <button
                                                className="site_btn hover:border-btn border-2"
                                                onClick={() => openModal(item)}
                                            >
                                                {item.cta}
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Image */}
                                <div className={imgWrapperClass}>
                                    <Image
                                        src={item.image || "/assets/images/default.jpg"}
                                        alt={item.title || ""}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* --- MODAL POPUP --- */}
            {open && activeEvent && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    <div
                        className="absolute inset-0 bg-black/60"
                        onClick={closeModal}
                        aria-hidden="true"
                    />

                    <div
                        ref={modalRef}
                        className="relative z-10 max-w-6xl w-full bg-white rounded-lg shadow-xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-3 border-b border-gray-200">
                            <div>
                                <h3 className="text-lg font-semibold">{activeEvent.title}</h3>
                                <p className="text-sm text-darkgray">
                                    Image - {activeVariant + 1} /{" "}
                                    {activeEvent.subsections?.length || 1}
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

                        {/* Content */}
                        <div className="p-4 md:p-6 overflow-y-auto">
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Left: Big image */}
                                <div className="md:flex-1 flex items-center justify-center relative">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            variantPrev();
                                        }}
                                        aria-label="Previous"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer"
                                    >
                                        ‹
                                    </button>

                                    {/* <Image
                                        src={
                                            activeEvent.subsections?.[activeVariant]?.image ||
                                            "/assets/images/default-gallery.jpg"
                                        }
                                        alt={activeEvent.subsections?.[activeVariant]?.title || ""}
                                        width={800}
                                        height={600}
                                        className="h-[25vh] sm:h-[40vh] lg:h-[60vh] object-cover w-full cursor-pointer rounded-sm"
                                        onClick={variantNext}
                                    /> */}

                                    <Image
                                        src={activeEvent.image}
                                        alt={activeEvent.title || ""}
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
                                        aria-label="Next"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer"
                                    >
                                        ›
                                    </button>
                                </div>

                                {/* Right: Thumbnails */}
                                <div className="md:w-70">
                                    <div className="mb-3">
                                        <h4 className="font-medium text-lg">
                                            {activeEvent.title}
                                        </h4>
                                    </div>

                                    <div className="mt-4">
                                        <p className="text-sm font-semibold mb-2">More Images</p>
                                        <div className="grid grid-cols-3 gap-2 overflow-y-auto h-[15vh] sm:h-[25vh] lg:h-[45vh]">
                                            {activeEvent.subsections?.map((sub, si) => (
                                                <button
                                                    key={si}
                                                    onClick={() => setActiveVariant(si)}
                                                    className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border ${si === activeVariant
                                                        ? "border-btn border-2 ring-btn"
                                                        : "border-gray-200"
                                                        } bg-white`}
                                                >
                                                    <Image
                                                        src={
                                                            sub.image || "/assets/images/default-gallery.jpg"
                                                        }
                                                        alt={sub.title || `subsection ${si + 1}`}
                                                        width={80}
                                                        height={80}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </button>
                                            ))}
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
