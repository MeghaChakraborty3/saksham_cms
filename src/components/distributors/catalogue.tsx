"use client";

import React, { useState } from "react";

interface FieldItem {
    label: string;
    name: string;
    type: string;
    placeholder?: string;
    required?: boolean;
}

interface CatalogueData {
    uid: string; // ✅ changed from id → uid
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
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        const formData = new FormData(e.currentTarget);
        formData.append("uid", String(data.uid));

        // console.log("🟡 Submitting Catalogue Form...");
        // console.log("Form UID:", data.uid);

        // console.log("📦 FormData entries being submitted:");
        // for (const [key, value] of formData.entries()) {
        //     console.log(`${key}:`, value);
        // }

        try {
            const res = await action(formData);
            console.log("🟢 Response from server action:", res);
            setMessage(res.message);
            alert("form submitted successfully")
        } catch (error) {
            console.error("🔴 Error submitting form:", error);
            setMessage("Something went wrong.");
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
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {data.fields.map((field) => (
                                    <div key={field.name}>
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            placeholder={field.placeholder || ""}
                                            required={field.required}
                                            className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-300 bg-white"
                                        />
                                    </div>
                                ))}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded py-3 font-medium text-white bg-btn hover:shadow-md transition"
                                    style={{
                                        boxShadow: "0 4px 8px rgba(201,139,43,0.18)",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    {loading ? "Submitting..." : "Submit"}
                                </button>

                                {message && (
                                    <p className="text-center text-sm mt-4 text-gray-700">
                                        {message}
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
