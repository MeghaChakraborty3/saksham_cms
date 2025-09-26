'use client';

import React, { useRef, useState } from 'react';

// Define types
interface Testimonial {
  name: string;
  role: string;
  video: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Rohit Mehra",
    role: "Head, FreshMart",
    video: "/assets/images/client(video1).mp4",
  },
  {
    name: "Ananya Verma",
    role: "Owner, Verma’s Café",
    video: "/assets/images/client(video2).mp4",
  },
  {
    name: "Karan Malhotra",
    role: "Manager, UrbanEats",
    video: "/assets/images/client(video3).mp4",
  },
  {
    name: "Megha Kapoor",
    role: "Chef, Kapoor Foods",
    video: "/assets/images/client(video4).mp4",
  },
];

const ClientTestimonials = () => {
  // Refs for video elements
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const [playing, setPlaying] = useState<boolean[]>([true, true, true, true]);

  const handleVideoToggle = (idx: number) => {
    const ref = videoRefs.current[idx];
    if (!ref) return;

    if (playing[idx]) {
      ref.pause();
    } else {
      ref.play().catch((err) => {
        console.warn("Video playback failed:", err);
      });
    }

    setPlaying((prev) =>
      prev.map((value, i) => (i === idx ? !value : value))
    );
  };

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
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white shadow flex flex-col items-center"
            >
              <div className="relative w-full h-75 sm:h-80 md:h-100 4xl:!h-120">
                <video
                   ref={(el) => {
                    videoRefs.current[idx] = el!;
                  }}
                  src={t.video}
                  autoPlay
                  loop
                  muted
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => handleVideoToggle(idx)}
                  className="absolute top-2 right-2  hidden  px-3 py-1 rounded-full font-semibold shadow bg-white hover:bg-secondary hover:text-white transition"
                >
                  {playing[idx] ? "Pause" : "Play"}
                </button>
              </div>
              <div className="p-4">
              <h3 className="font-bold text-lg md:text-2xl text-black">{t.name}</h3>
              <p className="text-darkgray text-base md:text-lg">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;