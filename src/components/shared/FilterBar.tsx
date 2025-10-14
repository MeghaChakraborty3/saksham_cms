import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { id: 1, title: "Home", href: "#" },
  {
    id: 2,
    title: "Syrups",
    href: "#",
    items: ["All", "Sugar Free", "Flavoured"],
  },
  { id: 3, title: "Sauces", href: "#" },
  { id: 4, title: "Purees", href: "#" },
  { id: 5, title: "Remix", href: "#" },
  { id: 6, title: "Cocktail & Drink Mixers", href: "#" },
  { id: 7, title: "Cocktail", href: "#" },
  { id: 8, title: "Flavors", href: "#" },
  { id: 9, title: "More", href: "#", items: ["Offers", "New Arrivals"] },
];

export default function FilterBar() {
  const [openId, setOpenId] = useState<number | null>(null); // desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // mobile menu open
  const [mobileOpenId, setMobileOpenId] = useState<number | null>(null); // mobile submenu
  const containerRef = useRef<HTMLElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  const CLOSE_DELAY = 150;

  // Close on outside click / ESC
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (mobileOpen) {
        if (
          mobileMenuRef.current &&
          !mobileMenuRef.current.contains(e.target as Node)
        ) {
          setMobileOpen(false);
          setMobileOpenId(null);
        }
      } else if (containerRef.current) {
        if (!containerRef.current.contains(e.target as Node)) {
          setOpenId(null);
        }
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenId(null);
        setMobileOpen(false);
        setMobileOpenId(null);
      }
    }
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Lock body scroll
  useEffect(() => {
    if (typeof window === "undefined") return;
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  // Hover control (prevent flicker)
  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  return (
    <>
      <header className="w-full  bg-white shadow-sm">
        <div
        
          className="container flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <div className="flex-shrink-0 w-25 md:w-36">
            <Image
              src="/assets/images/teisseire-logo.png"
              alt="logo"
              width={200}
              height={40}
              className="object-contain"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:block flex-1 overflow-visible">
            <ul className="flex items-center gap-6 py-1">
              {categories.map((cat) => {
                const allowedDropdown =
                  cat.title === "Syrups" || cat.title === "More";
                const hasItems =
                  allowedDropdown && !!cat.items && cat.items.length > 0;
                const isOpen = openId === cat.id;
                const dropdownAlignment =
                  cat.title === "More" ? "right-0" : "left-0";

                return (
                  <li
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => {
                      clearHoverTimeout();
                      setOpenId(hasItems ? cat.id : null);
                    }}
                    onMouseLeave={() => {
                      hoverTimeoutRef.current = window.setTimeout(() => {
                        setOpenId((prev) => (prev === cat.id ? null : prev));
                      }, CLOSE_DELAY);
                    }}
                  >
                    <Link
                      href={cat.href}
                      className="inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium"
                      onClick={(e) => {
                        if (hasItems) {
                          e.preventDefault();
                          setOpenId((prev) => (prev === cat.id ? null : cat.id));
                        }
                      }}
                    >
                      {cat.title}
                      {hasItems && (
                        <svg
                          className={`ml-2 h-3 w-3 transform transition-transform duration-150 ${
                            isOpen ? "-rotate-180" : ""
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </Link>

                    {hasItems && (
                      <div
                        onMouseEnter={() => {
                          clearHoverTimeout();
                          setOpenId(cat.id);
                        }}
                        onMouseLeave={() => {
                          hoverTimeoutRef.current = window.setTimeout(() => {
                            setOpenId((prev) => (prev === cat.id ? null : prev));
                          }, CLOSE_DELAY);
                        }}
                        className={`absolute top-full mt-2 min-w-[180px] bg-white border rounded-lg shadow-lg z-50 transform transition-all duration-150 origin-top ${
                          openId === cat.id
                            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                            : "opacity-0 -translate-y-1 scale-95 pointer-events-none"
                        } ${dropdownAlignment}`}
                      >
                        <ul className="p-2 max-h-56 overflow-auto">
                          {cat.items!.map((it, i) => (
                            <li key={i}>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-black text-base !4xl:text-lg hover:bg-gray-100 rounded"
                              >
                                {it}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Filter Icon */}
          <div
            className="xl:hidden flex items-center gap-2 cursor-pointer"
            onClick={() => setMobileOpen(true)}
          >
            <button
              aria-label="Filter"
              className="p-2 rounded hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <circle cx="4" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="8" r="2" fill="currentColor" />
                <circle cx="20" cy="16" r="2" fill="currentColor" />
              </svg>
            </button>
            <p className="text-black text-base font-medium">Filter</p>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Background overlay */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => {
            setMobileOpen(false);
            setMobileOpenId(null);
          }}
        />

        {/* Panel */}
        <div
          ref={mobileMenuRef}
          className={`fixed left-0 right-0 bottom-0 bg-white rounded-t-xl shadow-xl max-h-[80vh] overflow-auto transform transition-transform duration-300 ${
            mobileOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="px-4 pt-4 pb-6">
            <div className="flex items-center justify-between">
              <div className="w-28">
                <Image
                  src="/assets/images/teisseire-logo.png"
                  alt="logo"
                  width={160}
                  height={34}
                  className="object-contain"
                />
              </div>
              <button
                aria-label="Close menu"
                onClick={() => {
                  setMobileOpen(false);
                  setMobileOpenId(null);
                }}
                className="p-2 rounded hover:bg-gray-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </svg>
              </button>
            </div>

            {/* Category List */}
            <nav className="mt-4">
              <ul className="flex flex-col divide-y">
                {categories.map((cat) => {
                  const allowedDropdown =
                    cat.title === "Syrups" || cat.title === "More";
                  const hasItems =
                    allowedDropdown && !!cat.items && cat.items.length > 0;
                  const isOpen = mobileOpenId === cat.id;

                  return (
                    <li key={cat.id} className="py-3">
                      <div className="flex items-center justify-between">
                        <Link
                          href={cat.href}
                          className="text-base font-medium text-black"
                          onClick={(e) => {
                            if (hasItems) {
                              e.preventDefault();
                              setMobileOpenId((prev) =>
                                prev === cat.id ? null : cat.id
                              );
                            } else {
                              setMobileOpen(false);
                              setMobileOpenId(null);
                            }
                          }}
                        >
                          {cat.title}
                        </Link>

                        {hasItems && (
                          <button
                            aria-label={`Toggle ${cat.title}`}
                            onClick={() =>
                              setMobileOpenId((prev) =>
                                prev === cat.id ? null : cat.id
                              )
                            }
                            className="p-2 rounded hover:bg-gray-100"
                          >
                            <svg
                              className={`h-4 w-4 transform transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </button>
                        )}
                      </div>

                      {hasItems && (
                        <div
                          className={`mt-2 pl-3 transition-all duration-200 ${
                            isOpen ? "max-h-60" : "max-h-0 overflow-hidden"
                          }`}
                        >
                          <ul className="flex flex-col gap-2">
                            {cat.items!.map((it, i) => (
                              <li key={i}>
                                <Link
                                  href="#"
                                  className="block px-3 py-2 text-sm rounded hover:bg-gray-50"
                                  onClick={() => {
                                    setMobileOpen(false);
                                    setMobileOpenId(null);
                                  }}
                                >
                                  {it}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
