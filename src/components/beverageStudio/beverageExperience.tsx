import { BeverageSection } from '@/app/beverage-studio/page';
import React from 'react';

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function AboutStudio({ data }: { data: BeverageSection | undefined }) {
    if (!data) return null;

    return (
        <section className="relative">
            <div className="absolute inset-0">
                <div
                    className="h-full w-full bg-center bg-cover"
                    style={{
                        backgroundImage: `url(${data.bannerImage || '/assets/images/bevrage-book.png'})`,
                    }}
                    aria-hidden="true"
                />
            </div>

            {/* Dark overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.6) 100%)",
                }}
                aria-hidden="true"
            />

            {/* Content */}
            <div className="relative z-10 py-20 md:py-36 4xl:!py-44">
                <div className="container">
                    <div className="text-center">
                        <h2 className="sec-title !text-white">
                            {data.title || 'Join The Beverage Experience'}
                        </h2>

                        <p
                            className="sec-details !text-white mt-4"
                            dangerouslySetInnerHTML={{
                                __html: data.shortDescription ||
                                    'Be part of our exclusive tasting and training sessions.',
                            }}
                        />

                        <div className="mt-8 flex justify-center">
                            {data.cta ? (
                                <a href={data.cta} className="site_btn">
                                    Book Now
                                </a>
                            ) : (
                                <a href="/book" className="site_btn">
                                    Book Now
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
