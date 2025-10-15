"use client";
import React, { useState } from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";

export default function ProductLaunch({ data }: { data: NewsEventSection | undefined }) {
    const [selectedLaunch, setSelectedLaunch] = useState<any | null>(null);

    if (!data || !data.subsections?.length) return null;

    // Popup state

    return (
        <section className="py-10 md:py-20">
            <div className="container">
                <div className="text-center pb-8 md:pb-12">
                    <h2 className="sec-title">{data.title}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                    {data.subsections.map((launch) => (
                        <article
                            key={launch.id}
                            className="bg-white rounded-lg overflow-hidden border border-secondary shadow-sm hover:shadow-md flex flex-col"
                        >
                            <div className="relative h-44 md:h-80 w-full">
                                <Image
                                    src={launch.image || "/assets/images/default.jpg"}
                                    alt={launch.title}
                                    fill
                                    className="object-cover rounded-t-lg"
                                />
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-lg md:text-xl 4xl:text-2xl font-semibold text-black mb-4">
                                    {launch.title}
                                </h3>

                                <p
                                    className="text-base 4xl:text-xl text-black leading-relaxed mb-4 flex-1"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            launch.description?.slice(0, 120) +
                                            (launch.description?.length > 120 ? "..." : ""),
                                    }}
                                />

                                <div className="mt-auto">
                                    <button
                                        onClick={() => setSelectedLaunch(launch)}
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
            {selectedLaunch && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
                    <div
                        className="bg-white rounded-xl max-w-3xl w-full shadow-2xl relative flex flex-col"
                        style={{
                            maxHeight: "90vh",
                        }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedLaunch(null)}
                            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-gray-300 text-black hover:bg-btn hover:text-white transition-colors text-3xl font-bold rounded-full w-10 h-10 flex items-center justify-center z-20 shadow-md"
                            aria-label="Close"
                        >
                            ×
                        </button>

                        {/* Image */}
                        {selectedLaunch.image && (
                            <div className="relative h-56 md:h-80 w-full flex-shrink-0">
                                <Image
                                    src={selectedLaunch.image}
                                    alt={selectedLaunch.title}
                                    fill
                                    className="object-cover rounded-t-xl"
                                    priority
                                />
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar text-center">
                            <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                                {selectedLaunch.title}
                            </h2>

                            <div
                                className="text-base md:text-lg text-gray-700 leading-relaxed text-left"
                                dangerouslySetInnerHTML={{
                                    __html: selectedLaunch.description || "",
                                }}
                            />

                            {/* {selectedLaunch.cta && (
                                <div className="mt-6 text-center">
                                    <a
                                        href={selectedLaunch.cta}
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
