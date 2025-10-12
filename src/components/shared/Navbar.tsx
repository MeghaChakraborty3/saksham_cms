'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
// import { fetchLogoImage } from '@/services/home.service';


interface MenuLink {
    id: number;
    title: string;
    href: string;
}

const menuLinksLeft: MenuLink[] = [
    { name: "About Us", href: "about-us" },
    { name: "Brands", href: "brand-list" },
    { name: "Beverage Studio", href: "beverage-studio" },
    { name: "Distributors", href: "distributors" },
];

const menuLinksRight: MenuLink[] = [
    { name: "B2B Shop", href: "#" },
    { name: "Career", href: "career" },
    { name: "News & Events", href: "news-events" },
    { name: "Contact Us", href: "contact-us" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <nav className="w-full shadow-sm bg-white sticky top-0 z-50 py-4">
            <div className="mx-auto flex justify-between items-center relative container">
                {/* Left Menu (Desktop) */}
                <ul className="hidden lg:flex flex-row justify-between  text-secondary absolute left-4 w-[40%]">
                    {menuLinksLeft.map((link) => (
                        <li
                            key={link.name}
                            className="hover:text-primary cursor-pointer  text-base  xl:text-lg 4xl:!text-22 font-medium"
                        >
                            <Link href={link.href}>{link.name}</Link>
                        </li>
                    ))}
                </ul>

                {/* Logo */}
                <div className="flex-shrink-0 lg:mx-auto">
                    <Link href="/" className="block">
                        <Image
                            src="/assets/images/brand-logo.png"
                            alt="Sakshm Logo"
                            width={160}
                            height={60}
                            priority
                            className="w-auto h-10 xl:h-15 4xl:h-20"
                        />
                    </Link>
                </div>

                {/* Right Menu (Desktop) */}
                <ul className="hidden lg:flex flex-row justify-between  text-secondary absolute right-4 w-[40%]">
                    {menuLinksRight.map((link) => (
                        <li
                            key={link.name}
                            className="hover:text-primary cursor-pointer sm  xl:text-lg 4xl:!text-22 font-medium"
                        >
                            <Link href={link.href}>{link.name}</Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Hamburger */}
                <div className="lg:hidden absolute right-6">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-secondary z-index-90 cursor-pointer"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu (Full Screen Overlay) */}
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
