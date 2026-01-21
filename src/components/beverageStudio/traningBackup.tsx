import React from "react";
import Image from "next/image";

const ITEMS = [
    {
        id: 1,
        title: "Elevate Your Senses",
        excerpt:
            "Developed with Professor of Flavour Science at Oxford University, this module is a comprehensive sensory course focused on flavour and experience.",
        src: "/assets/images/suraj.png",
        alt: "senses",
    },
    {
        id: 2,
        title: "Elevate Your Skills",
        excerpt:
            "Outlet staff are an integral part of your guests' experience. This module focuses on bartenders and baristas to lift service standards.",
        src: "/assets/images/elevate-training-elevate-your-senses-driving-operational-efficiency-and-creating-amazing-drinks_9x16.jpg",
        alt: "skills",
    },
    {
        id: 3,
        title: "Elevate Your Menus",
        excerpt:
            "A menu-focused module that educates customers on key menu principles and behavioural economics to justify elevated pricing.",
        src: "/assets/images/elevate-training-elevate-your-menu-exploring-the-power-of-the-menu_9x16.jpg",
        alt: "menus",
    },
];

export default function TrainingModules() {
    return (
        <section className="py-10 md:py-20 bg-white">
            <div className="container xl:px-30!">
                <div className="pb-8 md:pb-12 ">
                    <h2 className="sec-title text-center">TRAINING MODULES</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-start">
                    {ITEMS.map((item) => (
                        <article key={item.id} className="flex flex-col">
                            <div className="w-full overflow-hidden">
                                <div className="w-full overflow-hidden">
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        width={700}
                                        height={900}
                                        className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                                        unoptimized
                                    />
                                </div>
                            </div>

                            <div className="mt-3 md:mt-6">
                                <h3 className="text-secondary text-xl md:text-2xl 4xl:text-3xl! font-semibold mb-0 md:mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-primary text-base md:text-lg 4xl:text-22! leading-relaxed">
                                    {item.excerpt}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
