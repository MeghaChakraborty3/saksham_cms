"use client";
import React, { useRef, useState } from "react";

interface BrandVideoProps {
    brand: {
        name?: string;
        video?: string;
        image?: string;
        video_thumbnail?: string;
    };
}

export default function BrandVideo({ brand }: BrandVideoProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hovered, setHovered] = useState(false);
    const controlVisible = !isPlaying || (isPlaying && hovered);

    const togglePlay = async () => {
        const v = videoRef.current;
        if (!v) return;
        try {
            if (v.paused) {
                await v.play();
                setIsPlaying(true);
            } else {
                v.pause();
                setIsPlaying(false);
            }
        } catch (err) {
            console.warn("Playback prevented:", err);
        }
    };
    return (
        <div
            className="relative rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <video
                ref={videoRef}
                src={brand?.video}
                poster={brand?.video_thumbnail}
                className="w-full h-[320px] md:h-[420px] lg:h-[520px] object-cover"
                playsInline
                preload="metadata"
            />

            {/* Play / Pause Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                    }}
                    className={`transition-opacity duration-150 ${controlVisible ? "opacity-100" : "opacity-0"
                        }`}
                >
                    {isPlaying ? (
                        <svg width="40" height="40" fill="#fff">
                            <rect x="10" y="8" width="8" height="24" />
                            <rect x="24" y="8" width="8" height="24" />
                        </svg>
                    ) : (
                        <svg width="48" height="48" fill="#fff">
                            <path d="M10 8v32l26-16-26-16z" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}