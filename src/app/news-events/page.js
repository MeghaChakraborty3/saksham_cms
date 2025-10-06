"use strict";
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var SAMPLE_EVENTS = [
    {
        id: 1,
        title: "Saksham at AAHAR Expo 2025",
        description: "Showcased our premium F&B portfolio, attracting hoteliers, chefs, and distributors nationwide.",
        location: "New Delhi",
        date: "2025-03-09",
        imageSrc: "/assets/images/event-1.jpg",
        href: "#"
    },
    {
        id: 2,
        title: "New Partnership – Loreto Brand",
        description: "Announced exclusive tie-up with Loreto, expanding Italian gourmet offerings.",
        location: "New Delhi",
        date: "2025-09-28",
        imageSrc: "/assets/images/event-2.jpg",
        href: "#"
    },
    {
        id: 3,
        title: "Distributor Meet & Networking",
        description: "Connected with distributors, shared growth plans, and unveiled new product lines.",
        location: "Gurugram Studio",
        date: "2025-09-28",
        imageSrc: "/assets/images/event-3.jpg",
        href: "#"
    },
];
function formatDate(dateStr) {
    try {
        var d = new Date(dateStr);
        return d.toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    }
    catch (_a) {
        return dateStr;
    }
}
function NewsEvents() {
    var events = SAMPLE_EVENTS;
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("section", { className: "relative bg-cover bg-center h-100 w-full", style: {
                backgroundImage: "url('/assets/images/news_events_banner.png')"
            } },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/50 z-10" })),
        react_1["default"].createElement("section", { className: " py-10 md:py-20 bg-soft-gold" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "text-center  md:pb-12 pb-8" },
                    react_1["default"].createElement("h1", { className: "sec-title" }, "Latest Event"),
                    react_1["default"].createElement("p", { className: "sec-details" }, "Explore Opportunity to growth with Saksham")),
                react_1["default"].createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" }, events.map(function (ev) {
                    var _a;
                    return (react_1["default"].createElement("article", { key: ev.id, className: "bg-white rounded-lg overflow-hidden border border-secondary shadow-sm flex flex-col" },
                        react_1["default"].createElement("div", { className: "relative h-44 md:h-48 w-full" },
                            react_1["default"].createElement(image_1["default"], { src: ev.imageSrc, alt: ev.title, fill: true, className: "object-cover", priority: false })),
                        react_1["default"].createElement("div", { className: "p-5 flex flex-col flex-1" },
                            react_1["default"].createElement("h3", { className: "text-lg md:text-2xl font-semibold text-black mb-4" }, ev.title),
                            react_1["default"].createElement("p", { className: "text-base  md:text-xl  text-black leading-relaxed mb-4 flex-1" }, ev.description),
                            react_1["default"].createElement("div", { className: "flex items-center text-sm font-light  text-black mb-4 " },
                                react_1["default"].createElement("svg", { className: "w-4 h-4 mr-2 text-red", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                                    react_1["default"].createElement("path", { d: "M12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z", fill: "#c94f2b" }),
                                    react_1["default"].createElement("path", { d: "M12 22s8-4.8 8-11.5A8 8 0 004 10.5C4 17.2 12 22 12 22z", fill: "#c9833a" })),
                                react_1["default"].createElement("span", { className: "text-base md:text-lg  text-black font-normal" },
                                    ev.location,
                                    " | ",
                                    formatDate(ev.date))),
                            react_1["default"].createElement("div", { className: "mt-auto" },
                                react_1["default"].createElement("a", { href: (_a = ev.href) !== null && _a !== void 0 ? _a : "#", className: "inline-block bg-btn text-white px-4 py-2 rounded  text-base md:text-lg font-medium hover:shadow-md transition" }, "Read More")))));
                }))))));
}
exports["default"] = NewsEvents;
