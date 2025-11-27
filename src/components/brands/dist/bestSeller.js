"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var link_1 = require("next/link");
var react_2 = require("swiper/react");
var modules_1 = require("swiper/modules");
var lucide_react_1 = require("lucide-react");
require("swiper/css");
function BestSeller(_a) {
    var products = _a.products;
    var prevRef = react_1.useRef(null);
    var nextRef = react_1.useRef(null);
    if (!products || products.length === 0)
        return react_1["default"].createElement("p", { className: "text-center py-10" }, "No products available.");
    // Desktop: show arrows only if more than 3 products
    var showDesktopArrows = products.length > 3;
    // Mobile: always show arrows
    var showMobileArrows = true;
    return (react_1["default"].createElement("section", { className: "py-5 bg-soft-gold px-2" },
        react_1["default"].createElement("div", { className: "py-10 bg-center bg-cover mx-auto border-btn border-2", style: { backgroundImage: "url('/assets/images/seller_bg.png')" } },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "pb-6" },
                    react_1["default"].createElement("h2", { className: "text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]" }, "Our Best Seller")),
                react_1["default"].createElement("div", { className: "relative flex flex-col items-center xl:py-10" },
                    react_1["default"].createElement(react_2.Swiper, { modules: [modules_1.Navigation, modules_1.Autoplay], spaceBetween: 20, slidesPerView: 2, navigation: {
                            prevEl: prevRef.current,
                            nextEl: nextRef.current
                        }, autoplay: { delay: 3000, disableOnInteraction: false }, loop: showDesktopArrows, breakpoints: {
                            320: { slidesPerView: 2, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            768: { slidesPerView: 2, spaceBetween: 20 },
                            1024: { slidesPerView: 3, spaceBetween: 25 }
                        }, onBeforeInit: function (swiper) {
                            if (typeof swiper.params.navigation !== "boolean" &&
                                swiper.params.navigation) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }, className: "w-full" }, products.map(function (item, index) { return (react_1["default"].createElement(react_2.SwiperSlide, { key: index },
                        react_1["default"].createElement(link_1["default"], { href: item.link || "#", className: "flex flex-col items-center text-center group" },
                            react_1["default"].createElement("div", { className: "w-full" },
                                react_1["default"].createElement(image_1["default"], { src: item.baseImage || "/assets/images/default-gallery.jpg", alt: item.name, width: 600, height: 240, className: "h-40  md:h-80 4xl:!h-100 w-full object-contain transition-transform duration-300 group-hover:scale-105" })),
                            react_1["default"].createElement("p", { className: "mt-2 text-lg 4xl:!text-22 font-medium text-secondary truncate" },
                                item.name,
                                " ",
                                react_1["default"].createElement("span", { className: "text-base md:text-2xl" }, "\u203A"))))); })),
                    showDesktopArrows && (react_1["default"].createElement("div", { className: "hidden xl:flex justify-between w-full absolute top-1/2 -translate-y-1/2 z-20 left-0 right-0 px-4" },
                        react_1["default"].createElement("button", { ref: prevRef, className: "bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none hover:bg-btn/80 transition-colors" },
                            react_1["default"].createElement(lucide_react_1.ChevronLeft, { className: "w-6 h-6 text-white" })),
                        react_1["default"].createElement("button", { ref: nextRef, className: "bg-btn shadow-lg rounded-full p-3 cursor-pointer focus:outline-none hover:bg-btn/80 transition-colors" },
                            react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "w-6 h-6 text-white" })))),
                    showMobileArrows && (react_1["default"].createElement("div", { className: "flex justify-center gap-4 mt-6 xl:hidden" },
                        react_1["default"].createElement("button", { ref: prevRef, className: "bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors" },
                            react_1["default"].createElement(lucide_react_1.ChevronLeft, { className: "w-4 h-4 text-white" })),
                        react_1["default"].createElement("button", { ref: nextRef, className: "bg-btn shadow-lg rounded-full p-3 focus:outline-none hover:bg-btn/80 transition-colors" },
                            react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "w-4 h-4 text-white" })))))))));
}
exports["default"] = BestSeller;
