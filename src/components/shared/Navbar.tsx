'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
// import { fetchLogoImage } from '@/services/home.service';


interface MenuLink {
    id?: number;
    title?: string;
    name: string;
    href: string;
}

const menuLinksLeft: MenuLink[] = [
    { name: "About Us", href: "/about-us" },
    { name: "Brands", href: "/brand-list" },
    { name: "Beverage Studio", href: "/beverage-studio" },
    { name: "Distributors", href: "/distributors" },
];

const menuLinksRight: MenuLink[] = [
    { name: "B2B Shop", href: "#" },
    { name: "Career", href: "/career" },
    { name: "News & Events", href: "/news-events" },
    { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar(props: any) {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    // Keep original grouping, but render on right for desktop.
    const combinedLinks = [...menuLinksLeft, ...menuLinksRight];

    return (
        <nav className="w-full shadow-sm bg-white sticky top-0 z-50 py-4">
            <div className="mx-auto container px-4">
                <div className="flex items-center justify-between relative">
                    {/* Logo: LEFT-aligned */}
                    <div className="flex-shrink-0">
                        <Link href="/" aria-label="Home">
                            <Image
                                src="/assets/images/brand-logo.png"
                                alt="Saksham Logo"
                                width={160}
                                height={60}
                                priority
                                className="w-auto h-10 sm:h-15 4xl:!h-20"
                            />
                        </Link>
                    </div>

                    {/* Desktop menu: RIGHT-aligned */}
                    <ul className="hidden lg:flex items-center gap-6 text-secondary ml-auto">
                        {combinedLinks.map((link) => (
                            <li
                                key={link.name}
                                className="hover:text-primary cursor-pointer text-base xl:text-lg 4xl:!text-22 font-medium"
                            >
                                <Link href={link.href}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Hamburger (right) */}
                    <div className="lg:hidden absolute right-0">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-secondary z-index-90 cursor-pointer"
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MOBILE MENU — PREVIOUS DESIGN (unchanged) */}
            <div
                className={`lg:hidden fixed left-0 h-full w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <ul className="flex flex-col space-y-6 px-6 pt-10 text-secondary font-medium  text-base md:text-22">
                    {[...menuLinksLeft, ...menuLinksRight].map((link) => (
                        <li key={link.name} className="hover:text-primary cursor-pointer">
                            <Link href={link.href}>{link.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
