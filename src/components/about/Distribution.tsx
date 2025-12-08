import { AboutSection } from '@/app/about-us/page'
import Image from 'next/image';
import React from 'react'

export default function Distribution({ data }: { data: AboutSection | undefined }) {
    if (!data) return null;

    return (
        <section className="bg-soft-gold md:py-24 py-12">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left: Text */}
                    <div className="lg:col-span-7">
                        <div className="pb-8 md:pb-12">
                            <h2 className="sec-title">
                                {data.title?.split("—")[0]?.trim()}
                                {data.title?.includes("—") && (
                                    <span className="block">— {data.title.split("—")[1]?.trim()}</span>
                                )}
                            </h2>
                            {/* <h2 className="sec-title">
                  Distribution Center
                  <span className="block">— Kundli</span>
                </h2> */}

                            <div className="sec-details" dangerouslySetInnerHTML={{ __html: data.shortDescription }} />
                            {/* Our state-of-the-art facility ensures smooth operations,
                  timely deliveries, and efficient inventory management. Every
                  process is optimized to meet your business needs.
                </p> */}
                        </div>

                        <button
                            type="button"
                            className="site_btn hover:border-btn border-2 cursor-pointer"
                        >
                            {data.cta}
                        </button>
                    </div>

                    {/* Right: Framed Image */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-sm md:max-w-md">
                            <div className="border-b-2 border-r-2 border-btn pr-6 pb-6">
                                <div className="overflow-hidden">
                                    <Image
                                        src={data.image || "/assets/images/distribution_center.png"}
                                        alt="Distribution Center"
                                        width={294}
                                        height={422}
                                        className="w-full h-auto object-cover transform hover:scale-105 transition duration-300 ease-in-out"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
