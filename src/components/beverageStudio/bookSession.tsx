"use client";
import React, { useEffect, useState } from "react";
import { fetchTestingSessionDetails, submitTestingSessionDetails } from "@/services/beverage.service";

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
    const [formData, setFormData] = useState<Record<string, any>>({});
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

    const getField = (name: string) => fields.find((f) => f.name === name);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await submitTestingSessionDetails(uid, formData);
            setFormData({});
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to submit form");
        } finally {
            setLoading(false);
        }
    };

    if (!fields.length) return null;

    return (
        <section className="md:py-20 py-10 bg-white">
            <div className="container">
                <div className="pb-8 md:pb-12">
                    <h2 className="sec-title">{formInfo?.title || "Book A Tasting Session"}</h2>
                </div>

                <div className="bg-gray-bg rounded-lg py-6 md:py-10 md:px-8 px-4">
                    <form className="space-y-4 md:space-y-10" onSubmit={handleSubmit}>
                        {/* 🔹 Name */}
                        {getField("name") && (
                            <div>
                                <label htmlFor="name" className="sr-only">
                                    {getField("name")?.label}
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    placeholder={getField("name")?.placeholder || "Enter Name"}
                                    value={formData.name || ""}
                                    onChange={handleChange}
                                    required={getField("name")?.required}
                                    className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                                />
                            </div>
                        )}

                        {/* 🔹 Email + Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                            {["email", "phone"].map((field) => {
                                const f = getField(field);
                                return (
                                    f && (
                                        <div key={f.name}>
                                            <label htmlFor={f.name} className="sr-only">
                                                {f.label}
                                            </label>
                                            <input
                                                id={f.name}
                                                name={f.name}
                                                placeholder={f.placeholder}
                                                type={f.type || "text"}
                                                value={formData[f.name] || ""}
                                                onChange={handleChange}
                                                required={f.required}
                                                className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                                            />
                                        </div>
                                    )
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
                                        <input
                                            id={f.name}
                                            name={f.name}
                                            placeholder={f.placeholder}
                                            type={f.type || "text"}
                                            value={formData[f.name] || ""}
                                            onChange={handleChange}
                                            required={f.required}
                                            className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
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
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder={getField("message")?.placeholder || "Type here"}
                                    value={formData.message || ""}
                                    onChange={handleChange}
                                    required={getField("message")?.required}
                                    className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none resize-none"
                                />
                            </div>
                        )}

                        {/* 🔹 Submit Button */}
                        <div className="mx-auto max-w-100 md:pt-10">
                            <button
                                type="submit"
                                disabled={loading}
                                className="text-base 4xl:!text-lg w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md"
                                style={{ boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px" }}
                            >
                                {loading ? "Submitting..." : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div> {showPopup && (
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
