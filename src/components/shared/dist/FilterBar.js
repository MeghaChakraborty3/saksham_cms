"use strict";
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var categories = [
    { id: 1, title: "Home", href: "#" },
    {
        id: 2,
        title: "Syrups",
        href: "#",
        items: ["All", "Sugar Free", "Flavoured"]
    },
    { id: 3, title: "Sauces", href: "#" },
    { id: 4, title: "Purees", href: "#" },
    { id: 5, title: "Remix", href: "#" },
    { id: 6, title: "Cocktail & Drink Mixers", href: "#" },
    { id: 7, title: "Cocktail", href: "#" },
    { id: 8, title: "Flavors", href: "#" },
    { id: 9, title: "More", href: "#", items: ["Offers", "New Arrivals"] },
];
function FilterBar() {
    var _a = react_1.useState(null), openId = _a[0], setOpenId = _a[1]; // desktop dropdown
    var _b = react_1.useState(false), mobileOpen = _b[0], setMobileOpen = _b[1]; // mobile menu open
    var _c = react_1.useState(null), mobileOpenId = _c[0], setMobileOpenId = _c[1]; // mobile submenu
    var containerRef = react_1.useRef(null);
    var mobileMenuRef = react_1.useRef(null);
    var hoverTimeoutRef = react_1.useRef(null);
    var CLOSE_DELAY = 150;
    // Close on outside click / ESC
    react_1.useEffect(function () {
        function onDocClick(e) {
            if (mobileOpen) {
                if (mobileMenuRef.current &&
                    !mobileMenuRef.current.contains(e.target)) {
                    setMobileOpen(false);
                    setMobileOpenId(null);
                }
            }
            else if (containerRef.current) {
                if (!containerRef.current.contains(e.target)) {
                    setOpenId(null);
                }
            }
        }
        function onKey(e) {
            if (e.key === "Escape") {
                setOpenId(null);
                setMobileOpen(false);
                setMobileOpenId(null);
            }
        }
        document.addEventListener("click", onDocClick);
        document.addEventListener("keydown", onKey);
        return function () {
            document.removeEventListener("click", onDocClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [mobileOpen]);
    // Lock body scroll
    react_1.useEffect(function () {
        if (typeof window === "undefined")
            return;
        document.body.style.overflow = mobileOpen ? "hidden" : "";
    }, [mobileOpen]);
    // Hover control (prevent flicker)
    var clearHoverTimeout = function () {
        if (hoverTimeoutRef.current) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
    };
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("header", { className: "w-full  bg-white shadow-sm" },
            react_1["default"].createElement("div", { className: "container flex items-center justify-between gap-4" },
                react_1["default"].createElement("div", { className: "flex-shrink-0 w-36" },
                    react_1["default"].createElement(image_1["default"], { src: "/assets/images/teisseire-logo.png", alt: "logo", width: 200, height: 40, className: "object-contain" })),
                react_1["default"].createElement("nav", { className: "hidden xl:block flex-1 overflow-visible" },
                    react_1["default"].createElement("ul", { className: "flex items-center gap-6 py-1" }, categories.map(function (cat) {
                        var allowedDropdown = cat.title === "Syrups" || cat.title === "More";
                        var hasItems = allowedDropdown && !!cat.items && cat.items.length > 0;
                        var isOpen = openId === cat.id;
                        var dropdownAlignment = cat.title === "More" ? "right-0" : "left-0";
                        return (react_1["default"].createElement("li", { key: cat.id, className: "relative", onMouseEnter: function () {
                                clearHoverTimeout();
                                setOpenId(hasItems ? cat.id : null);
                            }, onMouseLeave: function () {
                                hoverTimeoutRef.current = window.setTimeout(function () {
                                    setOpenId(function (prev) { return (prev === cat.id ? null : prev); });
                                }, CLOSE_DELAY);
                            } },
                            react_1["default"].createElement("a", { href: cat.href, className: "inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium", onClick: function (e) {
                                    if (hasItems) {
                                        e.preventDefault();
                                        setOpenId(function (prev) { return (prev === cat.id ? null : cat.id); });
                                    }
                                } },
                                cat.title,
                                hasItems && (react_1["default"].createElement("svg", { className: "ml-2 h-3 w-3 transform transition-transform duration-150 " + (isOpen ? "-rotate-180" : ""), viewBox: "0 0 20 20", fill: "currentColor" },
                                    react_1["default"].createElement("path", { fillRule: "evenodd", d: "M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z", clipRule: "evenodd" })))),
                            hasItems && (react_1["default"].createElement("div", { onMouseEnter: function () {
                                    clearHoverTimeout();
                                    setOpenId(cat.id);
                                }, onMouseLeave: function () {
                                    hoverTimeoutRef.current = window.setTimeout(function () {
                                        setOpenId(function (prev) { return (prev === cat.id ? null : prev); });
                                    }, CLOSE_DELAY);
                                }, className: "absolute top-full mt-2 min-w-[180px] bg-white border rounded-lg shadow-lg z-50 transform transition-all duration-150 origin-top " + (openId === cat.id
                                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                                    : "opacity-0 -translate-y-1 scale-95 pointer-events-none") + " " + dropdownAlignment },
                                react_1["default"].createElement("ul", { className: "p-2 max-h-56 overflow-auto" }, cat.items.map(function (it, i) { return (react_1["default"].createElement("li", { key: i },
                                    react_1["default"].createElement("a", { href: "#", className: "block px-3 py-2 text-black text-base !4xl:text-lg hover:bg-gray-100 rounded" }, it))); }))))));
                    }))),
                react_1["default"].createElement("div", { className: "xl:hidden flex items-center gap-2 cursor-pointer", onClick: function () { return setMobileOpen(true); } },
                    react_1["default"].createElement("button", { "aria-label": "Filter", className: "p-2 rounded hover:bg-gray-100" },
                        react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6 text-gray-700", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "2" },
                            react_1["default"].createElement("line", { x1: "4", y1: "21", x2: "4", y2: "14" }),
                            react_1["default"].createElement("line", { x1: "4", y1: "10", x2: "4", y2: "3" }),
                            react_1["default"].createElement("line", { x1: "12", y1: "21", x2: "12", y2: "12" }),
                            react_1["default"].createElement("line", { x1: "12", y1: "8", x2: "12", y2: "3" }),
                            react_1["default"].createElement("line", { x1: "20", y1: "21", x2: "20", y2: "16" }),
                            react_1["default"].createElement("line", { x1: "20", y1: "12", x2: "20", y2: "3" }),
                            react_1["default"].createElement("circle", { cx: "4", cy: "12", r: "2", fill: "currentColor" }),
                            react_1["default"].createElement("circle", { cx: "12", cy: "8", r: "2", fill: "currentColor" }),
                            react_1["default"].createElement("circle", { cx: "20", cy: "16", r: "2", fill: "currentColor" }))),
                    react_1["default"].createElement("p", { className: "text-black text-base font-medium" }, "Filter")))),
        react_1["default"].createElement("div", { className: "fixed inset-0 z-50 transition-opacity duration-200 " + (mobileOpen ? "pointer-events-auto" : "pointer-events-none") },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/50 transition-opacity duration-200 " + (mobileOpen ? "opacity-100" : "opacity-0"), onClick: function () {
                    setMobileOpen(false);
                    setMobileOpenId(null);
                } }),
            react_1["default"].createElement("div", { ref: mobileMenuRef, className: "fixed left-0 right-0 bottom-0 bg-white rounded-t-xl shadow-xl max-h-[80vh] overflow-auto transform transition-transform duration-300 " + (mobileOpen ? "translate-y-0" : "translate-y-full") },
                react_1["default"].createElement("div", { className: "px-4 pt-4 pb-6" },
                    react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                        react_1["default"].createElement("div", { className: "w-28" },
                            react_1["default"].createElement(image_1["default"], { src: "/assets/images/teisseire-logo.png", alt: "logo", width: 160, height: 34, className: "object-contain" })),
                        react_1["default"].createElement("button", { "aria-label": "Close menu", onClick: function () {
                                setMobileOpen(false);
                                setMobileOpenId(null);
                            }, className: "p-2 rounded hover:bg-gray-100" },
                            react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6 text-gray-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "2" },
                                react_1["default"].createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                                react_1["default"].createElement("line", { x1: "6", y1: "18", x2: "18", y2: "6" })))),
                    react_1["default"].createElement("nav", { className: "mt-4" },
                        react_1["default"].createElement("ul", { className: "flex flex-col divide-y" }, categories.map(function (cat) {
                            var allowedDropdown = cat.title === "Syrups" || cat.title === "More";
                            var hasItems = allowedDropdown && !!cat.items && cat.items.length > 0;
                            var isOpen = mobileOpenId === cat.id;
                            return (react_1["default"].createElement("li", { key: cat.id, className: "py-3" },
                                react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                                    react_1["default"].createElement("a", { href: cat.href, className: "text-base font-medium text-gray-800", onClick: function (e) {
                                            if (hasItems) {
                                                e.preventDefault();
                                                setMobileOpenId(function (prev) {
                                                    return prev === cat.id ? null : cat.id;
                                                });
                                            }
                                            else {
                                                setMobileOpen(false);
                                                setMobileOpenId(null);
                                            }
                                        } }, cat.title),
                                    hasItems && (react_1["default"].createElement("button", { "aria-label": "Toggle " + cat.title, onClick: function () {
                                            return setMobileOpenId(function (prev) {
                                                return prev === cat.id ? null : cat.id;
                                            });
                                        }, className: "p-2 rounded hover:bg-gray-100" },
                                        react_1["default"].createElement("svg", { className: "h-4 w-4 transform transition-transform " + (isOpen ? "rotate-180" : ""), viewBox: "0 0 20 20", fill: "currentColor" },
                                            react_1["default"].createElement("path", { fillRule: "evenodd", d: "M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z", clipRule: "evenodd" }))))),
                                hasItems && (react_1["default"].createElement("div", { className: "mt-2 pl-3 transition-all duration-200 " + (isOpen ? "max-h-60" : "max-h-0 overflow-hidden") },
                                    react_1["default"].createElement("ul", { className: "flex flex-col gap-2" }, cat.items.map(function (it, i) { return (react_1["default"].createElement("li", { key: i },
                                        react_1["default"].createElement("a", { href: "#", className: "block px-3 py-2 text-sm rounded hover:bg-gray-50", onClick: function () {
                                                setMobileOpen(false);
                                                setMobileOpenId(null);
                                            } }, it))); }))))));
                        }))))))));
}
exports["default"] = FilterBar;
