"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var react_1 = require("react");
var items = [
    {
        src: "assets/images/gallery(1).jpg",
        alt: "Mixology",
        title: "Mixology Training",
        variants: [
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
        ]
    },
    {
        src: "assets/images/gallery(2).png",
        alt: "Product Innovation",
        title: "Product Innovation",
        variants: [
            { src: "assets/images/gallery(2).png", label: "Front" },
            { src: "assets/images/gallery(2)-alt1.png", label: "Side" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
        ]
    },
    {
        src: "assets/images/gallery(3).jpg",
        alt: "Tasting Session",
        title: "Tasting Session",
        variants: [
            { src: "assets/images/gallery(3).jpg", label: "Wide" },
            { src: "assets/images/gallery(3)-alt1.jpg", label: "Guests" },
        ]
    },
    {
        src: "assets/images/gallery(4).jpg",
        alt: "Live Demonstrations",
        title: "Live Demonstrations",
        variants: [
            { src: "assets/images/gallery(4).jpg", label: "Stage" },
            { src: "assets/images/gallery(4)-alt1.jpg", label: "Action" },
            { src: "assets/images/gallery(1).jpg", label: "Main" },
            { src: "assets/images/gallery(1)-alt1.jpg", label: "Angle" },
            { src: "assets/images/gallery(1)-alt2.jpg", label: "Close-up" },
        ]
    },
];
function GalleryWithModal() {
    var _a, _b, _c;
    var _d = react_1.useState(false), open = _d[0], setOpen = _d[1];
    var _e = react_1.useState(0), activeIndex = _e[0], setActiveIndex = _e[1]; // current item index
    var _f = react_1.useState(0), activeVariant = _f[0], setActiveVariant = _f[1]; // current variant index
    // remember last-selected variant per item
    var _g = react_1.useState({}), selectedVariantMap = _g[0], setSelectedVariantMap = _g[1];
    var modalRef = react_1.useRef(null);
    var previouslyFocusedEl = react_1.useRef(null);
    // sync activeVariant with saved variant for activeIndex
    react_1.useEffect(function () {
        var saved = selectedVariantMap[activeIndex];
        setActiveVariant(typeof saved === "number" ? saved : 0);
    }, [activeIndex, selectedVariantMap]);
    // keyboard: left/right change variant, Esc closes
    react_1.useEffect(function () {
        function onKey(e) {
            if (!open)
                return;
            if (e.key === "Escape") {
                closeModal();
            }
            else if (e.key === "ArrowRight") {
                variantNext();
            }
            else if (e.key === "ArrowLeft") {
                variantPrev();
            }
        }
        window.addEventListener("keydown", onKey);
        return function () { return window.removeEventListener("keydown", onKey); };
    }, [open, activeIndex, activeVariant]);
    // cleanup body overflow on unmount
    react_1.useEffect(function () {
        return function () {
            document.body.style.overflow = "";
        };
    }, []);
    // focus trap for modal
    react_1.useEffect(function () {
        var _a;
        if (!open)
            return;
        previouslyFocusedEl.current = document.activeElement;
        var focusable = (_a = modalRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        focusable === null || focusable === void 0 ? void 0 : focusable.focus();
        var handleTab = function (e) {
            if (e.key !== "Tab" || !modalRef.current)
                return;
            var focusableEls = Array.from(modalRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (el) { return !el.hasAttribute("disabled"); });
            if (focusableEls.length === 0) {
                e.preventDefault();
                return;
            }
            var first = focusableEls[0];
            var last = focusableEls[focusableEls.length - 1];
            var active = document.activeElement;
            if (!e.shiftKey && active === last) {
                e.preventDefault();
                first.focus();
            }
            else if (e.shiftKey && active === first) {
                e.preventDefault();
                last.focus();
            }
        };
        document.addEventListener("keydown", handleTab);
        return function () {
            document.removeEventListener("keydown", handleTab);
            if (previouslyFocusedEl.current && previouslyFocusedEl.current.focus) {
                previouslyFocusedEl.current.focus();
            }
        };
    }, [open]);
    // helpers to get variants array for item
    var getVariantsForIndex = function (idx) {
        var item = items[idx];
        return item.variants && item.variants.length > 0
            ? item.variants
            : [{ src: item.src, label: item.title }];
    };
    // open modal (resets to variant 0 unless saved)
    var openModal = function (idx, variantIdx) {
        if (variantIdx === void 0) { variantIdx = 0; }
        setSelectedVariantMap(function (m) {
            var _a;
            return (__assign(__assign({}, m), (_a = {}, _a[idx] = variantIdx, _a)));
        });
        setActiveIndex(idx);
        setActiveVariant(variantIdx);
        setOpen(true);
        document.body.style.overflow = "hidden";
    };
    var closeModal = function () {
        setOpen(false);
        document.body.style.overflow = "";
    };
    // variant navigation (inside modal). clicking big image will call variantNext()
    var variantNext = function () {
        var variants = getVariantsForIndex(activeIndex);
        var next = (activeVariant + 1) % variants.length;
        setActiveVariant(next);
        setSelectedVariantMap(function (m) {
            var _a;
            return (__assign(__assign({}, m), (_a = {}, _a[activeIndex] = next, _a)));
        });
    };
    var variantPrev = function () {
        var variants = getVariantsForIndex(activeIndex);
        var prev = (activeVariant - 1 + variants.length) % variants.length;
        setActiveVariant(prev);
        setSelectedVariantMap(function (m) {
            var _a;
            return (__assign(__assign({}, m), (_a = {}, _a[activeIndex] = prev, _a)));
        });
    };
    // item navigation (previous/next item)
    var goNextItem = function () {
        setActiveIndex(function (i) {
            var next = (i + 1) % items.length;
            var saved = selectedVariantMap[next];
            var v = typeof saved === "number" ? saved : 0;
            setActiveVariant(v);
            setSelectedVariantMap(function (m) {
                var _a;
                return (__assign(__assign({}, m), (_a = {}, _a[next] = v, _a)));
            });
            return next;
        });
    };
    var goPrevItem = function () {
        setActiveIndex(function (i) {
            var prev = (i - 1 + items.length) % items.length;
            var saved = selectedVariantMap[prev];
            var v = typeof saved === "number" ? saved : 0;
            setActiveVariant(v);
            setSelectedVariantMap(function (m) {
                var _a;
                return (__assign(__assign({}, m), (_a = {}, _a[prev] = v, _a)));
            });
            return prev;
        });
    };
    var chooseVariantForActiveItem = function (variantIdx) {
        setSelectedVariantMap(function (m) {
            var _a;
            return (__assign(__assign({}, m), (_a = {}, _a[activeIndex] = variantIdx, _a)));
        });
        setActiveVariant(variantIdx);
    };
    var activeItem = items[activeIndex];
    var variants = getVariantsForIndex(activeIndex);
    var safeActiveVariant = Math.max(0, Math.min(activeVariant, variants.length - 1));
    // displayed values
    var displayedSrc = variants[safeActiveVariant].src;
    var displayedAlt = (_a = activeItem.alt) !== null && _a !== void 0 ? _a : activeItem.title;
    var displayedLabel = (_c = (_b = variants[safeActiveVariant]) === null || _b === void 0 ? void 0 : _b.label) !== null && _c !== void 0 ? _c : activeItem.title;
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("section", { className: "py-10 md:py-20 bg-soft-gold" },
            react_1["default"].createElement("div", { className: "container mx-auto px-4" },
                react_1["default"].createElement("div", { className: "pb-8 md:pb-12 text-center" },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Gallery")),
                react_1["default"].createElement("div", { className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6" }, items.map(function (it, idx) {
                    var _a;
                    return (react_1["default"].createElement("article", { key: idx, className: "group border-2 border-btn rounded-sm bg-white cursor-pointer", "aria-label": "Open " + it.title, role: "button", tabIndex: 0, onKeyDown: function (e) {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openModal(idx, 0);
                            }
                        }, onClick: function () { return openModal(idx, 0); } },
                        react_1["default"].createElement("div", { className: "overflow-hidden", style: { background: "#f8f3ec" } },
                            react_1["default"].createElement("div", { className: "relative h-56 sm:h-64 md:h-80 4xl:!h-100" },
                                react_1["default"].createElement("img", { src: it.src, alt: (_a = it.alt) !== null && _a !== void 0 ? _a : it.title, className: "object-cover w-full h-full border-b-2 border-btn", loading: "lazy" })),
                            react_1["default"].createElement("div", { className: "bg-white px-3 py-3 border-t border-btn text-center" },
                                react_1["default"].createElement("span", { className: "text-base md:text-lg 4xl:!text-2xl font-semibold text-black tracking-wide" }, it.title)))));
                })))),
        open && (react_1["default"].createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", role: "dialog", "aria-modal": "true", "aria-labelledby": "gallery-modal-title" },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/60", onClick: closeModal, "aria-hidden": "true" }),
            react_1["default"].createElement("div", { ref: modalRef, className: "relative z-10 max-w-6xl w-full bg-white rounded-lg shadow-xl overflow-hidden" },
                react_1["default"].createElement("div", { className: "flex items-center justify-between p-3 border-b border-gray-200" },
                    react_1["default"].createElement("div", { className: "flex items-start gap-4" },
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { id: "gallery-modal-title", className: "text-lg font-semibold" }, activeItem.title),
                            react_1["default"].createElement("div", { className: "text-sm text-darkgray" },
                                "Variant - ",
                                safeActiveVariant + 1,
                                " / ",
                                variants.length))),
                    react_1["default"].createElement("div", { className: "flex items-center gap-2" },
                        react_1["default"].createElement("button", { onClick: closeModal, "aria-label": "Close", className: "px-2 py-1 rounded hover:bg-gray cursor-pointer" }, "\u2715"))),
                react_1["default"].createElement("div", { className: "p-4 md:p-6 overflow-y-auto " },
                    react_1["default"].createElement("div", { className: "flex flex-col md:flex-row gap-4" },
                        react_1["default"].createElement("div", { className: "md:flex-1 flex items-center justify-center" },
                            react_1["default"].createElement("div", { className: "relative w-full flex items-center justify-center" },
                                react_1["default"].createElement("button", { onClick: function (e) {
                                        e.stopPropagation();
                                        variantPrev();
                                    }, "aria-label": "Previous variant", className: "absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow cursor-pointer " }, "\u2039"),
                                react_1["default"].createElement("img", { src: displayedSrc, alt: displayedAlt, className: " h-[25vh] sm:h-[40vh] lg:h-[60vh] object-cover w-full cursor-pointer rounded-sm", onClick: function (e) {
                                        e.stopPropagation();
                                        variantNext();
                                    }, loading: "eager" }),
                                react_1["default"].createElement("button", { onClick: function (e) {
                                        e.stopPropagation();
                                        variantNext();
                                    }, "aria-label": "Next variant", className: "absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow  cursor-pointer" }, "\u203A"))),
                        react_1["default"].createElement("div", { className: "md:w-70" },
                            react_1["default"].createElement("div", { className: "mb-3" },
                                react_1["default"].createElement("h4", { className: "font-medium" }, activeItem.title),
                                react_1["default"].createElement("p", { id: "gallery-modal-desc", className: "text-sm text-darkgray" }, displayedLabel)),
                            react_1["default"].createElement("div", { className: "mt-4" },
                                react_1["default"].createElement("p", { className: "text-sm font-semibold mb-2" }, "More Images "),
                                react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-2 overflow-y-auto h-[15vh] sm:h-[25vh]  lg:h-[45vh] " }, variants.map(function (v, vi) {
                                    var _a, _b;
                                    return (react_1["default"].createElement("button", { key: vi, onClick: function () { return chooseVariantForActiveItem(vi); }, className: "flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border " + (vi === safeActiveVariant
                                            ? "border-btn border-2  ring-btn"
                                            : "border-gray-200") + " bg-white", "aria-label": "Select variant " + ((_a = v.label) !== null && _a !== void 0 ? _a : vi + 1) },
                                        react_1["default"].createElement("img", { src: v.src, alt: (_b = v.label) !== null && _b !== void 0 ? _b : "variant " + (vi + 1), className: "w-full h-full object-cover", loading: "lazy" })));
                                })))))))))));
}
exports["default"] = GalleryWithModal;
