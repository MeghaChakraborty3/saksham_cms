"use client";
import React, { useEffect, useState } from "react";
import { fetchTestingSessionDetails, submitTestingSessionDetails } from "@/services/beverage.service";
import { Formik, Form, Field as FormikField, ErrorMessage } from "formik";
import * as Yup from "yup";

interface Field {
    label: string;
    name: string;
    type: string;
    placeholder?: string;
    required?: boolean;
}

export default function TestingSession({ uid }: { uid: string }) {
    const [fields, setFields] = useState<Field[]>([]);
    const [formInfo, setFormInfo] = useState<{ title?: string; description?: string }>({});
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const getFormFields = async () => {
            try {
                const response = await fetchTestingSessionDetails(uid);
                setFields(response?.fields || []);
                setFormInfo({
                    title: response?.form?.title,
                    description: response?.form?.description,
                });
            } catch (error) {
                console.error("Error fetching form fields:", error);
            }
        };
        getFormFields();
    }, [uid]);

    if (!fields.length) return null;

    const getField = (name: string) => fields.find((f) => f.name === name);

    // Build validation schema
    const validationSchema = Yup.object({
        name: Yup.string().required("Full name is required"),
        email: Yup.string()
            .required("Email is required")
            .matches(
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/,
                "Enter a valid email (e.g., admin@gmail.com)"
            ),
        phone: Yup.string()
            .required("Phone number is required")
            .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
        outletName: Yup.string().required("Outlet name is required"),
        date: Yup.string().required("Date is required"),
        time: Yup.string().required("Time is required"),
        message: getField("message")?.required
            ? Yup.string().required("Message is required")
            : Yup.string(),
    });

    const initialValues = fields.reduce((acc, field) => {
        acc[field.name] = "";
        return acc;
    }, {} as Record<string, any>);

    const handleSubmit = async (values: Record<string, any>) => {
        setLoading(true);
        try {
            await submitTestingSessionDetails(uid, values);
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to submit form");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="md:py-20 py-10 bg-white">
            <div className="container">
                <div className="pb-8 md:pb-12">
                    <h2 className="sec-title">{formInfo?.title || "Book A Tasting Session"}</h2>
                </div>

                <div className="bg-gray-bg rounded-lg py-6 md:py-10 md:px-8 px-4">
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-4 md:space-y-10">
                                {/* 🔹 Name */}
                                {getField("name") && (
                                    <div>
                                        <label htmlFor="name" className="sr-only">
                                            {getField("name")?.label}
                                        </label>
                                        <FormikField
                                            id="name"
                                            name="name"
                                            placeholder={getField("name")?.placeholder || "Enter Name"}
                                            className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                                        />
                                        <ErrorMessage
                                            name="name"
                                            component="div"
                                            className="text-red-500 text-sm mt-1"
                                        />
                                    </div>
                                )}

                                {/* 🔹 Email + Phone */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                                    {["email", "phone"].map((field) => {
                                        const f = getField(field);
                                        if (!f) return null;
                                        return (
                                            <div key={f.name}>
                                                <label htmlFor={f.name} className="sr-only">
                                                    {f.label}
                                                </label>
                                                <FormikField
                                                    type={f.type || "text"}
                                                    id={f.name}
                                                    name={f.name}
                                                    placeholder={f.placeholder}
                                                    className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                                                />
                                                <ErrorMessage
                                                    name={f.name}
                                                    component="div"
                                                    className="text-red-500 text-sm mt-1"
                                                />
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* 🔹 Business / Date / Time */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
                                    {["outletName", "date", "time"].map((field) => {
                                        const f = getField(field);
                                        if (!f) return null;
                                        return (
                                            <div key={f.name}>
                                                <label htmlFor={f.name} className="sr-only">
                                                    {f.label}
                                                </label>
                                                <FormikField
                                                    type={f.type || "text"}
                                                    id={f.name}
                                                    name={f.name}
                                                    placeholder={f.placeholder}
                                                    className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                                                />
                                                <ErrorMessage
                                                    name={f.name}
                                                    component="div"
                                                    className="text-red-500 text-sm mt-1"
                                                />
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* 🔹 Notes */}
                                {getField("message") && (
                                    <div>
                                        <label htmlFor="message" className="sr-only">
                                            {getField("message")?.label}
                                        </label>
                                        <FormikField
                                            as="textarea"
                                            id="message"
                                            name="message"
                                            placeholder={getField("message")?.placeholder || "Type here"}
                                            className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none resize-none"
                                        />
                                        <ErrorMessage
                                            name="message"
                                            component="div"
                                            className="text-red-500 text-sm mt-1"
                                        />
                                    </div>
                                )}

                                {/* 🔹 Submit Button */}
                                <div className="mx-auto max-w-100 md:pt-10">
                                    <button
                                        type="submit"
                                        disabled={loading || isSubmitting}
                                        className="text-base 4xl:!text-lg w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md"
                                        style={{ boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px" }}
                                    >
                                        {loading || isSubmitting ? "Submitting..." : "Submit"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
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
                            Thank you for joining our Tasting Session.
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
