import { AboutSection } from '@/app/about-us/page'
import React from 'react'

export default function OurCoreSection({ data }: { data: AboutSection | undefined }) {
    if (!data) return null;
    return (
        <section className="py-12 md:py-20">
            <div className="container">
                <div className="text-center pb-8 md:pb-12">
                    <h2 className="sec-title">{data.title}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 items-start">
                    {data?.subsections.map((item) => (
                        <div key={item.id} className="flex justify-center items-start">
                            <div className="relative">
                                {/* outer gold ring */}
                                <div
                                    className="rounded-full border-4 md:border-6 lg:border-8 border-btn p-4 md:p-6 lg:p-8"
                                    style={{
                                        boxShadow:
                                            "0 6px 0 rgba(186, 138, 40, 0.06), inset 0 -8px 24px rgba(0,0,0,0.03)",
                                    }}
                                >
                                    {/* inner white circle */}
                                    <div
                                        className="rounded-full bg-white w-44 h-44 md:w-48 md:h-48 4xl:w-52 4xl:h-52 flex flex-col items-center justify-center text-center"
                                        style={{
                                            boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.25)",
                                        }}
                                    >
                                        <div className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[5px] text-black">
                                            {item.title}
                                        </div>
                                        <div className="mt-2 px-4">
                                            <div
                                                className="text-xs md:text-sm text-black mt-2 leading-tight"
                                                dangerouslySetInnerHTML={{ __html: item.description }}
                                            />
                                        </div>
                                        {/* <div className="mt-2 px-4">
                        <div className="text-sm md:text-base font-semibold text-black">
                          {item.title}
                        </div>

                        <p className="text-xs md:text-sm text-black mt-2 leading-tight">
                          {item.description}
                        </p>
                      </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
