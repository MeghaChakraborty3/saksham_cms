"use client";
"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var react_1 = require("react");
function FilterBar(_a) {
    var _b, _c, _d;
    var categories = _a.categories;
    var _e = react_1.useState(false), mobileOpen = _e[0], setMobileOpen = _e[1];
    var _f = react_1.useState(false), mobileSearchOpen = _f[0], setMobileSearchOpen = _f[1];
    // const [mobileOpenId, setMobileOpenId] = useState<number | null>(null);
    var _g = react_1.useState(null), mobileOpenId = _g[0], setMobileOpenId = _g[1];
    var mobileMenuRef = react_1.useRef(null);
    var searchInputRef = react_1.useRef(null);
    // Keep your dynamic logic
    var mainCategories = categories.slice(0, 3);
    var moreCategories = categories.slice(3);
    var handleSearchSubmit = function (value) {
        setMobileSearchOpen(false);
    };
    // --- Static UI logic imported from your static code ---
    // Close on outside click
    react_1.useEffect(function () {
        function handleClickOutside(e) {
            if (mobileOpen) {
                if (mobileMenuRef.current &&
                    !mobileMenuRef.current.contains(e.target)) {
                    setMobileOpen(false);
                    setMobileOpenId(null);
                }
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return function () { return document.removeEventListener("mousedown", handleClickOutside); };
    }, [mobileOpen]);
    // ESC close
    react_1.useEffect(function () {
        var onKey = function (e) {
            if (e.key === "Escape") {
                setMobileOpen(false);
                setMobileOpenId(null);
                setMobileSearchOpen(false);
            }
        };
        document.addEventListener("keydown", onKey);
        return function () { return document.removeEventListener("keydown", onKey); };
    }, []);
    // Lock body scroll
    react_1.useEffect(function () {
        document.body.style.overflow =
            mobileOpen || mobileSearchOpen ? "hidden" : "";
        return function () {
            document.body.style.overflow = "";
        };
    }, [mobileOpen, mobileSearchOpen]);
    // Auto focus mobile search input
    react_1.useEffect(function () {
        if (mobileSearchOpen) {
            var t_1 = setTimeout(function () { var _a; return (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus(); }, 100);
            return function () { return clearTimeout(t_1); };
        }
    }, [mobileSearchOpen]);
    return (react_1["default"].createElement("header", { className: "w-full bg-white shadow-sm" },
        react_1["default"].createElement("div", { className: "container flex items-center justify-between gap-4 py-2" },
            react_1["default"].createElement("div", { className: "flex-shrink-0 w-20 md:w-30" }, (categories === null || categories === void 0 ? void 0 : categories.length) > 0 && ((_b = categories[0]) === null || _b === void 0 ? void 0 : _b.brandLogo) ? (react_1["default"].createElement(image_1["default"], { src: (_c = categories[0]) === null || _c === void 0 ? void 0 : _c.brandLogo, alt: "brand logo", width: 200, height: 40, className: "object-contain py-2" })) : (react_1["default"].createElement("div", { className: "text-gray-400 text-sm" }, "No Logo"))),
            react_1["default"].createElement("nav", { className: "hidden xl:block flex-1 overflow-visible" },
                react_1["default"].createElement("ul", { className: "flex items-center gap-6 py-1" },
                    react_1["default"].createElement("li", null,
                        react_1["default"].createElement(link_1["default"], { href: "/", className: "inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium" }, "Home")),
                    mainCategories.map(function (cat) { return (react_1["default"].createElement("li", { key: cat.id },
                        react_1["default"].createElement("span", { className: "inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium cursor-not-allowed" }, cat.name))); }),
                    moreCategories.length > 0 && (react_1["default"].createElement("li", { className: "relative group" },
                        react_1["default"].createElement("button", { className: "inline-flex items-center text-base 4xl:text-xl px-2 py-2 whitespace-nowrap text-secondary hover:text-black font-medium" },
                            "More",
                            react_1["default"].createElement("svg", { className: "ml-1 h-4 w-4 transform transition-transform duration-150 group-hover:-rotate-180", viewBox: "0 0 20 20", fill: "currentColor" },
                                react_1["default"].createElement("path", { fillRule: "evenodd", d: "M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z", clipRule: "evenodd" }))),
                        react_1["default"].createElement("div", { className: "absolute left-0 top-full  bg-white shadow-lg border border-gray-100 rounded-md w-48 z-50 hidden group-hover:block" },
                            react_1["default"].createElement("ul", { className: "py-2 " }, moreCategories.map(function (cat) { return (react_1["default"].createElement("li", { key: cat.id },
                                react_1["default"].createElement("span", { className: "block px-3 py-2 hover:bg-gray-100 rounded cursor-not-allowed" }, cat.name))); }))))))),
            react_1["default"].createElement("form", { onSubmit: function (e) {
                    var _a;
                    e.preventDefault();
                    var val = (_a = e.currentTarget.querySelector("#search-desktop")) === null || _a === void 0 ? void 0 : _a.value;
                    handleSearchSubmit(val);
                }, className: "hidden lg:block max-w-lg 2xl:max-w-2xl mx-auto" },
                react_1["default"].createElement("div", { className: "relative" },
                    react_1["default"].createElement("svg", { className: "absolute left-3 top-1/2 -mt-[2px] transform -translate-y-1/2 w-5 h-5 text-btn", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                        react_1["default"].createElement("path", { d: "M21 21l-4.35-4.35", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
                        react_1["default"].createElement("circle", { cx: "11", cy: "11", r: "6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })),
                    react_1["default"].createElement("input", { id: "search-desktop", name: "q", type: "search", placeholder: "Search for products", className: "w-full pl-10 pr-4 py-3 rounded-sm border-2 border-btn bg-white  text-base 4xl:text-xl placeholder-btn focus:outline-none", "aria-label": "Search" }))),
            react_1["default"].createElement("div", { className: "xl:hidden flex items-center gap-3" },
                react_1["default"].createElement("button", { "aria-label": "Open search", onClick: function () { return setMobileSearchOpen(true); }, className: "p-2 rounded hover:bg-gray-100" },
                    react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6 text-gray-700", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "2" },
                        react_1["default"].createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" }))),
                react_1["default"].createElement("button", { "aria-label": "Open menu", onClick: function () { return setMobileOpen(true); }, className: "rounded hover:bg-gray-100 p-2" },
                    react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6 text-gray-700", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "2" },
                        react_1["default"].createElement("line", { x1: "4", y1: "21", x2: "4", y2: "14" }),
                        react_1["default"].createElement("line", { x1: "4", y1: "10", x2: "4", y2: "3" }),
                        react_1["default"].createElement("line", { x1: "12", y1: "21", x2: "12", y2: "12" }),
                        react_1["default"].createElement("line", { x1: "12", y1: "8", x2: "12", y2: "3" }),
                        react_1["default"].createElement("line", { x1: "20", y1: "21", x2: "20", y2: "16" }),
                        react_1["default"].createElement("line", { x1: "20", y1: "12", x2: "20", y2: "3" }),
                        react_1["default"].createElement("circle", { cx: "4", cy: "12", r: "2", fill: "currentColor" }),
                        react_1["default"].createElement("circle", { cx: "12", cy: "8", r: "2", fill: "currentColor" }),
                        react_1["default"].createElement("circle", { cx: "20", cy: "16", r: "2", fill: "currentColor" }))))),
        react_1["default"].createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 " + (mobileSearchOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none") },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 " + (mobileSearchOpen ? "opacity-100" : "opacity-0"), onClick: function () { return setMobileSearchOpen(false); } }),
            react_1["default"].createElement("div", { className: "relative w-full max-w-lg mx-4 transition-transform duration-300 " + (mobileSearchOpen
                    ? "translate-y-0 scale-100"
                    : "translate-y-4 scale-95") },
                react_1["default"].createElement("div", { className: "bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden" },
                    react_1["default"].createElement("form", { onSubmit: function (e) {
                            var _a;
                            e.preventDefault();
                            var val = (_a = e.currentTarget.querySelector("#search-mobile")) === null || _a === void 0 ? void 0 : _a.value;
                            handleSearchSubmit(val);
                        }, className: "flex items-center gap-3 px-4 py-3" },
                        react_1["default"].createElement("svg", { className: "w-5 h-5 text-gray-400", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24" },
                            react_1["default"].createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" })),
                        react_1["default"].createElement("input", { id: "search-mobile", ref: searchInputRef, type: "search", placeholder: "Search for products...", className: "flex-1 bg-transparent outline-none text-base" }),
                        react_1["default"].createElement("button", { onClick: function () { return setMobileSearchOpen(false); }, className: "p-2 rounded hover:bg-gray-100" }, "\u2715"))))),
        react_1["default"].createElement("div", { className: "fixed inset-0 z-50 transition-opacity duration-200 " + (mobileOpen ? "pointer-events-auto" : "pointer-events-none") },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/50 transition-opacity duration-200 " + (mobileOpen ? "opacity-100" : "opacity-0"), onClick: function () {
                    setMobileOpen(false);
                    setMobileOpenId(null);
                } }),
            react_1["default"].createElement("div", { ref: mobileMenuRef, className: "fixed left-0 right-0 bottom-0 bg-white rounded-t-xl shadow-xl max-h-[80vh] overflow-auto transform transition-transform duration-300 " + (mobileOpen ? "translate-y-0" : "translate-y-full") },
                react_1["default"].createElement("div", { className: "px-4 pt-4 pb-6" },
                    react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                        react_1["default"].createElement("div", { className: "w-20" },
                            react_1["default"].createElement(image_1["default"], { src: ((_d = categories[0]) === null || _d === void 0 ? void 0 : _d.brandLogo) || "/assets/images/mutti-logo.webp", alt: "logo", width: 160, height: 34, className: "object-contain" })),
                        react_1["default"].createElement("button", { "aria-label": "Close menu", onClick: function () {
                                setMobileOpen(false);
                                setMobileOpenId(null);
                            }, className: "p-2 rounded hover:bg-gray-100" },
                            react_1["default"].createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6 text-gray-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: "2" },
                                react_1["default"].createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                                react_1["default"].createElement("line", { x1: "6", y1: "18", x2: "18", y2: "6" })))),
                    react_1["default"].createElement("nav", { className: "mt-4" },
                        react_1["default"].createElement("ul", { className: "flex flex-col divide-y" },
                            react_1["default"].createElement("li", { className: "py-3" },
                                react_1["default"].createElement(link_1["default"], { href: "/", className: "text-base font-medium text-black block", onClick: function () { return setMobileOpen(false); } }, "Home")),
                            mainCategories.map(function (cat) { return (react_1["default"].createElement("li", { key: cat.id, className: "py-3" },
                                react_1["default"].createElement(link_1["default"], { href: "/category/" + cat.slug, className: "text-base font-medium text-black block", onClick: function () { return setMobileOpen(false); } }, cat.name))); }),
                            moreCategories.length > 0 && (react_1["default"].createElement("li", { className: "py-3" },
                                react_1["default"].createElement("button", { onClick: function () {
                                        return setMobileOpenId(mobileOpenId === "more" ? null : "more");
                                    }, className: "w-full flex items-center justify-between font-medium text-black cursor-pointer" },
                                    react_1["default"].createElement("span", null, "More"),
                                    react_1["default"].createElement("svg", { className: "w-5 h-5 transition-transform duration-200 " + (mobileOpenId === "more" ? "rotate-180" : ""), fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24" },
                                        react_1["default"].createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 9l6 6 6-6" }))),
                                react_1["default"].createElement("ul", { className: "pl-4 overflow-hidden transition-all duration-900 " + (mobileOpenId === "more" ? "max-h-96 mt-2" : "max-h-0") }, moreCategories.map(function (cat) { return (react_1["default"].createElement("li", { key: cat.id, className: "py-2" },
                                    react_1["default"].createElement(link_1["default"], { href: "/category/" + cat.slug, className: "text-sm text-black block", onClick: function () { return setMobileOpen(false); } }, cat.name))); })))))))))));
}
exports["default"] = FilterBar;
