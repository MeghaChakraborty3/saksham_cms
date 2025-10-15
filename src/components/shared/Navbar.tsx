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

interface NavbarProps {
    leftMenu: MenuLink[];
    rightMenu: MenuLink[];
    logoUrl: string;
}

// const menuLinksLeft: MenuLink[] = [
//     { name: 'About Us', href: '#' },
//     { name: 'Brands', href: '#' },
//     { name: 'Beverage Studio', href: '#' },
//     { name: 'Distributors', href: '#' },
// ];

// const menuLinksRight: MenuLink[] = [
//     { name: 'B2B Shop', href: '#' },
//     { name: 'Career', href: '#' },
//     { name: 'News & Events', href: '#' },
//     { name: 'Contact Us', href: '#' },
// ];

export default function Navbar({ leftMenu, rightMenu, logoUrl }: NavbarProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    // console.log(leftMenu, "&&&&&&&&&&&&&&&&&&")

    // useEffect(() => {
    //     try {
    //         const response = fetchLogoImage();
    //         console.log(response, "LLLLLLLLLLLLLLLLLLL")
    //     } catch (error) {
    //        console.error("Error fetching logo data:", error); 
    //     }
        
    // }, []);

    return (
        <nav className="w-full shadow-sm bg-white sticky top-0 z-50 py-4">
            <div className="mx-auto flex justify-between items-center relative container">
                {/* Left Menu (Desktop) */}
                <ul className="hidden lg:flex flex-row justify-between  text-secondary absolute left-4 w-[40%]">
                    {leftMenu.map((link) => (
                        <li
                            key={link.id}
                            className="hover:text-primary cursor-pointer  text-base  xl:text-lg 4xl:!text-2xl font-medium"
                        >
                            <Link href={link.href}>{link.title}</Link>
                        </li>
                    ))}
                </ul>

                {/* Logo */}
                <div className="flex-shrink-0 lg:mx-auto">
                    <Link href="/" className="block">
                        <Image
                            src= {logoUrl || "/assets/images/brand-logo.png"}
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
                    {rightMenu.map((link) => (
                        <li
                            key={link.id}
                            className="hover:text-primary cursor-pointer sm  xl:text-lg 4xl:!text-2xl font-medium"
                        >
                            <Link href={link.href}>{link.title}</Link>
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
                <ul className="flex flex-col space-y-6 px-6 pt-10 text-secondary font-medium  text-xl md:text-2xl">
                    {[...leftMenu, ...rightMenu].map((link, index) => (
                        <li key={index} className="hover:text-primary cursor-pointer">
                            <Link href={link.href}>{link.title}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
