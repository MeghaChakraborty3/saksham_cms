"use client";
import React, { useEffect, useState } from "react";
import {
    fetchDistributorNetworkDetails,
    submitDistributorNetwork,
} from "@/services/distributor.service";

import { Formik, Form, Field as FormikField, ErrorMessage } from "formik";
import * as Yup from "yup";


interface Field {
    label: string;
    name: string;
    type: string;
    placeholder?: string;
    required?: boolean;
    options?: any;
}

export default function DistributorNetwork({ uid }: { uid: string }) {
    const [fields, setFields] = useState<Field[]>([]);
    const [formInfo, setFormInfo] = useState<{ title?: string; description?: string }>({});
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // 🔹 Fetch form fields
    useEffect(() => {
        const getFormFields = async () => {
            try {
                const response = await fetchDistributorNetworkDetails(uid);
                setFields(response?.fields || []);
                setFormInfo({
                    title: response?.form?.title,
                    description: response?.form?.description,
                });
            } catch (error) {
                console.error("Error fetching distributor form fields:", error);
                alert("Failed to load form fields");
            }
        };
        getFormFields();
    }, [uid]);

    if (!fields.length) return null;

    //  Build dynamic validation schema
    const validationSchema = Yup.object(
        fields.reduce((acc, field) => {
            if (field.required) {
                if (field.type === "email") {
                    acc[field.name] = Yup.string()
                        .required(`${field.label} is required`)
                        .matches(
                            /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                            `${field.label} must be a valid Gmail (e.g., admin@gmail.com)`
                        );
                } else if (field.type === "tel" || field.name === "phone") {
                    acc[field.name] = Yup.string()
                        .matches(/^[0-9]{10}$/, `${field.label} must be 10 digits`)
                        .required(`${field.label} is required`);
                } else {
                    acc[field.name] = Yup.string().required(`${field.label} is required`);
                }
            }
            return acc;
        }, {} as Record<string, any>)
    );


    const initialValues = fields.reduce((acc, field) => {
        acc[field.name] = "";
        return acc;
    }, {} as Record<string, any>);

    const handleSubmit = async (values: Record<string, any>, resetForm: () => void) => {
        setLoading(true);
        try {
            await submitDistributorNetwork(uid, values);
            resetForm();
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
        } catch (error) {
            console.error("Error submitting distributor form:", error);
            alert("Failed to submit form");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-10 md:py-20">
            <div className="container">
                <div className="text-center pb-8 md:pb-12">
                    <h2 className="sec-title">{formInfo.title || "Join Our Distribution Network"}</h2>
                    <p className="sec-details">
                        {formInfo.description ||
                            "Fill out the form below to apply as a Saksham distributor and grow with us."}
                    </p>
                </div>

                <div className="bg-gray-bg rounded-lg p-4 sm:p-6 md:p-8 shadow-sm">
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={(values: Record<string, any>, { resetForm }: any) => handleSubmit(values, resetForm)}
                    >
                        {({ isSubmitting }) => (
                            <Form
                                aria-label="Join distribution network form"
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8"
                            >
                                {fields.map((field) => {
                                    const { name, type, placeholder, label, required } = field;

                                    // Textarea
                                    if (type === "textarea") {
                                        return (
                                            <span key={name} className="col-span-1 md:col-span-2">
                                                <FormikField
                                                    as="textarea"
                                                    id={name}
                                                    name={name}
                                                    placeholder={placeholder || label}
                                                    className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none min-h-[110px] resize-y transition"
                                                />
                                                <ErrorMessage
                                                    name={name}
                                                    component="div"
                                                    className="text-red-500 text-sm mt-1"
                                                />
                                            </span>
                                        );
                                    }

                                    // Layout control
                                    let colClass = "col-span-1 md:col-span-2";
                                    if (name === "email" || name === "phone") colClass = "md:col-span-1";
                                    if (name === "city" || name === "outletName" || name === "business")
                                        colClass = "md:col-span-1";

                                    return (
                                        <span key={name} className={colClass}>
                                            <FormikField
                                                type={type}
                                                id={name}
                                                name={name}
                                                placeholder={placeholder || label}
                                                className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition"
                                            />
                                            <ErrorMessage
                                                name={name}
                                                component="div"
                                                className="text-red-500 text-sm mt-1"
                                            />
                                        </span>
                                    );
                                })}

                                {/* Submit button */}
                                <div className="col-span-1 md:col-span-2 flex justify-center">
                                    <button
                                        type="submit"
                                        disabled={loading || isSubmitting}
                                        className={`w-full sm:w-72 md:w-80 lg:w-96 bg-btn text-white text-base font-medium px-6 py-3 rounded-md shadow-md hover:shadow-lg transition transform ${loading || isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                            }`}
                                    >
                                        {loading || isSubmitting ? "Submitting..." : "Reserve My Spot"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>

            {/* Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/30 z-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-[400px] text-center">
                        <div className="text-green-500 text-5xl mb-4">✓</div>
                        <h3 className="text-xl font-semibold mb-2">Form Submitted Successfully!</h3>
                        <p className="text-darkgary text-sm">
                            Thank you for joining our distributor network.
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
