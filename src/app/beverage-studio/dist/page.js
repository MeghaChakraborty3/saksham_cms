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
                react_1["default"].createElement("div", { className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6" }, items.map(function (it, idx) {
                    var _a;
                    return (react_1["default"].createElement("article", { key: idx, className: "group border-2 border-btn rounded-sm bg-white" },
                        react_1["default"].createElement("div", { className: "overflow-hidden  ", style: { background: "#f8f3ec" } },
                            react_1["default"].createElement("div", { className: "relative h-56 sm:h-64 md:h-80  4xl:!h-100" },
                                react_1["default"].createElement("img", { src: it.src, alt: (_a = it.alt) !== null && _a !== void 0 ? _a : it.title, className: "object-cover w-full h-full border-b-2 border-btn", loading: "lazy" })),
                            react_1["default"].createElement("div", { className: "bg-white px-3 py-3 border-t border-btn text-center" },
                                react_1["default"].createElement("span", { className: "text-base  md:text-lg  4xl:!text-2xl font-semibold text-black tracking-wide" }, it.title)))));
                })))),
        react_1["default"].createElement("section", { className: "md:py-20 py-10 bg-white" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "pb-8 md:pb-12 " },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Book A Tasting Session")),
                react_1["default"].createElement("div", { className: "bg-gray-bg rounded-lg py-6 md:py-10  md:px-8 px-4" },
                    react_1["default"].createElement("form", { className: "space-y-4 md:space-y-10", action: "#", method: "post" },
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("label", { htmlFor: "name", className: "sr-only" }, "Enter Name"),
                            react_1["default"].createElement("input", { id: "name", name: "name", placeholder: "Enter Name", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none", type: "text" })),
                        react_1["default"].createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-14" },
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "email", className: "sr-only" }, "Enter Email"),
                                react_1["default"].createElement("input", { id: "email", name: "email", placeholder: "Enter Email", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none", type: "email" })),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "phone", className: "sr-only" }, "Enter Phone No"),
                                react_1["default"].createElement("input", { id: "phone", name: "phone", placeholder: "Enter Phone No", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none", type: "tel" }))),
                        react_1["default"].createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-14" },
                            react_1["default"].createElement("div", { className: "lg:col-span-1" },
                                react_1["default"].createElement("label", { htmlFor: "business", className: "sr-only" }, "Business / Outlet Name"),
                                react_1["default"].createElement("input", { id: "business", name: "business", placeholder: "Business / Outlet Name", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none", type: "text" })),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "date", className: "sr-only" }, "Date"),
                                react_1["default"].createElement("div", { className: "relative" },
                                    react_1["default"].createElement("input", { id: "date", name: "date", type: "date", placeholder: "date", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none" }))),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("label", { htmlFor: "time", className: "sr-only" }, "Time"),
                                react_1["default"].createElement("div", { className: "relative" },
                                    react_1["default"].createElement("input", { id: "time", name: "time", type: "time", placeholder: "time", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none" })))),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("label", { htmlFor: "notes", className: "sr-only" }, "Notes"),
                            react_1["default"].createElement("textarea", { id: "notes", name: "notes", placeholder: "Type here", className: "w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none resize-none" })),
                        react_1["default"].createElement("div", { className: "mx-auto max-w-100 md:pt-10" },
                            react_1["default"].createElement("button", { type: "button", className: "text-base 4xl:!text-lg w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md", style: { boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px" } }, "Login")))))),
        react_1["default"].createElement("section", { className: "relative" },
            react_1["default"].createElement("div", { className: "absolute inset-0" },
                react_1["default"].createElement("div", { className: "h-full w-full bg-center bg-cover", style: {
                        backgroundImage: "url('/assets/images/bevrage-book.png')"
                    }, "aria-hidden": "true" })),
            react_1["default"].createElement("div", { className: "absolute inset-0", style: {
                    background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.6) 100%)"
                }, "aria-hidden": "true" }),
            react_1["default"].createElement("div", { className: "relative z-10 py-20   md:py-36 4xl:!py-44" },
                react_1["default"].createElement("div", { className: "container" },
                    react_1["default"].createElement("div", { className: "text-center" },
                        react_1["default"].createElement("h2", { className: "sec-title !text-white" }, "Join The Beverage Experience"),
                        react_1["default"].createElement("p", { className: "sec-details !text-white mt-4" }, "Be part of our exclusive tasting and training sessions."),
                        react_1["default"].createElement("div", { className: "mt-8 flex justify-center" },
                            react_1["default"].createElement("a", { href: "/book" },
                                react_1["default"].createElement("a", { className: "site_btn" }, "Book Now")))))))));
};
exports["default"] = BeverageStudio;
