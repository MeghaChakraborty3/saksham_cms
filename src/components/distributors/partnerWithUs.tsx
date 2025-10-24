import React from "react";
// import { DistributorSection } from "@/app/distributors/page";
import { DistributorSection } from
    "@/types/distributor.type";

export default function PartnerWithUs({ data }: { data: DistributorSection | undefined }) {
    if (!data) return null;
    const car = data.subsections || [];

    return (
        <section
            className="relative py-10 md:py-20 bg-cover bg-top"
            style={{
                backgroundImage: `url(${data?.image || "/assets/images/distributor.jpg"})`,
            }}
        >
            <div className="absolute inset-0 bg-black/60" />

            <div className="container relative z-10 text-center text-white">
                {/* Dynamic Title */}
                <div className="mb-8 md:mb-12">
                    <h2 className="sec-title !text-white">
                        {data?.title}
                    </h2>
                </div>

                {/* Cards Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {car?.map((card, index) => (
                        <div
                            key={index}
                            className="bg-black/50 border-2 border-btn rounded-lg p-6 text-left hover:bg-black/70 transition"
                        >
                            <h3 className="text-lg md:text-xl font-medium tracking-wide mb-3 text-white">
                                {card?.title}
                            </h3>
                            <p
                                className="text-gray-200 text-sm md:text-base 4xl:text-xl leading-relaxed font-light"
                                dangerouslySetInnerHTML={{ __html: card?.description }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
