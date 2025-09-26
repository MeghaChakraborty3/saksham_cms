'use client';

import { Instagram } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Define types
interface Post {
    src: string;
    title: string;
    link: string;
}

const posts: Post[] = [
    { src: "/assets/images/post(1).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(2).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(3).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(4).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(5).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(6).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(7).jpg", title: "view post", link: "https://instagram.com" },
    { src: "/assets/images/post(8).png", title: "view post", link: "https://instagram.com" },
];

const InstagramPost = () => {
    const [visible, setVisible] = useState<number[]>([]);
    const refs = useRef<Array<HTMLAnchorElement | null>>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = Number(entry.target.getAttribute('data-index'));

                    if (window.innerWidth < 768) {
                        if (entry.isIntersecting) {
                            // Stagger appearance on mobile
                            setTimeout(() => {
                                setVisible((prev) => [...new Set([...prev, index])]);
                            }, index * 200);
                        } else {
                            // Hide when out of view
                            setVisible((prev) => prev.filter((i) => i !== index));
                        }
                    }
                });
            },
            { threshold: 0.3 }
        );

        refs.current.forEach((el) => el && observer.observe(el));
        return () => {
            refs.current.forEach((el) => el && observer.unobserve(el));
        };
    }, []);

    return (
        <section className="pt-10 mt-10 md:mt-20"
            style={{
                background: "linear-gradient(180deg, #C99B2B 0%, #8B5430 75%)",
            }}
        >
            <div className="container">
                <div className="text-center max-w-4xl mx-auto pb-8 md:pb-12">
                    <h2 className="sec-title !text-white">From Our Instagram</h2>
                    <p className="sec-details !text-white">
                        Follow us for the latest updates, behind-the-scenes moments, and a
                        taste of our premium food & beverage journey.
                    </p>
                </div>

                {/* Instagram Posts */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {posts.map((post, index) => (
                        <Link
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={index}
                            ref={(el) => { refs.current[index] = el }}
                            data-index={index}
                            className="relative group overflow-hidden cursor-pointer"
                        >
                            {/* Image */}
                            <Image
                                src={post.src}
                                alt={post.title}
                                width={300}
                                height={400}
                                className="w-full h-40 sm:h-60 2xl:h-100 4xl:!h-120 object-cover transform transition-transform duration-500 group-hover:scale-110 ease-in"
                            />

                            {/* Overlay */}
                            <div
                                className={`absolute inset-0 flex items-center justify-center 
                transition-all duration-700 ease-in
                bg-[rgba(201,155,43,0.71)]
                ${visible.includes(index)
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-10"
                                    }
                md:opacity-0 md:group-hover:opacity-100 md:translate-y-0`}
                            >
                                <div className="flex items-center gap-2">
                                    <Instagram className="text-white w-5 h-5 sm:w-8 sm:h-8 transition-all duration-500" />
                                    <p className="text-white text-base sm:text-2xl font-satisfy tracking-widest">
                                        {post.title}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramPost;