'use client';
"use strict";
exports.__esModule = true;
var react_1 = require("react");
// Custom Hook for Count Animation
function useCountUp(target, duration) {
    if (duration === void 0) { duration = 1200; }
    var _a = react_1.useState(0), count = _a[0], setCount = _a[1];
    react_1.useEffect(function () {
        var start = 0;
        if (!target)
            return;
        var increment = target / (duration / 16);
        var raf;
        function animate() {
            start += increment;
            if (start < target) {
                setCount(Math.floor(start));
                raf = requestAnimationFrame(animate);
            }
            else {
                setCount(target);
            }
        }
        animate();
        return function () { return cancelAnimationFrame(raf); };
    }, [target, duration]);
    return count;
}
var JourneyStat = function (_a) {
    var value = _a.value, label = _a.label, inView = _a.inView;
    var count = useCountUp(inView ? value : 0, 1200);
    return (react_1["default"].createElement("div", { className: "flex flex-col" },
        react_1["default"].createElement("span", { className: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary mb-4 tracking-[3px] md:tracking-[10px]" },
            count,
            "+"),
        react_1["default"].createElement("span", { className: "text-base md:text-xl text-drakgray" }, label)));
};
// Main Component
var OurJourneySection = function (_a) {
    var data = _a.data;
    var ref = react_1.useRef(null);
    var _b = react_1.useState(false), inView = _b[0], setInView = _b[1];
    var stats = react_1["default"].useMemo(function () {
        var _a;
        if (!((_a = data === null || data === void 0 ? void 0 : data.subsections) === null || _a === void 0 ? void 0 : _a.length))
            return [];
        return data.subsections.map(function (item) {
            var _a;
            var match = (_a = item.description) === null || _a === void 0 ? void 0 : _a.match(/<p[^>]*>(\d+)<\/p>/i);
            var value = match ? parseInt(match[1], 10) : 0;
            return {
                value: value,
                label: item.title
            };
        });
    }, [data]);
    react_1.useEffect(function () {
        var observer = new IntersectionObserver(function (_a) {
            var entry = _a[0];
            return setInView(entry.isIntersecting);
        }, { threshold: 0.5 });
        var currentRef = ref.current;
        if (currentRef)
            observer.observe(currentRef);
        return function () {
            if (currentRef)
                observer.unobserve(currentRef);
        };
    }, []);
    if (!data || stats.length === 0) {
        return null;
    }
    return (react_1["default"].createElement("section", { className: "md:py-20 py-10", ref: ref },
        react_1["default"].createElement("div", { className: "container mx-auto px-4" },
            react_1["default"].createElement("h2", { className: "text-5xl md:text-7xl lg:text-8xl font-bold text-gray mb-8 md:mb-12 tracking-[5px] md:tracking-[10px]" }, data.title),
            react_1["default"].createElement("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8" }, stats.map(function (stat) { return (react_1["default"].createElement(JourneyStat, { key: stat.label, value: stat.value, label: stat.label, inView: inView })); })))));
};
exports["default"] = OurJourneySection;
