"use client";
import React from "react";
import Image from "next/image";
import { NewsEventSection } from "@/app/news-events/page";
import Link from "next/link";


export default function ProductLaunch({ data }: { data: NewsEventSection | undefined }) {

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
                                    className="text-base 4xl:text-xl! text-black leading-relaxed mb-4 flex-1"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            launch.description?.slice(0, 120) +
                                            (launch.description?.length > 120 ? "..." : ""),
                                    }}
                                />

                                <div className="mt-auto">
                                    <button
                                        className="inline-block bg-btn text-white px-4 py-2 rounded text-base md:text-lg font-medium hover:shadow-md transition cursor-pointer"
                                    >
                                        <Link href={`/news-events/${launch.slug}`}>Read More</Link>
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
