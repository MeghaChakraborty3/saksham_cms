"use client";
"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var react_1 = require("react");
function RecipeLifeStyle(_a) {
    var sections = _a.sections;
    if (!sections || sections.length === 0)
        return null;
    var PAGE_SIZE = 6;
    var _b = react_1.useState(PAGE_SIZE), visibleCount = _b[0], setVisibleCount = _b[1];
    var handleLoadMore = function () {
        setVisibleCount(function (prev) { return Math.min(prev + PAGE_SIZE, sections.length); });
    };
    return (react_1["default"].createElement("section", { className: "py-5 md:py-10 bg-soft-gold" },
        react_1["default"].createElement("div", { className: "container" },
            react_1["default"].createElement("div", { className: "pb-6" },
                react_1["default"].createElement("h2", { className: "text-2xl md:text-[40px] text-secondary font-semibold tracking-[2px]" }, "Recipe")),
            react_1["default"].createElement("div", { className: "grid md:grid-cols-2 xl:gap-10 md:gap-6 gap-4" }, sections.slice(0, visibleCount).map(function (item) { return (react_1["default"].createElement("div", { key: item.id, className: "group relative rounded-lg overflow-hidden cursor-pointer" },
                react_1["default"].createElement(image_1["default"], { src: item.image || "/assets/images/fallback.png", alt: item.alt || "Recipe Image", width: 1000, height: 1000, priority: true, className: "w-full h-50 md:h-100 2xl:h-130 4xl:!h-180 object-cover transition-transform duration-500 group-hover:scale-105" }),
                item.description && (react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-center items-center text-center p-6" },
                    react_1["default"].createElement("div", { className: "text-white text-3xl md:text-4xl 2xl:text-6xl max-w-md shelby-font", dangerouslySetInnerHTML: { __html: item.description } }))))); })),
            visibleCount < sections.length && (react_1["default"].createElement("div", { className: "mt-8 flex justify-center" },
                react_1["default"].createElement("button", { onClick: handleLoadMore, className: "site_btn border-btn border-2" }, "Load more"))))));
}
exports["default"] = RecipeLifeStyle;
