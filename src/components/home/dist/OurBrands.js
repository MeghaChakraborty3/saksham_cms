'use client';
"use strict";
exports.__esModule = true;
var react_1 = require("swiper/react");
var modules_1 = require("swiper/modules");
require("swiper/css");
require("swiper/css/pagination");
var image_1 = require("next/image");
// const logos: Logo[] = [
//   { id: 1, src: "/assets/images/teisseire.png", alt: "Teisseire" },
//   { id: 2, src: "/assets/images/mutti.png", alt: "Mutti" },
//   { id: 3, src: "/assets/images/montanini.png", alt: "Montanini" },
//   { id: 4, src: "/assets/images/5stagioni.png", alt: "5 Stagioni" },
//   { id: 5, src: "/assets/images/scotti.png", alt: "Scotti" },
//   { id: 6, src: "/assets/images/scotti.png", alt: "Scotti" },
// ];
function OurBrands(_a) {
    var _b;
    var data = _a.data;
    if (!data) {
        return null;
    }
    return (React.createElement("section", { className: "bg-soft-gold py-10 md:py-20 brands" },
        React.createElement("div", { className: "container mx-auto px-4" },
            React.createElement("div", { className: "text-center max-w-4xl mx-auto mb-8 md:mb-12" },
                React.createElement("h2", { className: "sec-title" }, data === null || data === void 0 ? void 0 : data.title),
                React.createElement("p", { className: "sec-details", dangerouslySetInnerHTML: { __html: data === null || data === void 0 ? void 0 : data.shortDescription } })),
            React.createElement(react_1.Swiper, { modules: [modules_1.Pagination], pagination: { clickable: true, el: ".custom-pagination" }, spaceBetween: 20, slidesPerView: 3, breakpoints: {
                    320: { slidesPerView: 3 },
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 }
                } }, (_b = data === null || data === void 0 ? void 0 : data.subsections) === null || _b === void 0 ? void 0 : _b.map(function (logo) { return (React.createElement(react_1.SwiperSlide, { key: logo.id },
                React.createElement("div", { className: "flex justify-center items-center bg-white shadow-md aspect-square p-3" }, logo.image && (React.createElement(image_1["default"], { src: logo.image, alt: logo.title, width: 200, height: 200, className: "h-full w-auto object-contain" }))))); })),
            React.createElement("div", { className: "custom-pagination flex justify-center gap-4 pt-5 md:pt-15" }))));
}
exports["default"] = OurBrands;
