"use client";
"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var menuLinksLeft = [
    { name: "About Us", href: "/about-us" },
    { name: "Brands", href: "/brand-list" },
    { name: "Beverage Studio", href: "/beverage-studio" },
    { name: "Distributors", href: "/distributors" },
];
var menuLinksRight = [
    { name: "B2B Shop", href: "#" },
    { name: "Career", href: "/career" },
    { name: "News & Events", href: "/news-events" },
    { name: "Contact Us", href: "/contact-us" },
];
function Navbar(props) {
    var _a = react_1.useState(false), isOpen = _a[0], setIsOpen = _a[1];
    // Keep original grouping, but render on right for desktop.
    var combinedLinks = __spreadArrays(menuLinksLeft, menuLinksRight);
    return (React.createElement("nav", { className: "w-full shadow-sm bg-white z-50 py-4" },
        React.createElement("div", { className: "mx-auto container px-4" },
            React.createElement("div", { className: "flex items-center justify-between relative" },
                React.createElement("div", { className: "flex-shrink-0" },
                    React.createElement(link_1["default"], { href: "/", "aria-label": "Home", onClick: function () { return setIsOpen(false); } },
                        React.createElement(image_1["default"], { src: "/assets/images/brand-logo.png", alt: "Saksham Logo", width: 160, height: 60, priority: true, className: "w-auto h-10 sm:h-15 4xl:!h-20" }))),
                React.createElement("ul", { className: "hidden lg:flex items-center gap-6 text-secondary ml-auto" }, combinedLinks.map(function (link) { return (React.createElement("li", { key: link.name, className: "hover:text-primary cursor-pointer text-base xl:text-lg 4xl:!text-22 font-medium" },
                    React.createElement(link_1["default"], { href: link.href }, link.name))); })),
                React.createElement("div", { className: "lg:hidden absolute right-0" },
                    React.createElement("button", { onClick: function () { return setIsOpen(!isOpen); }, className: "text-secondary z-50 cursor-pointer", "aria-label": isOpen ? "Close menu" : "Open menu" }, isOpen ? React.createElement(lucide_react_1.X, { size: 28 }) : React.createElement(lucide_react_1.Menu, { size: 28 }))))),
        React.createElement("div", { className: "lg:hidden fixed left-0 h-full w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 " + (isOpen ? "translate-x-0" : "-translate-x-full") },
            React.createElement("ul", { className: "flex flex-col space-y-6 px-6 pt-10 text-secondary font-medium text-base md:text-22" }, __spreadArrays(menuLinksLeft, menuLinksRight).map(function (link) { return (React.createElement("li", { key: link.name, className: "hover:text-primary cursor-pointer" },
                React.createElement(link_1["default"], { href: link.href, onClick: function () { return setIsOpen(false); } }, link.name))); })))));
}
exports["default"] = Navbar;
