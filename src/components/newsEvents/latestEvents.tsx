"use client";
import React from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";
import Link from "next/link";


export default function LatestEvents({ data }: { data: NewsEventSection | undefined }) {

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
                                        className="inline-block bg-btn text-white px-4 py-2 rounded text-base md:text-lg font-medium hover:shadow-md transition"
                                    >
                                        <Link href={`/news-events/${ev.slug}`}>Read More</Link>
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* 🔹 Popup / Modal */}
        </section>
    );
}
