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

    if (!brand?.video?.trim()) return null;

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

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            togglePlay();
        }
    };

    return (
        <section className="md:py-10 py-5 bg-soft-gold">
            <div className="container">
                <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={isPlaying}
                    onClick={() => togglePlay()}
                    onKeyDown={onKeyDown}
                    className="relative rounded-xl overflow-hidden"
                    style={{ cursor: "pointer" }}
                >
                    {/* Video Element */}
                    <video
                        ref={videoRef}
                        src={brand?.video}
                        poster={brand?.video_thumbnail || brand?.image}
                        className="w-full h-auto object-cover"
                        playsInline
                        preload="metadata"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                    />

                    {/* Dark overlay for contrast */}
                    <div className="absolute inset-0 bg-black/20 pointer-events-none" />

                    {/* Centered Play/Pause button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div
                            onClick={(e) => {
                                e.stopPropagation();
                                togglePlay();
                            }}
                            className={`pointer-events-auto select-none flex items-center justify-center transition-opacity duration-150 ${controlVisible ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            {/* Outer circle */}
                            <div
                                style={{
                                    width: 88,
                                    height: 88,
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "rgba(255, 255, 255, 0.12)",
                                    border: "8px solid rgba(255, 255, 255, 0.9)",
                                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                                    backdropFilter: "blur(4px)",
                                }}
                            >
                                {/* Inner circle */}
                                <div
                                    style={{
                                        width: 72,
                                        height: 72,
                                        borderRadius: "50%",
                                        background:
                                            "linear-gradient(180deg, rgba(246,246,246,0.3) 0%, rgba(144,144,144,0.3) 100%)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        boxShadow: "inset 0 0 8px rgba(255,255,255,0.4)",
                                        backdropFilter: "blur(4px)",
                                    }}
                                >
                                    {/* Icons */}
                                    {isPlaying ? (
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <rect
                                                x="6"
                                                y="5"
                                                width="3.8"
                                                height="14"
                                                rx="0.6"
                                                fill="#ffffff"
                                            />
                                            <rect
                                                x="14.2"
                                                y="5"
                                                width="3.8"
                                                height="14"
                                                rx="0.6"
                                                fill="#ffffff"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            width="28"
                                            height="28"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M5 3v18l15-9L5 3z" fill="#ffffff" />
                                        </svg>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
