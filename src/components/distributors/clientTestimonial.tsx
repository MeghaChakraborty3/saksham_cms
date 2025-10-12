"use client";

import React, { useRef, useState } from "react";
import { ClientTestimonial } from "@/app/distributors/page"; // import type from your page

export default function ClientTestimonialSection({
    data,
}: {
    data: ClientTestimonial | undefined;
}) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    if (!data) return null;

    const handlePlayPause = () => {
        const video = videoRef.current;
        if (!video) return;

        if (isPlaying) {
            video.pause();
        } else {
            video.play().catch((err) => {
                console.warn("Playback failed:", err);
            });
        }

        setIsPlaying(!isPlaying);
    };

    return (
        <section className="py-10 md:py-20 bg-soft-gold">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left: Text */}
                    <div className="order-2 lg:order-1">
                        <h2 className="sec-title">{data[0]?.title}</h2>

                        <div>
                            <p
                                className="sec-details"
                                dangerouslySetInnerHTML={{
                                    __html:
                                        data[0]?.content,
                                }}
                            />

                            {data.excerpt && (
                                <p className="sec-details">{data[0]?.excerpt}</p>
                            )}

                            <div className="mt-4 md:mt-8">
                                <div className="font-semibold text-xl md:text-2xl">
                                    {data[0]?.client_name}
                                </div>
                                <div className="text-sm md:text-base text-black">
                                    {data[0].client_designation}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Hover-to-show button video */}
                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                        <div
                            className="relative w-full max-w-md overflow-hidden shadow-lg cursor-pointer group"
                            onClick={handlePlayPause}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <video
                                ref={videoRef}
                                className="w-full h-64 xl:h-80 2xl:h-100 object-cover"
                                poster={
                                    data[0]?.image_url || "/assets/images/testimonial-chef.jpg"
                                }
                                preload="metadata"
                            >
                                <source
                                    src={data[0]?.video_url}
                                    type="video/mp4"
                                />
                            </video>

                            {/* Hover button or play overlay */}
                            {(isHovered || !isPlaying) && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity">
                                    <div
                                        className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg transition-transform transform hover:scale-105"
                                        style={{
                                            background:
                                                "linear-gradient(180deg, rgba(246, 246, 246, 0.9) 0%, rgba(144, 144, 144, 0.8) 100%)",
                                            boxShadow:
                                                "0 4px 12px rgba(0,0,0,0.25), inset 0 2px 6px rgba(255,255,255,0.6)",
                                        }}
                                    >
                                        {isPlaying ? (
                                            <svg
                                                className="w-6 h-6 md:w-7 md:h-7 text-gray-800"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                            >
                                                <rect
                                                    x="6"
                                                    y="5"
                                                    width="4"
                                                    height="14"
                                                    fill="currentColor"
                                                />
                                                <rect
                                                    x="14"
                                                    y="5"
                                                    width="4"
                                                    height="14"
                                                    fill="currentColor"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-6 h-6 md:w-7 md:h-7 text-gray-800"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                            >
                                                <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                                            </svg>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
