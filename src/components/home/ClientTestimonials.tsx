"use client";

import { ClientTestimonial } from "@/types/home.type";
import React, { FC, useEffect, useRef, useState } from "react";

const ClientTestimonials: FC<{ data: ClientTestimonial[] }> = ({ data }) => {
  // Refs for video elements
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const [isVisible, setIsVisible] = useState<boolean[]>([]);

  useEffect(() => {
    setIsVisible(Array(data.length).fill(false));
  }, [data.length]);

  const handleVideoToggle = (idx: number) => {
    const ref = videoRefs.current[idx];
    if (!ref) return;

    if (isVisible[idx]) {
      ref.pause();
    } else {
      ref.play().catch((err) => {
        console.warn("Video playback failed:", err);
      });
    }

    setIsVisible((prev) =>
      prev.map((value, i) => (i === idx ? !value : value))
    );
  };

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (video && isVisible[idx]) {
        video.play().catch((err) => {
          console.warn("Auto-play failed (muted is required):", err);
        });
      }
    });
  }, [isVisible]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-idx"));
          if (entry.isIntersecting) {
            setIsVisible((prev) => {
              const newState = [...prev];
              newState[idx] = true;
              return newState;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    videoRefs.current.forEach((video, idx) => {
      if (video) {
        video.parentElement?.setAttribute("data-idx", idx.toString());
        observer.observe(video.parentElement!);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      videoRefs.current.forEach((vid) => {
        if (vid) vid.pause();
      });
    };
  }, []);

  if (data.length === 0) return null;

  return (
    <section className="bg-soft-gold py-10 md:py-20">
      <div className="container mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="sec-title">Client Testimonials</h2>
          <p className="sec-details">
            Hear from our trusted partners and clients about their experience
            with our products and services.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-4 xl:gap-8">
          {data.map((t, idx) => (
            <div
              key={idx}
              className="bg-white shadow flex flex-col items-center"
            >
              <div className="relative w-full h-75 sm:h-80 md:h-100 4xl:!h-120">
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el!;
                  }}
                  src={t.video_url || "/assets/images/client(video4).mp4"}
                  autoPlay={isVisible[idx]}
                  loop
                  muted
                  className="w-full h-full object-cover"
                  preload="metadata"
                />
                <button
                  onClick={() => handleVideoToggle(idx)}
                  className="absolute top-2 right-2  hidden  px-3 py-1 rounded-full font-semibold shadow bg-white hover:bg-secondary hover:text-white transition"
                >
                  {isVisible[idx] ? "Pause" : "Play"}
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg md:text-2xl text-black">
                  {t.client_name}
                </h3>
                <p className="text-darkgray text-base md:text-lg">
                  {t.client_designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;
