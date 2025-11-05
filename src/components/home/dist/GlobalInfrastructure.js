"use client";
"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var react_1 = require("react");
function GlobalInfrastructure(_a) {
    var _b;
    var data = _a.data;
    if (!data || !((_b = data.subsections) === null || _b === void 0 ? void 0 : _b.length)) {
        return null;
    }
    var getSizeClass = function (index) {
        var sizes = [
            "col-span-1 row-span-1 md:row-span-2",
            "col-span-1 row-span-1",
            "col-span-1 row-span-1",
        ];
        return sizes[index] || "col-span-1 row-span-1";
    };
    return (react_1["default"].createElement("section", { className: "py-10 md:py-20 bg-white" },
        react_1["default"].createElement("div", { className: "container mx-auto px-4" },
            react_1["default"].createElement("div", { className: "text-center max-w-4xl mx-auto mb-8 md:mb-12" },
                react_1["default"].createElement("h2", { className: "sec-title text-2xl md:text-4xl font-semibold" }, data.title),
                react_1["default"].createElement("p", { className: "sec-details mt-4", dangerouslySetInnerHTML: { __html: data.shortDescription || "" } })),
            react_1["default"].createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[200px] 2xl:auto-rows-[300px] 4xl:auto-rows-[400px]" }, data.subsections.map(function (card, i) {
                var _a;
                var buttonMatch = (_a = card.description) === null || _a === void 0 ? void 0 : _a.match(/<p[^>]*>(.*?)<\/p>/);
                var buttonText = buttonMatch ? buttonMatch[1] : "Learn More";
                return (react_1["default"].createElement("div", { key: card.id, className: "relative rounded-xl overflow-hidden shadow-lg group flex items-center justify-center text-white " + getSizeClass(i) },
                    card.image && (react_1["default"].createElement(image_1["default"], { src: card.image, alt: card.title || "Card Image", fill: true, className: "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500", style: { objectPosition: "center" }, sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw", quality: 85 })),
                    react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/40" }),
                    react_1["default"].createElement("div", { className: "relative text-center z-10 p-6" },
                        react_1["default"].createElement("h3", { className: "text-lg md:text-xl font-bold mb-6 tracking-widest" }, card.title),
                        react_1["default"].createElement(link_1["default"], { href: card.slug ? "/" + card.slug : "#", className: "site_btn" }, buttonText))));
            })))));
}
exports["default"] = GlobalInfrastructure;
