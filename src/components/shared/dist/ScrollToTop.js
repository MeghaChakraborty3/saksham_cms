"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
function ScrollToTop() {
    var _a = react_1.useState(false), visible = _a[0], setVisible = _a[1];
    var _b = react_1.useState(0), progress = _b[0], setProgress = _b[1];
    var _c = react_1.useState(false), clicked = _c[0], setClicked = _c[1];
    var tickingRef = react_1.useRef(false);
    // Efficient scroll handler using requestAnimationFrame
    react_1.useEffect(function () {
        var update = function () {
            var y = window.scrollY || 0;
            setVisible(y > 300);
            var doc = document.documentElement;
            var scrollTop = doc.scrollTop || document.body.scrollTop;
            var scrollHeight = doc.scrollHeight - doc.clientHeight;
            var pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
            setProgress(Math.min(100, Math.max(0, pct)));
            tickingRef.current = false;
        };
        var onScroll = function () {
            if (!tickingRef.current) {
                tickingRef.current = true;
                window.requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return function () {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);
    var scrollToTop = react_1.useCallback(function () {
        setClicked(true);
        window.setTimeout(function () { return setClicked(false); }, 520);
        var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            window.scrollTo(0, 0);
        }
        else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, []);
    // SVG ring geometry
    var size = 52;
    var stroke = 3;
    var radius = (size - stroke) / 2;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference - (progress / 100) * circumference;
    return (React.createElement("div", { className: "fixed bottom-6 right-6 z-[60] flex items-center justify-center\n        " + (visible
            ? "opacity-100 scale-100"
            : "opacity-0 scale-75 pointer-events-none") + "\n        transition-all duration-300 ease-out", "aria-hidden": !visible },
        React.createElement("button", { onClick: scrollToTop, className: "group relative flex items-center justify-center w-12 h-12 rounded-full\n          bg-blue-950 text-white border border-blue-950 shadow-[0_4px_12px_rgba(15,23,42,0.45)]\n          cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out\n          overflow-visible scroll-btn" },
            React.createElement("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size, className: "block absolute", "aria-hidden": true },
                React.createElement("circle", { cx: size / 2, cy: size / 2, r: radius, stroke: "rgba(255,255,255,0.08)", strokeWidth: stroke, fill: "transparent" }),
                React.createElement("circle", { cx: size / 2, cy: size / 2, r: radius, stroke: "white", strokeWidth: stroke, fill: "transparent", strokeLinecap: "round", strokeDasharray: circumference, strokeDashoffset: offset, style: {
                        transform: "rotate(-90deg)",
                        transformOrigin: "50% 50%"
                    } })),
            React.createElement(lucide_react_1.ArrowUp, { className: "absolute w-5 h-5 text-white transition-transform duration-300 ease-out\n            " + (clicked ? "scroll-spin" : "scroll-icon-float"), strokeWidth: 2 }))));
}
exports["default"] = ScrollToTop;
