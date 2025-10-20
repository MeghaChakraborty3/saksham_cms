"use client";

import React, { useState } from "react";
import { Formik, Form, Field as FormikField, ErrorMessage } from "formik";
import * as Yup from "yup";

interface FieldItem {
    label: string;
    name: string;
    type: string;
    placeholder?: string;
    required?: boolean;
}

interface CatalogueData {
    uid: string;
    title: string;
    description: string;
    fields: FieldItem[];
}

interface Props {
    data: CatalogueData;
    action: (formData: FormData) => Promise<{ success: boolean; message: string }>;
}

export default function OurCatalogue({ data, action }: Props) {
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // Dynamically build Yup validation schema
    const validationSchema = Yup.object(
        data.fields.reduce((acc, field) => {
            if (field.required) {
                if (field.type === "email") {
                    acc[field.name] = Yup.string()
                        .email("Enter a valid email (e.g., admin@gmail.com)")
                        .matches(
                            /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                            `${field.label} must be a valid Gmail (e.g., admin@gmail.com)`
                        )
                        .required(`${field.label} is required`);
                } else if (field.type === "tel") {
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

    const initialValues = data.fields.reduce((acc, field) => {
        acc[field.name] = "";
        return acc;
    }, {} as Record<string, any>);

    const handleSubmit = async (values: Record<string, any>, resetForm: () => void) => {
        setLoading(true);
        try {
            const formData = new FormData();
            Object.entries(values).forEach(([key, value]) => {
                formData.append(key, value as string);
            });
            formData.append("uid", String(data.uid));

            const res = await action(formData);
            if (res.success) {
                resetForm();
                setShowPopup(true);
                setTimeout(() => setShowPopup(false), 3000);
            } else {
                alert(res.message);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-10 md:py-20">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left Text Section */}
                    <div>
                        <h2 className="sec-title">{data.title}</h2>
                        <p
                            className="sec-details"
                            dangerouslySetInnerHTML={{ __html: data.description }}
                        />
                    </div>

                    {/* Right Form Section */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="w-full max-w-lg rounded-md p-6 bg-gray-100">
                            <Formik
                                initialValues={initialValues}
                                validationSchema={validationSchema}
                                onSubmit={(values: Record<string, any>, { resetForm }: any) =>
                                    handleSubmit(values, resetForm)
                                }
                            >
                                {({ isSubmitting }) => (
                                    <Form className="space-y-6">
                                        {data.fields.map((field) => (
                                            <div key={field.name}>
                                                <FormikField
                                                    type={field.type}
                                                    name={field.name}
                                                    placeholder={field.placeholder || ""}
                                                    className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-300 bg-white"
                                                />
                                                <ErrorMessage
                                                    name={field.name}
                                                    component="div"
                                                    className="text-red-500 text-sm mt-1"
                                                />
                                            </div>
                                        ))}

                                        <button
                                            type="submit"
                                            disabled={loading || isSubmitting}
                                            className="w-full rounded py-3 font-medium text-white bg-btn hover:shadow-md transition"
                                            style={{
                                                boxShadow: "0 4px 8px rgba(201,139,43,0.18)",
                                                opacity: loading ? 0.7 : 1,
                                            }}
                                        >
                                            {loading || isSubmitting ? "Submitting..." : "Submit"}
                                        </button>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </div>
                </div>
            </div>

            {/* 🔹 Success Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/30 z-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-[400px] text-center">
                        <div className="text-green-500 text-5xl mb-4">✓</div>
                        <h3 className="text-xl font-semibold mb-2">
                            Form Submitted Successfully!
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Thank you for your interest in our catalogue.
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
