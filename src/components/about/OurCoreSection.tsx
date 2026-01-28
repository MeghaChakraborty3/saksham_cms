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

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-y-15 gap-8 items-start">
                    {data?.subsections.map((item) => (
                        <div key={item.id} className="flex justify-center items-start">
                            <div className="relative">
                                {/* outer gold ring */}
                                <div
                                    className=""
                                    style={{
                                        backgroundImage: "url('/assets/images/arrow (2).png')",
                                        backgroundSize: "contain",
                                        backgroundRepeat: "no-repeat",
                                        position: "absolute",
                                        width: "115%",
                                        height: "100%",
                                        top: "-20px",
                                        left: "-7%",
                                        zIndex: 0,
                                    }}
                                ></div>
                                {/* inner white circle */}
                                <div
                                    className="rounded-full bg-white w-65 h-65 4xl:w-80! 4xl:h-80! flex flex-col items-center justify-center text-center"
                                    style={{
                                        boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.25)",
                                    }}
                                >
                                    <div className="text-2xl 4xl:text-4xl! font-semibold tracking-normal text-black">
                                        {item.title}
                                    </div>
                                    <div className="mt-2 px-4">
                                        <div
                                            className="text-sm md:text-base 4xl:text-xl! text-black mt-2 leading-tight"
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


                                <div
                                    className="scale-[-1]"
                                    style={{
                                        backgroundImage: "url('/assets/images/arrow (2).png')",
                                        backgroundSize: "contain",
                                        backgroundRepeat: "no-repeat",
                                        position: "absolute",
                                        width: "115%",
                                        height: "100%",
                                        bottom: "-20px",
                                        left: "-7%",
                                        zIndex: 0,
                                    }}
                                ></div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section >
    )
}
