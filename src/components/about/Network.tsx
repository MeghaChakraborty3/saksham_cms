import { AboutSection } from '@/app/about-us/page'
import Image from "next/image";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function OurNetwork({ data }: { data: AboutSection | undefined }) {
    if (!data) return null;

    return (
        <section className="md:py-20 py-10 bg-soft-gold">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left column: heading + text */}
                    <div className="lg:col-span-7">
                        <h2 className="sec-title">
                            {data.title?.split("—")[0]?.trim()}
                            {data.title?.includes("—") && (
                                <span className="block">
                                    — {data.title.split("—")[1]?.trim()}
                                </span>
                            )}
                        </h2>

                        <div
                            className="sec-details"
                            dangerouslySetInnerHTML={{ __html: data.shortDescription }}
                        />
                    </div>

                    {/* Right column: image */}
                    <div className="lg:col-span-5">
                        <div className="w-full max-w-lg mx-auto lg:ml-auto">
                            <div className="overflow-hidden ">
                                <Image
                                    src={data.image || "/assets/images/about-stduio.jpg"}
                                    alt={data.title || "Studio image"}
                                    width={900}
                                    height={600}
                                    className="object-cover w-full h-80 md:h-120 4xl:h-150!"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
