"use client";

import React, { useEffect, useState } from "react";
import {
    fetchCatalogueDetails,
    submitCatalogue,
} from "@/services/distributor.service";

interface FieldItem {
    label: string;
    name: string;
    type: string;
    placeholder?: string;
    required?: boolean;
    options?: any;
}

interface CatalogueData {
    id: number;
    title: string;
    description: string;
    fields: FieldItem[];
}

export default function OurCatalogue({ uid }: { uid: string }) {
    const [catalogue, setCatalogue] = useState<CatalogueData | null>(null);
    const [formValues, setFormValues] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    // 🔹 Fetch dynamic data
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await fetchCatalogueDetails(uid);
                console.log("Catalogue Response:", response);

                if (response?.success && response?.form) {
                    setCatalogue({
                        id: response.form.id,
                        title: response.form.title,
                        description: response.form.description,
                        fields: response.fields || [],
                    });

                    // Initialize form values
                    const initialValues: Record<string, string> = {};
                    response.fields?.forEach((f: FieldItem) => {
                        initialValues[f.name] = "";
                    });
                    setFormValues(initialValues);
                }
            } catch (error) {
                console.error("Error fetching catalogue data:", error);
            }
        };
        getData();
    }, [uid]);

    // 🔹 Handle field change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormValues({
            ...formValues,
            [e.target.name]: e.target.value,
        });
    };

    // 🔹 Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await submitCatalogue(uid, formValues);
            console.log("Form submitted:", res);
            alert("Form submitted successfully!");
        } catch (error) {
            console.error("Error submitting form:", error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <section className="py-10 md:py-20">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left: Text */}
                    <div className="flex flex-col justify-center">
                        <h2 className="sec-title">
                            {catalogue?.title}
                        </h2>
                        <p
                            className="sec-details"
                            dangerouslySetInnerHTML={{
                                __html:
                                    catalogue?.description ||
                                    "Registered distributors can log in to download the latest Saksham product catalogue, updated with our premium brands and SKUs.",
                            }}
                        />
                    </div>

                    {/* Right: Login card */}
                    <div className="flex justify-center lg:justify-end">
                        <div
                            className="w-full max-w-lg rounded-md p-6"
                            style={{ background: "#f3f3f3" }}
                        >
                            <form className="space-y-4 md:space-y-8" onSubmit={handleSubmit}>
                                {catalogue?.fields?.length
                                    ? catalogue.fields.map((field) => (
                                        <div key={field.name}>
                                            <input
                                                type={field.type === "text" ? "text" : field.type}
                                                name={field.name}
                                                placeholder={field.placeholder || ""}
                                                required={field.required}
                                                value={formValues[field.name] || ""}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-300"
                                                style={{ background: "#ffffff" }}
                                            />
                                        </div>
                                    ))
                                    : // Default fallback (in case fields missing)
                                    <>
                                        <div>
                                            <input
                                                type="email"
                                                placeholder="Enter Email"
                                                required
                                                name="email"
                                                value={formValues.email || ""}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-300"
                                                style={{ background: "#ffffff" }}
                                            />
                                        </div>

                                        <div>
                                            <input
                                                type="password"
                                                placeholder="Password"
                                                required
                                                name="password"
                                                value={formValues.password || ""}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-btn"
                                                style={{ background: "#ffffff" }}
                                            />
                                        </div>
                                    </>}

                                <div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full rounded py-3 font-medium text-white hover:shadow-md transition bg-btn cursor-pointer"
                                        style={{
                                            boxShadow: "0 4px 8px rgba(201,139,43,0.18)",
                                            opacity: loading ? 0.7 : 1,
                                        }}
                                    >
                                        {loading ? "Logging in..." : "Login"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
