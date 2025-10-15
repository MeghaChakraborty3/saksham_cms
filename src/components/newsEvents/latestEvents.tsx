"use client";
import React, { useState } from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";

export default function LatestEvents({ data }: { data: NewsEventSection | undefined }) {

    const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

    if (!data || !data.subsections?.length) return null;
    return (
        <section className="py-10 md:py-20 bg-soft-gold relative">
            <div className="container">
                <div className="text-center md:pb-12 pb-8">
                    <h1 className="sec-title">{data.title}</h1>
                    <p
                        className="sec-details"
                        dangerouslySetInnerHTML={{
                            __html:
                                data.shortDescription ||
                                "Explore Opportunity to growth with Saksham",
                        }}
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                    {data.subsections.map((ev) => (
                        <article
                            key={ev.id}
                            className="bg-white rounded-lg overflow-hidden border border-secondary shadow-sm flex flex-col"
                        >
                            <div className="relative h-44 md:h-80 w-full">
                                <Image
                                    src={ev.image || "/assets/images/default.jpg"}
                                    alt={ev.title}
                                    fill
                                    className="object-cover"
                                    priority={false}
                                />
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-lg md:text-xl 4xl:text-2xl font-semibold text-black mb-4">
                                    {ev.title}
                                </h3>

                                <p
                                    className="text-base 4xl:text-xl text-black leading-relaxed mb-4 flex-1"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            ev.description?.slice(0, 120) +
                                            (ev.description?.length > 120 ? "..." : ""),
                                    }}
                                />

                                <div className="mt-auto">
                                    <button
                                        onClick={() => setSelectedEvent(ev)}
                                        className="inline-block bg-btn text-white px-4 py-2 rounded text-base md:text-lg font-medium hover:shadow-md transition"
                                    >
                                        Read More
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* 🔹 Popup / Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
                    <div
                        className="bg-white rounded-xl max-w-3xl w-full shadow-2xl relative flex flex-col"
                        style={{
                            maxHeight: "90vh",
                        }}
                    >
                        {/* 🔹 Close Button */}
                        <button
                            onClick={() => setSelectedEvent(null)}
                            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-gray-300 text-black hover:bg-btn hover:text-white transition-colors text-3xl font-bold rounded-full w-10 h-10 flex items-center justify-center z-20 shadow-md"
                            aria-label="Close"
                        >
                            ×
                        </button>

                        {/* 🔹 Image (Fixed height, not cut off) */}
                        {selectedEvent.image && (
                            <div className="relative h-44 md:h-80 w-full">
                                <Image
                                    src={selectedEvent.image}
                                    alt={selectedEvent.title}
                                    fill
                                    className="object-cover rounded-t-xl"
                                    priority
                                />
                            </div>
                        )}

                        {/* 🔹 Content (Scrollable if long) */}
                        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar text-center">
                            <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                                {selectedEvent.title}
                            </h2>

                            <div
                                className="text-base md:text-lg text-gray-700 leading-relaxed text-left"
                                dangerouslySetInnerHTML={{
                                    __html: selectedEvent.description || "",
                                }}
                            />

                            {/* {selectedEvent.cta && (
                                <div className="mt-6 text-center">
                                    <a
                                        href={selectedEvent.cta}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-btn text-white px-5 py-2 rounded font-medium hover:shadow-md transition"
                                    >
                                        Visit Link
                                    </a>
                                </div>
                            )} */}
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}
