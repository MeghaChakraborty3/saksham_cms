"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ArrowLeft } from "lucide-react";

export default function FoodServiceForm({ goToOptions }: any) {
    const formik = useFormik({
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
            accept2: false,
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
            accept2: Yup.bool().oneOf([true], "You must accept this"),
        }),

        onSubmit(values) {
            console.log("FSO Submit:", values);
        },
    });

    const ErrorText = ({ name }: any) =>
        formik.touched[name] && formik.errors[name] ? (
            <p className="text-red-500 text-sm">{formik.errors[name]}</p>
        ) : null;

    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Food Service Operator Enquiry</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-8 mt-4">
                {/* Business Nature */}
                <div>
                    <select
                        name="businessNature"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.businessNature}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    >
                        <option value="" disabled hidden>
                            Nature of Business *
                        </option>
                        <option value="hotel">Hotel</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="cafe">Cafe</option>
                        <option value="caterer">Caterer</option>
                    </select>
                    <ErrorText name="businessNature" />
                </div>

                {/* Are you a chef? */}
                <div>
                    <select
                        name="isChef"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.isChef}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    >
                        <option value="" disabled hidden>
                            Are you a chef? *
                        </option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                    </select>
                    <ErrorText name="isChef" />
                </div>

                {/* City */}
                <div>
                    <input
                        name="fs_city"
                        placeholder="City *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.fs_city}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="fs_city" />
                </div>

                {/* Outlet Name */}
                <div>
                    <input
                        name="outletName"
                        placeholder="Outlet Name *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.outletName}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="outletName" />
                </div>

                {/* Outlet Address */}
                <div>
                    <input
                        name="outletAddress"
                        placeholder="Outlet Address *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.outletAddress}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="outletAddress" />
                </div>

                {/* Pin Code */}
                <div>
                    <input
                        name="fs_pinCode"
                        placeholder="Pin Code *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.fs_pinCode}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="fs_pinCode" />
                </div>

                {/* First Name */}
                <div>
                    <input
                        name="firstName"
                        placeholder="Your First Name *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.firstName}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="firstName" />
                </div>

                {/* Last Name */}
                <div>
                    <input
                        name="lastName"
                        placeholder="Your Last Name *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.lastName}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="lastName" />
                </div>

                {/* Contact Number */}
                <div>
                    <input
                        name="fs_contactNumber"
                        placeholder="Contact Number *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.fs_contactNumber}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="fs_contactNumber" />
                </div>

                {/* Email */}
                <div>
                    <input
                        name="fs_email"
                        type="email"
                        placeholder="Email ID *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.fs_email}
                        className="p-3 pl-0 border-b border-gray outline-none"
                    />
                    <ErrorText name="fs_email" />
                </div>

                {/* Query */}
                <div className="md:col-span-2">
                    <textarea
                        name="fs_query"
                        rows={4}
                        placeholder="Query *"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.fs_query}
                        className="p-3 pl-0 border-b border-gray outline-none w-full"
                    />
                    <ErrorText name="fs_query" />
                </div>

                {/* Checkboxes */}
                <div className="md:col-span-2 mt-4 space-y-4">
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="accept1"
                            checked={formik.values.accept1}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-5 h-5 cursor-pointer border-2 border-primary"
                        />
                        <label className="text-base font-semibold">
                            I HAVE READ AND ACCEPT <span className="text-secondary">*</span>
                        </label>
                    </div>
                    <ErrorText name="accept1" />

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="accept2"
                            checked={formik.values.accept2}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-5 h-5 cursor-pointer border-2 border-primary"
                        />
                        <label className="text-base font-semibold">
                            I HAVE READ AND ACCEPT <span className="text-secondary">*</span>
                        </label>
                    </div>
                    <ErrorText name="accept2" />
                </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between pt-4">
                <button
                    type="button"
                    onClick={goToOptions}
                    className="inline-flex items-center gap-2 text-primary cursor-pointer"
                >
                    <ArrowLeft size={18} /> Previous
                </button>

                <button
                    type="submit"
                    className="py-2 px-8 text-white bg-secondary rounded-full"
                >
                    Submit
                </button>
            </div>
        </form>
    );
}
