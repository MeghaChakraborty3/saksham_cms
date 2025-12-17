"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ArrowLeft } from "lucide-react";

/* ----------------------------------
   1. Form Values Type
----------------------------------- */
type DistributorFormValues = {
    firstName: string;
    lastName: string;
    city: string;
    address: string;
    pinCode: string;
    contactNumber: string;
    email: string;
    companyName: string;
    industry: string;
    annualTurnover: string;
    existingBrands: string;
    territoryCovered: string;
    query: string;
    accept1: boolean;
    accept2: boolean;
};

type Props = {
    goBack: () => void;
};

export default function DistributorContactForm({ goBack }: Props) {
    /* ----------------------------------
       2. Formik Setup
    ----------------------------------- */
    const formik = useFormik<DistributorFormValues>({
        initialValues: {
            firstName: "",
            lastName: "",
            city: "",
            address: "",
            pinCode: "",
            contactNumber: "",
            email: "",
            companyName: "",
            industry: "",
            annualTurnover: "",
            existingBrands: "",
            territoryCovered: "",
            query: "",
            accept1: false,
            accept2: false,
        },

        validationSchema: Yup.object({
            firstName: Yup.string().required("First name is required"),
            lastName: Yup.string().required("Last name is required"),
            city: Yup.string().required("City is required"),
            address: Yup.string().required("Address is required"),
            pinCode: Yup.string().required("Pin code is required"),
            contactNumber: Yup.string().required("Contact number is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            companyName: Yup.string().required("Company name is required"),
            industry: Yup.string().required("Industry is required"),
            annualTurnover: Yup.string().required("Annual turnover is required"),
            existingBrands: Yup.string().required("Existing brand is required"),
            territoryCovered: Yup.string().required("Territory covered is required"),
            query: Yup.string().required("Query is required"),
            accept1: Yup.boolean().oneOf([true], "You must accept this"),
            accept2: Yup.boolean().oneOf([true], "You must accept this"),
        }),

        onSubmit(values) {
            console.log("Distributor Form Submitted:", values);
        },
    });

    /* ----------------------------------
       3. Error Component (FIXED)
    ----------------------------------- */
    type ErrorTextProps = {
        name: keyof DistributorFormValues;
    };

    const ErrorText = ({ name }: ErrorTextProps) => {
        const touched = formik.touched[name];
        const error = formik.errors[name];

        return touched && error ? (
            <p className="text-red-500 text-sm">{error}</p>
        ) : null;
    };

    /* ----------------------------------
       4. JSX
    ----------------------------------- */
    return (
        <form onSubmit={formik.handleSubmit} className="space-y-6">
            <h3 className="text-xl md:text-22 4xl:!text-2xl font-semibold">
                Distributor Enquiry
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {[
                    { name: "firstName", label: "First Name *" },
                    { name: "lastName", label: "Last Name *" },
                    { name: "city", label: "City *" },
                    { name: "address", label: "Address *" },
                    { name: "pinCode", label: "Pin Code *" },
                    { name: "contactNumber", label: "Contact Number *" },
                    { name: "email", label: "Email ID *", type: "email" },
                    { name: "companyName", label: "Company Name *" },
                    { name: "industry", label: "Industry *" },
                    { name: "annualTurnover", label: "Annual Turnover *" },
                    { name: "existingBrands", label: "Existing Brands Distributed *" },
                    { name: "territoryCovered", label: "Territory Covered *" },
                ].map(({ name, label, type = "text" }) => (
                    <div key={name}>
                        <input
                            type={type}
                            name={name}
                            placeholder={label}
                            value={formik.values[name as keyof DistributorFormValues] as string}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="p-3 pl-0 border-b border-gray outline-none w-full"
                        />
                        <ErrorText name={name as keyof DistributorFormValues} />
                    </div>
                ))}

                {/* Query */}
                <div className="md:col-span-2">
                    <textarea
                        name="query"
                        rows={4}
                        placeholder="Query *"
                        value={formik.values.query}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className="p-3 pl-0 border-b border-gray outline-none w-full"
                    />
                    <ErrorText name="query" />
                </div>

                {/* Accept Checkboxes */}
                <div className="md:col-span-2 space-y-3">
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="accept1"
                            checked={formik.values.accept1}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                        />
                        <label>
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
                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                        />
                        <label>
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
                    onClick={goBack}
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
