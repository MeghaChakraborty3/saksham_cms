"use client";

import React, { useEffect, useState } from "react";
import { useFormik, FormikErrors } from "formik";
import * as Yup from "yup";

import {
    fetchBannerData,
    fetchContactDetails,
    submitContactForm,
} from "@/services/contactUs.service";

/* ------------------ Types ------------------ */

interface BannerItem {
    id: number;
    title: string;
    desktopImage: string;
    mobileImage?: string | null;
    description: string;
    content: string;
}

interface FieldItem {
    label: string;
    name: string;
    placeholder: string;
    required: boolean;
    type: string;
    options?: string[] | null;
}

interface ContactFormValues {
    name: string;
    email: string;
    phone: string;
    message: string;
}

/**  render Formik errors */
const renderError = (
    error?: string | string[] | FormikErrors<any> | FormikErrors<any>[]
) => {
    if (!error) return null;
    if (typeof error === "string") return error;
    if (Array.isArray(error)) return error.join(", ");
    return String(error);
};

export default function ContactSection() {
    const [banner, setBanner] = useState<BannerItem | null>(null);
    const [fields, setFields] = useState<FieldItem[]>([]);
    const [formInfo, setFormInfo] = useState<{
        title: string;
        description: string;
    } | null>(null);
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    /* ------------------ Fetch data ------------------ */
    useEffect(() => {
        const fetchData = async () => {
            try {
                const bannerRes = await fetchBannerData(
                    "214a9f23-3589-4217-8e31-c1177980137c"
                );

                if (
                    bannerRes?.status &&
                    Array.isArray(bannerRes.singlebannerData) &&
                    bannerRes.singlebannerData.length > 0
                ) {
                    setBanner(bannerRes.singlebannerData[0]);
                }

                const contactRes = await fetchContactDetails(
                    "ebbce152-342d-4331-bf9b-5178823fb41c"
                );

                if (contactRes?.success) {
                    setFields(contactRes.fields || []);
                    setFormInfo({
                        title: contactRes.form?.title || "Get In Touch",
                        description:
                            contactRes.form?.description ||
                            "Have a question, partnership idea, or just want to say hello?",
                    });
                }
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, []);

    /* ------------------ Validation ------------------ */
    const validationSchema = Yup.object({
        name: Yup.string()
            .required("Full name is required")
            .matches(/^[A-Za-z\s]+$/, "Only letters are allowed"),
        email: Yup.string()
            .required("Email is required")
            .email("Enter a valid email"),
        phone: Yup.string()
            .required("Phone number is required")
            .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
        message: Yup.string()
            .required("Message is required")
            .min(10, "Message should be at least 10 characters"),
    });

    /* ------------------ Formik ------------------ */
    const formik = useFormik<ContactFormValues>({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            message: "",
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            setLoading(true);
            try {
                const res = await submitContactForm(
                    "ebbce152-342d-4331-bf9b-5178823fb41c",
                    values
                );

                if (res?.success) {
                    setShowPopup(true);
                    resetForm();
                    setTimeout(() => setShowPopup(false), 3000);
                }
            } catch (err) {
                console.error(err);
                alert("Something went wrong");
            } finally {
                setLoading(false);
            }
        },
    });

    /* ------------------ JSX ------------------ */
    return (
        <section className="py-20 bg-soft-gold">
            <div className="container mx-auto max-w-xl">
                <form
                    onSubmit={formik.handleSubmit}
                    className="bg-white p-8 rounded-lg shadow space-y-5"
                >
                    {/* Name */}
                    <div>
                        <input
                            name="name"
                            placeholder="Full Name"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border p-3 rounded"
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-600 text-sm">
                                {renderError(formik.errors.name)}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            name="email"
                            placeholder="Email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border p-3 rounded"
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-600 text-sm">
                                {renderError(formik.errors.email)}
                            </p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            name="phone"
                            placeholder="Phone"
                            value={formik.values.phone}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border p-3 rounded"
                        />
                        {formik.touched.phone && formik.errors.phone && (
                            <p className="text-red-600 text-sm">
                                {renderError(formik.errors.phone)}
                            </p>
                        )}
                    </div>

                    {/* Message */}
                    <div>
                        <textarea
                            name="message"
                            placeholder="Message"
                            value={formik.values.message}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border p-3 rounded"
                        />
                        {formik.touched.message && formik.errors.message && (
                            <p className="text-red-600 text-sm">
                                {renderError(formik.errors.message)}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-3 rounded cursor-pointer"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>

                {showPopup && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded text-center">
                            <h3 className="text-lg font-semibold">Submitted Successfully</h3>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
