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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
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
var brands_service_1 = require("@/services/brands.service");
function BrandListFilterWise() {
    var _this = this;
    var _a = react_1.useState([]), brands = _a[0], setBrands = _a[1];
    var _b = react_1.useState([]), filteredBrands = _b[0], setFilteredBrands = _b[1];
    var _c = react_1.useState(true), loading = _c[0], setLoading = _c[1];
    var _d = react_1.useState({
        Category: [],
        Location: []
    }), filters = _d[0], setFilters = _d[1];
    var _e = react_1.useState({
        Category: null,
        Location: null
    }), selectedFilters = _e[0], setSelectedFilters = _e[1];
    var _f = react_1.useState(null), openDropdown = _f[0], setOpenDropdown = _f[1];
    var _g = react_1.useState(false), isSmallScreen = _g[0], setIsSmallScreen = _g[1];
    var visibleCards = react_1.useState([])[0];
    react_1.useEffect(function () {
        var getBrands = function () { return __awaiter(_this, void 0, void 0, function () {
            var res, brandList, categories, locations, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, 3, 4]);
                        return [4 /*yield*/, brands_service_1.fetchBrandList()];
                    case 1:
                        res = _a.sent();
                        console.log("Brands response:", res);
                        brandList = (res === null || res === void 0 ? void 0 : res.brands) || (res === null || res === void 0 ? void 0 : res.brandData) || [];
                        setBrands(brandList);
                        setFilteredBrands(brandList);
                        categories = __spreadArrays(new Set(brandList.flatMap(function (b) { var _a; return ((_a = b.category_json) === null || _a === void 0 ? void 0 : _a.map(function (c) { return c.name.trim(); })) || []; })));
                        locations = __spreadArrays(new Set(brandList.map(function (b) { return b.city; }).filter(Boolean) || []));
                        setFilters({
                            Category: categories,
                            Location: locations
                        });
                        return [3 /*break*/, 4];
                    case 2:
                        error_1 = _a.sent();
                        console.error("Error fetching brands:", error_1);
                        return [3 /*break*/, 4];
                    case 3:
                        setLoading(false);
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        getBrands();
        var handleResize = function () {
            setIsSmallScreen(window.innerWidth < 1024);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return function () { return window.removeEventListener("resize", handleResize); };
    }, []);
    var handleFilterSelect = function (type, value) {
        setSelectedFilters(function (prev) {
            var _a;
            return (__assign(__assign({}, prev), (_a = {}, _a[type] = prev[type] === value ? null : value, _a)));
        });
        setOpenDropdown(null);
    };
    react_1.useEffect(function () {
        var filtered = brands;
        if (selectedFilters.Category) {
            filtered = filtered.filter(function (b) { var _a; return (_a = b.category_json) === null || _a === void 0 ? void 0 : _a.some(function (c) { return c.name.trim() === selectedFilters.Category; }); });
        }
        if (selectedFilters.Location) {
            filtered = filtered.filter(function (b) { return b.city === selectedFilters.Location; });
        }
        setFilteredBrands(filtered);
    }, [selectedFilters, brands]);
    var toggleDropdown = function (key) {
        setOpenDropdown(openDropdown === key ? null : key);
    };
    if (loading)
        return react_1["default"].createElement("p", { className: "text-center py-10" }, "Loading...");
    return (react_1["default"].createElement("section", { id: "brands-section", className: "md:py-20 py-10" },
        react_1["default"].createElement("div", { className: "container mx-auto px-4" },
            react_1["default"].createElement("div", { className: "pb-0 sm:pb-4" },
                react_1["default"].createElement("div", { className: "flex items-center justify-center" },
                    react_1["default"].createElement("hr", { className: "flex-1 border-t border-gray mx-4 hidden sm:block" }),
                    react_1["default"].createElement("h2", { className: "sec-title text-center mb-12" }, "Featured Brands"),
                    react_1["default"].createElement("hr", { className: "flex-1 border-t border-gray mx-4 hidden sm:block" }))),
            react_1["default"].createElement("div", { className: "flex flex-wrap justify-center gap-4 mb-12 relative" }),
            react_1["default"].createElement("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-6" }, filteredBrands.map(function (brand, index) { return (react_1["default"].createElement(link_1["default"], { key: index, href: "/brand-list/" + brand.slug, 
                // target="_blank"
                rel: "noopener noreferrer", className: "brand-card relative group aspect-square overflow-hidden shadow-md bg-white cursor-pointer" },
                react_1["default"].createElement(image_1["default"], { src: brand.image, alt: brand.name, width: 300, height: 300, className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105", unoptimized: true }))); })),
            filteredBrands.length === 0 && (react_1["default"].createElement("p", { className: "text-center text-gray-500 mt-8" }, "No brands found for selected filters.")))));
}
exports["default"] = BrandListFilterWise;
