"use client";
"use strict";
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
exports.__esModule = true;
exports.revalidate = exports.dynamic = void 0;
var react_1 = require("react");
var beverage_service_1 = require("@/services/beverage.service");
var formik_1 = require("formik");
var Yup = require("yup");
exports.dynamic = "force-dynamic";
exports.revalidate = 0;
function TestingSession(_a) {
    var _this = this;
    var uid = _a.uid;
    var _b = react_1.useState([]), fields = _b[0], setFields = _b[1];
    var _c = react_1.useState({}), formInfo = _c[0], setFormInfo = _c[1];
    var _d = react_1.useState(false), loading = _d[0], setLoading = _d[1];
    var _e = react_1.useState(false), showPopup = _e[0], setShowPopup = _e[1];
    react_1.useEffect(function () {
        var getFormFields = function () { return __awaiter(_this, void 0, void 0, function () {
            var response, error_1;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, beverage_service_1.fetchTestingSessionDetails(uid)];
                    case 1:
                        response = _c.sent();
                        setFields((response === null || response === void 0 ? void 0 : response.fields) || []);
                        setFormInfo({
                            title: (_a = response === null || response === void 0 ? void 0 : response.form) === null || _a === void 0 ? void 0 : _a.title,
                            description: (_b = response === null || response === void 0 ? void 0 : response.form) === null || _b === void 0 ? void 0 : _b.description
                        });
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _c.sent();
                        console.error("Error fetching form fields:", error_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        getFormFields();
    }, [uid]);
    if (!fields.length)
        return null;
    var validationSchema = Yup.object(fields.reduce(function (schema, field) {
        var validator = Yup.string();
        if (field.required)
            validator = validator.required(field.label + " is required");
        schema[field.name] = validator;
        return schema;
    }, {}));
    var initialValues = fields.reduce(function (acc, field) {
        acc[field.name] = "";
        return acc;
    }, {});
    // const handleSubmit = async (values: Record<string, any>) => {
    //   console.log("📤 FINAL FORM PAYLOAD:", values);
    //   setLoading(true);
    //   try {
    //     const response = await submitTestingSessionDetails(uid, values);
    //     setShowPopup(true);
    //     setTimeout(() => setShowPopup(false), 3000);
    //   } catch (error) {
    //     console.error("Submit error:", error);
    //     alert("Failed to submit form");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    var handleSubmit = function (values, _a) {
        var resetForm = _a.resetForm;
        return __awaiter(_this, void 0, void 0, function () {
            var error_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        console.log("FINAL FORM PAYLOAD:", values);
                        setLoading(true);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, beverage_service_1.submitTestingSessionDetails(uid, values)];
                    case 2:
                        _b.sent();
                        setShowPopup(true);
                        resetForm();
                        setTimeout(function () { return setShowPopup(false); }, 3000);
                        return [3 /*break*/, 5];
                    case 3:
                        error_2 = _b.sent();
                        console.error("Submit error:", error_2);
                        alert("Failed to submit form");
                        return [3 /*break*/, 5];
                    case 4:
                        setLoading(false);
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    var renderField = function (f) {
        var _a;
        if (f.type === "select") {
            var options = ((_a = f.options) === null || _a === void 0 ? void 0 : _a.optionFields) || [];
            return (react_1["default"].createElement(formik_1.Field, { as: "select", id: f.name, name: f.name, className: "w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:text-lg! focus:outline-none" },
                react_1["default"].createElement("option", { value: "", disabled: true },
                    "Select ",
                    f.label),
                options.map(function (opt) { return (react_1["default"].createElement("option", { key: opt.value, value: opt.value }, opt.label)); })));
        }
        if (f.type === "textarea") {
            return (react_1["default"].createElement(formik_1.Field, { as: "textarea", id: f.name, name: f.name, placeholder: f.placeholder || f.label, className: "w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:text-lg! focus:outline-none resize-none" }));
        }
        return (react_1["default"].createElement(formik_1.Field, { type: f.type || "text", id: f.name, name: f.name, placeholder: f.placeholder || f.label, className: "w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:text-lg! focus:outline-none" }));
    };
    /* -------------------- Dynamic Row Logic -------------------- */
    var renderRows = function () {
        var rows = [];
        var start = 0;
        var layout = [1, 2, 3, 1]; // your existing row layout
        for (var _i = 0, layout_1 = layout; _i < layout_1.length; _i++) {
            var count = layout_1[_i];
            var rowFields = fields.slice(start, start + count);
            start += count;
            if (!rowFields.length)
                continue;
            var gridClass = count === 1
                ? "grid-cols-1"
                : count === 2
                    ? "grid-cols-1 md:grid-cols-2 gap-14"
                    : count === 3
                        ? "grid-cols-1 lg:grid-cols-3 gap-14"
                        : "grid-cols-1";
            rows.push(react_1["default"].createElement("div", { className: "grid " + gridClass + " gap-14", key: start }, rowFields.map(function (f) { return (react_1["default"].createElement("div", { key: f.name },
                react_1["default"].createElement("label", { htmlFor: f.name, className: "sr-only" }, f.label),
                renderField(f),
                react_1["default"].createElement(formik_1.ErrorMessage, { name: f.name, component: "div", className: "text-red-500 text-sm mt-1" }))); })));
        }
        return rows;
    };
    return (react_1["default"].createElement("section", { className: "md:py-20 py-10 bg-white" },
        react_1["default"].createElement("div", { className: "container" },
            react_1["default"].createElement("div", { className: "pb-8 md:pb-12" },
                react_1["default"].createElement("h2", { className: "sec-title" }, (formInfo === null || formInfo === void 0 ? void 0 : formInfo.title) || "Book A Tasting Session")),
            react_1["default"].createElement("div", { className: "bg-gray-bg rounded-lg py-6 md:py-10 md:px-8 px-4" },
                react_1["default"].createElement(formik_1.Formik, { initialValues: initialValues, validationSchema: validationSchema, onSubmit: handleSubmit }, function () { return (react_1["default"].createElement(formik_1.Form, { className: "space-y-4 md:space-y-10" },
                    renderRows(),
                    react_1["default"].createElement("div", { className: "mx-auto max-w-100 md:pt-10" },
                        react_1["default"].createElement("button", { type: "submit", disabled: loading, className: "text-base 4xl:text-lg! w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md", style: {
                                boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px"
                            } }, loading ? "Submitting..." : "Submit")))); }))),
        showPopup && (react_1["default"].createElement("div", { className: "fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/30 z-50" },
            react_1["default"].createElement("div", { className: "bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-100 text-center" },
                react_1["default"].createElement("div", { className: "text-green-500 text-5xl mb-4" }, "\u2713"),
                react_1["default"].createElement("h3", { className: "text-xl font-semibold mb-2" }, "Form Submitted Successfully!"),
                react_1["default"].createElement("p", { className: "text-gray-600 text-sm" }, "Thank you for joining our Tasting Session."))))));
}
exports["default"] = TestingSession;
