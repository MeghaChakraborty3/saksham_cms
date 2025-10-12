import { BeverageSection } from '@/app/beverage-studio/page';
import Image from 'next/image';
import React from 'react';

export default function Gallery({ data }: { data: BeverageSection | undefined }) {
    if (!data) return null;

    const galleryItems = data.subsections || [];
    if (galleryItems.length === 0) {
        console.log("⚠️ No gallery items found in section:", data.slug);
        return null;
    }

    return (
        <section className="py-10 md:py-20 bg-soft-gold">
            <div className="container mx-auto px-4">
                <div className="pb-8 md:pb-12 text-center">
                    <h2 className="sec-title">{data.title || 'Gallery'}</h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                    {galleryItems.map((item: any, idx: number) => (
                        <article
                            key={idx}
                            className="group border-2 border-btn rounded-sm bg-white"
                        >
                            <div
                                className="overflow-hidden"
                                style={{ background: '#f8f3ec' }}
                            >
                                <div className="relative h-56 sm:h-64 md:h-80 4xl:!h-100">
                                    <Image
                                        src={item.image || item.src || '/assets/images/default-gallery.jpg'}
                                        alt={item.alt || item.title || 'Gallery image'}
                                        width={400}
                                        height={400}
                                        className="object-cover w-full h-full border-b-2 border-btn"
                                        loading="lazy"
                                    />
                                </div>

                                <div className="bg-white px-3 py-3 border-t border-btn text-center">
                                    <span className="text-base md:text-lg 4xl:!text-2xl font-semibold text-black tracking-wide">
                                        {item.title}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
