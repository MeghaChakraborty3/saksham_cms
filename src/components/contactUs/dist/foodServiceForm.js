"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var lucide_react_1 = require("lucide-react");
function FoodServiceForm(_a) {
    var goToOptions = _a.goToOptions;
    var formik = formik_1.useFormik({
        initialValues: {
            businessNature: "",
            isChef: "",
            fs_city: "",
            outletName: "",
            outletAddress: "",
            fs_pinCode: "",
            firstName: "",
            lastName: "",
            fs_contactNumber: "",
            fs_email: "",
            fs_query: "",
            accept1: false,
            accept2: false
        },
        validationSchema: Yup.object({
            businessNature: Yup.string().required("Business nature is required"),
            isChef: Yup.string().required("Please select whether you are a chef"),
            fs_city: Yup.string().required("City is required"),
            outletName: Yup.string().required("Outlet name is required"),
            outletAddress: Yup.string().required("Outlet address is required"),
            fs_pinCode: Yup.string().required("Pin code is required"),
            firstName: Yup.string().required("First name is required"),
            lastName: Yup.string().required("Last name is required"),
            fs_contactNumber: Yup.string().required("Contact number is required"),
            fs_email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            fs_query: Yup.string().required("Query is required"),
            accept1: Yup.bool().oneOf([true], "You must accept this"),
            accept2: Yup.bool().oneOf([true], "You must accept this")
        }),
        onSubmit: function (values) {
            console.log("FSO Submit:", values);
        }
    });
    var ErrorText = function (_a) {
        var name = _a.name;
        return formik.touched[name] && formik.errors[name] ? (react_1["default"].createElement("p", { className: "text-red-500 text-sm" }, formik.errors[name])) : null;
    };
    return (react_1["default"].createElement("form", { onSubmit: formik.handleSubmit },
        react_1["default"].createElement("div", { className: "flex items-center justify-between" },
            react_1["default"].createElement("h3", { className: "text-xl font-semibold" }, "Food Service Operator Enquiry")),
        react_1["default"].createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-8 mt-4" },
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("select", { name: "businessNature", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.businessNature, className: "p-3 pl-0 border-b w-full border-gray outline-none" },
                    react_1["default"].createElement("option", { value: "", disabled: true, hidden: true }, "Nature of Business *"),
                    react_1["default"].createElement("option", { value: "hotel" }, "Hotel"),
                    react_1["default"].createElement("option", { value: "restaurant" }, "Restaurant"),
                    react_1["default"].createElement("option", { value: "cafe" }, "Cafe"),
                    react_1["default"].createElement("option", { value: "caterer" }, "Caterer")),
                react_1["default"].createElement(ErrorText, { name: "businessNature" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("select", { name: "isChef", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.isChef, className: "p-3 pl-0 border-b w-full border-gray outline-none" },
                    react_1["default"].createElement("option", { value: "", disabled: true, hidden: true }, "Are you a chef? *"),
                    react_1["default"].createElement("option", { value: "yes" }, "Yes"),
                    react_1["default"].createElement("option", { value: "no" }, "No")),
                react_1["default"].createElement(ErrorText, { name: "isChef" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "fs_city", placeholder: "City *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fs_city, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "fs_city" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "outletName", placeholder: "Outlet Name *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.outletName, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "outletName" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "outletAddress", placeholder: "Outlet Address *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.outletAddress, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "outletAddress" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "fs_pinCode", placeholder: "Pin Code *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fs_pinCode, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "fs_pinCode" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "firstName", placeholder: "Your First Name *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.firstName, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "firstName" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "lastName", placeholder: "Your Last Name *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.lastName, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "lastName" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "fs_contactNumber", placeholder: "Contact Number *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fs_contactNumber, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "fs_contactNumber" })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("input", { name: "fs_email", type: "email", placeholder: "Email ID *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fs_email, className: "p-3 pl-0 border-b w-full border-gray outline-none" }),
                react_1["default"].createElement(ErrorText, { name: "fs_email" })),
            react_1["default"].createElement("div", { className: "md:col-span-2" },
                react_1["default"].createElement("textarea", { name: "fs_query", rows: 4, placeholder: "Query *", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fs_query, className: "p-3 pl-0 border-b w-full border-gray outline-none " }),
                react_1["default"].createElement(ErrorText, { name: "fs_query" })),
            react_1["default"].createElement("div", { className: "md:col-span-2 mt-4 space-y-4" },
                react_1["default"].createElement("div", { className: "flex items-center gap-3" },
                    react_1["default"].createElement("input", { type: "checkbox", name: "accept1", checked: formik.values.accept1, onChange: formik.handleChange, onBlur: formik.handleBlur, className: "w-5 h-5 cursor-pointer border-2 border-primary" }),
                    react_1["default"].createElement("label", { className: "text-base font-semibold" },
                        "I HAVE READ AND ACCEPT ",
                        react_1["default"].createElement("span", { className: "text-secondary" }, "*"))),
                react_1["default"].createElement(ErrorText, { name: "accept1" }))),
        react_1["default"].createElement("div", { className: "flex items-center justify-between pt-4" },
            react_1["default"].createElement("button", { type: "button", onClick: goToOptions, className: "inline-flex items-center gap-2 text-primary cursor-pointer" },
                react_1["default"].createElement(lucide_react_1.ArrowLeft, { size: 18 }),
                " Previous"),
            react_1["default"].createElement("button", { type: "submit", className: "py-2 px-8 text-white bg-secondary rounded-full cursor-pointer" }, "Submit"))));
}
exports["default"] = FoodServiceForm;
