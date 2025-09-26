"use client";
"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
// === Static Data (Exactly Like Yours) ===
var brands = [
    {
        image: "/assets/images/brand(1).png",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand1"
    },
    {
        image: "/assets/images/brand(2).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand2"
    },
    {
        image: "/assets/images/brand(3).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand3"
    },
    {
        image: "/assets/images/brand(4).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand4"
    },
    {
        image: "/assets/images/brand(5).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand5"
    },
    {
        image: "/assets/images/brand(6).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand6"
    },
    {
        image: "/assets/images/brand(7).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand7"
    },
    {
        image: "/assets/images/brand(8).png",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand8"
    },
    {
        image: "/assets/images/brand(9).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand9"
    },
    {
        image: "/assets/images/brand(10).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand10"
    },
    {
        image: "/assets/images/brand(11).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand11"
    },
    {
        image: "/assets/images/brand(12).png",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand12"
    },
    {
        image: "/assets/images/brand(13).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand13"
    },
    {
        image: "/assets/images/brand(14).png",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand14"
    },
    {
        image: "/assets/images/brand(15).jpg",
        logo: "/assets/images/loreto_logo.png",
        link: "https://example.com/brand15"
    },
];
var filters = {
    Category: ["Fashion", "Electronics", "Beauty", "Sports"],
    Brand: ["Loreto", "Zara", "Nike", "Apple"],
    Location: ["Delhi", "Mumbai", "Bangalore", "Kolkata"]
};
function BrandList() {
    var _a = react_1.useState(null), openDropdown = _a[0], setOpenDropdown = _a[1];
    var _b = react_1.useState(false), isSmallScreen = _b[0], setIsSmallScreen = _b[1];
    var _c = react_1.useState([]), visibleCards = _c[0], setVisibleCards = _c[1];
    // Handle screen resize
    react_1.useEffect(function () {
        var handleResize = function () { return setIsSmallScreen(window.innerWidth < 768); };
        handleResize();
        window.addEventListener("resize", handleResize);
        return function () { return window.removeEventListener("resize", handleResize); };
    }, []);
    // IntersectionObserver for staggered animation on scroll
    react_1.useEffect(function () {
        var observers = [];
        var cards = document.querySelectorAll(".brand-card");
        cards.forEach(function (card, index) {
            var observer = new IntersectionObserver(function (_a) {
                var entry = _a[0];
                if (entry.isIntersecting) {
                    setTimeout(function () {
                        setVisibleCards(function (prev) { return __spreadArrays(new Set(__spreadArrays(prev, [index]))); });
                    }, index * 200); // Stagger effect
                }
                else {
                    setVisibleCards(function (prev) { return prev.filter(function (i) { return i !== index; }); });
                }
            }, { threshold: 0.3 });
            observer.observe(card);
            observers.push(observer);
        });
        return function () { return observers.forEach(function (obs) { return obs.disconnect(); }); };
    }, []);
    var toggleDropdown = function (filter) {
        setOpenDropdown(openDropdown === filter ? null : filter);
    };
    return (React.createElement("div", { className: "w-full min-h-screen bg-soft-gold" },
        React.createElement("section", { className: "relative w-full h-40 md:h-80 bg-center flex items-center justify-center", style: {
                backgroundImage: "url('/assets/images/brand_banner.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            } },
            React.createElement("div", { className: "absolute inset-0 bg-black/50" }),
            React.createElement("div", { className: "relative z-10 text-center" },
                React.createElement("h1", { className: "page-m-title text-white" }, "Brands"))),
        React.createElement("section", { id: "brands-section", className: "md:py-20 py-10" },
            React.createElement("div", { className: "container mx-auto px-4" },
                React.createElement("div", { className: "pb-0 sm:pb-4" },
                    React.createElement("div", { className: "flex items-center justify-center" },
                        React.createElement("hr", { className: "flex-1 border-t border-gray mx-4 hidden sm:block" }),
                        React.createElement("h2", { className: "sec-title text-center mb-12" }, "Featured Brands"),
                        React.createElement("hr", { className: "flex-1 border-t border-gray mx-4 hidden sm:block" }))),
                React.createElement("div", { className: "flex flex-wrap justify-center gap-4 mb-12 relative" }, Object.keys(filters).map(function (filter) {
                    var key = filter;
                    return (React.createElement("div", { key: filter, className: "relative" },
                        React.createElement("button", { type: "button", onClick: function () { return toggleDropdown(key); }, className: "relative text-base md:text-lg inline-flex items-center bg-white border rounded-md border-btn px-4 py-2 shadow-sm text-btn hover:bg-gray-light cursor-pointer focus:outline-none" },
                            React.createElement("span", { className: "mr-2" }, filter),
                            React.createElement(lucide_react_1.ChevronDown, { size: 18 })),
                        openDropdown === key && (React.createElement("ul", { className: "absolute top-full left-0 w-40 bg-white border border-gray shadow-md mt-1 z-20 rounded-md text-lg md:text-xl" }, filters[key].map(function (option, idx) { return (React.createElement("li", { key: idx, className: "px-4 py-2 text-base md:text-lg hover:bg-gray-light text-black rounded-md cursor-pointer", onClick: function () { return setOpenDropdown(null); } }, option)); })))));
                })),
                React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-6" }, brands.map(function (brand, index) { return (React.createElement(link_1["default"], { key: index, href: brand.link, target: "_blank", rel: "noopener noreferrer", className: "brand-card relative group aspect-square overflow-hidden shadow-md bg-white cursor-pointer rounded-md" },
                    React.createElement(image_1["default"], { src: brand.image, alt: "Brand " + (index + 1), width: 300, height: 300, className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-110", unoptimized // because images are local
                        : true }),
                    React.createElement("div", { className: "absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ease-in-out\n                    " + (isSmallScreen
                            ? visibleCards.includes(index)
                                ? "opacity-100"
                                : "opacity-0"
                            : "opacity-0 group-hover:opacity-100"), style: { background: "rgba(201, 155, 43, 0.8)" } },
                        React.createElement(image_1["default"], { src: brand.logo, alt: "Logo " + (index + 1), width: 200, height: 60, className: "max-w-[70%] max-h-[70%] object-contain drop-shadow-sm transition-all duration-1000 ease-in-out", unoptimized: true })))); }))))));
}
exports["default"] = BrandList;
