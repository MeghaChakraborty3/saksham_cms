"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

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
    <nav className="w-full shadow-sm bg-white z-50 py-4">
      <div className="mx-auto container px-4">
        <div className="flex items-center justify-between relative">
          {/* Logo: LEFT-aligned */}
          <div className="shrink-0">
            <Link href="/" aria-label="Home" onClick={() => setIsOpen(false)}>
              <Image
                src="/assets/images/brand-logo.png"
                alt="Saksham Logo"
                width={160}
                height={60}
                priority
                className="w-auto h-10 sm:h-15 4xl:h-20!"
              />
            </Link>
          </div>

          {/* Desktop menu: RIGHT-aligned */}
          <ul className="hidden lg:flex items-center gap-6 text-secondary ml-auto">
            {combinedLinks.map((link) => (
              <li
                key={link.name}
                className="hover:text-primary cursor-pointer text-base xl:text-lg 4xl:text-22! font-medium"
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger (right) */}
          <div className="lg:hidden absolute right-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary z-50 cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU — PREVIOUS DESIGN (unchanged) */}
    {/* Overlay */}
{isOpen && (
  <div
    className="fixed inset-0 bg-black/40 z-40"
    onClick={() => setIsOpen(false)}
  />
)}

{/* Right Drawer */}
<div
  className={`lg:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
    isOpen ? "translate-x-0" : "translate-x-full"
  }`}
>
  <div className="flex items-center justify-between p-6 border-b">
    <span className="text-lg font-semibold">Menu</span>
    <button onClick={() => setIsOpen(false)}>
      <X size={24} />
    </button>
  </div>

  <ul className="flex flex-col space-y-6 px-6 pt-8 text-secondary font-medium text-base">
    {combinedLinks.map((link) => (
      <li key={link.name}>
        <Link
          href={link.href}
          onClick={() => setIsOpen(false)}
          className="block hover:text-primary transition-colors"
        >
          {link.name}
        </Link>
      </li>
    ))}
  </ul>
</div>

    </nav>
  );
}
