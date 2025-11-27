"use client";
"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var react_1 = require("react");
var react_2 = require("swiper/react");
var modules_1 = require("swiper/modules");
require("swiper/css");
require("swiper/css/navigation");
function CategoryGrid(_a) {
    var categories = _a.categories, brandColor = _a.brandColor;
    var prevRef = react_1.useRef(null);
    var nextRef = react_1.useRef(null);
    var _b = react_1.useState(false), navReady = _b[0], setNavReady = _b[1];
    react_1.useEffect(function () {
        setNavReady(true);
    }, []);
    return (react_1["default"].createElement("section", { className: "py-5 bg-soft-gold relative" },
        react_1["default"].createElement("div", { className: "container mx-auto px-4 relative" },
            react_1["default"].createElement("div", { className: "pb-8" },
                react_1["default"].createElement("p", { className: "text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]" }, "Explore")),
            react_1["default"].createElement("div", { className: "absolute top-1/2 left-2 right-2 z-10 flex justify-between px-2" },
                react_1["default"].createElement("button", { ref: prevRef, className: "bg-white/90 hover:bg-white text-gray-700 rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer transition", "aria-label": "Previous" },
                    react_1["default"].createElement("span", { className: "text-2xl" }, "\u2039")),
                react_1["default"].createElement("button", { ref: nextRef, className: "bg-white/90 hover:bg-white text-gray-700 rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer transition", "aria-label": "Next" },
                    react_1["default"].createElement("span", { className: "text-2xl" }, "\u203A"))),
            navReady && (react_1["default"].createElement(react_2.Swiper, { modules: [modules_1.Navigation, modules_1.Autoplay], navigation: {
                    nextEl: nextRef.current,
                    prevEl: prevRef.current
                }, autoplay: { delay: 4000, disableOnInteraction: false }, loop: true, speed: 800, spaceBetween: 20, slidesPerView: 4.5, breakpoints: {
                    320: { slidesPerView: 1.5 },
                    640: { slidesPerView: 2.5 },
                    1024: { slidesPerView: 3.3 },
                    1400: { slidesPerView: 4.5 }
                }, className: "w-full rounded-2xl" }, categories.map(function (c) { return (react_1["default"].createElement(react_2.SwiperSlide, { key: c.id },
                react_1["default"].createElement("article", { className: "relative rounded-2xl overflow-hidden", style: { backgroundColor: brandColor || "#d52322" } },
                    react_1["default"].createElement("div", { className: "flex items-center justify-center gap-3 p-2" }, (c.productSrcs || [c.image])
                        .slice(0, 3)
                        .map(function (p, idx) { return (react_1["default"].createElement("div", { key: idx, className: "relative w-3/3 h-40  md:h-80 4xl:!h-90" },
                        react_1["default"].createElement(image_1["default"], { src: p || "/assets/images/placeholder.png", alt: c.name + " product " + (idx + 1), fill: true, className: "object-contain object-center" }))); })),
                    react_1["default"].createElement("div", { className: "  flex justify-center items-center p-4" },
                        react_1["default"].createElement("h3", { id: "cat-" + c.id, className: "text-base  sm:text-xl md:text-2xl 4xl:text-4xl font-semibold text-black tracking-wide  text-center" }, c.name)),
                    react_1["default"].createElement("div", { className: "px-4 pb-6 flex justify-center" },
                        react_1["default"].createElement(link_1["default"], { href: "/category/" + c.slug, className: "text-xs 4xl:text-xl uppercase bg-white border px-4 py-2 rounded-md shadow-sm hover:bg-white transition", "aria-label": "Shop all " + c.name, style: {
                                color: brandColor || "#d52322",
                                borderColor: brandColor || "#d52322"
                            } }, "Explore"))))); }))))));
}
exports["default"] = CategoryGrid;
