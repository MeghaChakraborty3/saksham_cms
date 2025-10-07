"use strict";
exports.__esModule = true;
var react_1 = require("react");
var items = [
    {
        src: "assets/images/gallery(1).jpg",
        alt: "Mixology",
        title: "Mixology Training"
    },
    {
        src: "assets/images/gallery(2).png",
        alt: "Product Innovation",
        title: "Product Innovation"
    },
    {
        src: "assets/images/gallery(3).jpg",
        alt: "Tasting Session",
        title: "Tasting Session"
    },
    {
        src: "assets/images/gallery(4).jpg",
        alt: "Live Demonstrations",
        title: "Live Demonstrations"
    },
];
var BeverageStudio = function () {
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("section", { className: "relative w-full h-[400px] md:h-[480px] lg:h-[500px] overflow-hidden" },
            react_1["default"].createElement("img", { src: "/assets/images/beverage-banner.png", alt: "Beverage Studio", className: "absolute inset-0 w-full h-full object-cover" }),
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/60" }),
            react_1["default"].createElement("div", { className: "absolute inset-0 flex items-center" },
                react_1["default"].createElement("div", { className: "container mx-auto px-6 md:px-12" },
                    react_1["default"].createElement("div", { className: "max-w-xl" },
                        react_1["default"].createElement("h1", { className: "sec-title !text-white" }, "Beverage Studio"),
                        react_1["default"].createElement("p", { className: "mt-4 sec-details !text-white" }, "Discover, learn, and taste the art of beverages with Saksham."),
                        react_1["default"].createElement("div", { className: "mt-6" },
                            react_1["default"].createElement("a", { href: "#", className: "site_btn" }, "Book a Session")))))),
        react_1["default"].createElement("section", { className: "md:py-20 py-10 bg-soft-gold" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" },
                    react_1["default"].createElement("div", { className: "lg:col-span-7" },
                        react_1["default"].createElement("h2", { className: "sec-title" }, "About The Studio"),
                        react_1["default"].createElement("p", { className: "sec-details" }, "A state-of-the-art space where creativity meets craftsmanship. Our Beverage Studio is where we host training, innovation, and tasting sessions designed for professionals, distributors, and beverage enthusiasts.")),
                    react_1["default"].createElement("div", { className: "lg:col-span-5" },
                        react_1["default"].createElement("div", { className: "w-full max-w-lg ml-auto" },
                            react_1["default"].createElement("div", { className: "overflow-hidden shadow-lg border border-black/5" },
                                react_1["default"].createElement("img", { src: "/assets/images/about-stduio.jpg", alt: "Studio image", width: 900, height: 600, className: "object-cover w-full h-[240px] md:h-[300px]" }))))))),
        react_1["default"].createElement("section", { className: " py-10 md:py-20 bg-soft-gold" },
            react_1["default"].createElement("div", { className: "container mx-auto px-4" },
                react_1["default"].createElement("div", { className: "pb-8 md:pb-12 text-center" },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Gallery")),
                react_1["default"].createElement("div", { className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6" }, items.map(function (it, idx) {
                    var _a;
                    return (react_1["default"].createElement("article", { key: idx, className: "group" },
                        react_1["default"].createElement("div", { className: "overflow-hidden rounded-sm border-2 border-btn", style: { background: "#f8f3ec" } },
                            react_1["default"].createElement("div", { className: "relative h-56 sm:h-64 md:h-80  4xl:!h-100" },
                                react_1["default"].createElement("img", { src: it.src, alt: (_a = it.alt) !== null && _a !== void 0 ? _a : it.title, className: "object-cover w-full h-full border-b-2 border-btn", loading: "lazy" })),
                            react_1["default"].createElement("div", { className: "bg-white px-3 py-3 border-t border-btn text-center" },
                                react_1["default"].createElement("span", { className: "text-base  md:text-lg  4xl:!text-2xl font-semibold text-black tracking-wide" }, it.title)))));
                })))),
        react_1["default"].createElement("section", { className: "py-12 bg-white" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "pb-8 md:pb-12 " },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Book A Tasting Session")),
                react_1["default"].createElement("div", { className: "bg-gray-50 rounded-lg p-6 md:p-8 " },
                    react_1["default"].createElement("form", { className: "space-y-6", action: "#", method: "post" },
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("label", { htmlFor: "name", className: "sr-only" }, "Enter Name"),
                            react_1["default"].createElement("input", { id: "name", name: "name", placeholder: "Enter Name", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none", type: "text" })),
                        react_1["default"].createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" },
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "email", className: "sr-only" }, "Enter Email"),
                                react_1["default"].createElement("input", { id: "email", name: "email", placeholder: "Enter Email", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none", type: "email" })),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "phone", className: "sr-only" }, "Enter Phone No"),
                                react_1["default"].createElement("input", { id: "phone", name: "phone", placeholder: "Enter Phone No", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none", type: "tel" }))),
                        react_1["default"].createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4" },
                            react_1["default"].createElement("div", { className: "lg:col-span-1" },
                                react_1["default"].createElement("label", { htmlFor: "business", className: "sr-only" }, "Business / Outlet Name"),
                                react_1["default"].createElement("input", { id: "business", name: "business", placeholder: "Business / Outlet Name", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none", type: "text" })),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "date", className: "sr-only" }, "Date"),
                                react_1["default"].createElement("div", { className: "relative" },
                                    react_1["default"].createElement("input", { id: "date", name: "date", type: "date", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none" }),
                                    react_1["default"].createElement("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" },
                                        react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-5 w-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5" },
                                            react_1["default"].createElement("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
                                            react_1["default"].createElement("path", { d: "M16 2v4M8 2v4M3 10h18" }))))),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "time", className: "sr-only" }, "Time"),
                                react_1["default"].createElement("div", { className: "relative" },
                                    react_1["default"].createElement("input", { id: "time", name: "time", type: "time", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none" }),
                                    react_1["default"].createElement("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" },
                                        react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-5 w-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5" },
                                            react_1["default"].createElement("circle", { cx: "12", cy: "12", r: "9" }),
                                            react_1["default"].createElement("path", { d: "M12 7v6l4 2" })))))),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("label", { htmlFor: "notes", className: "sr-only" }, "Notes"),
                            react_1["default"].createElement("textarea", { id: "notes", name: "notes", placeholder: "Type here", className: "w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none resize-none" })),
                        react_1["default"].createElement("div", { className: "flex justify-center" },
                            react_1["default"].createElement("button", { type: "submit", className: "mt-2 w-1/3 md:w-1/4 bg-amber-600 hover:bg-amber-700 text-white font-medium px-4 py-2 rounded-md shadow" }, "Reserve My Spot"))))))));
};
exports["default"] = BeverageStudio;
