"use client";
import React, { useEffect, useState } from "react";
import {
    fetchDistributorNetworkDetails,
    submitDistributorNetwork,
} from "@/services/distributor.service";

type DistributorFormData = Record<string, string | number>;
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
    const [formData, setFormData] = useState<DistributorFormData>({});
    const [loading, setLoading] = useState(false);
    const [formInfo, setFormInfo] = useState<{ title?: string; description?: string }>({});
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

    // 🔹 Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // 🔹 Handle submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await submitDistributorNetwork(uid, formData);
            setFormData({});
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
        } catch (error) {
            console.error("Error submitting distributor form:", error);
            alert("Failed to submit form");
        } finally {
            setLoading(false);
        }
    };

    if (!fields.length) return null;

    return (
        <section className="py-10 md:py-20">
            <div className="container ">
                <div className="text-center pb-8 md:pb-12">
                    <h2 className="sec-title">{formInfo.title || "Join Our Distribution Network"}</h2>
                    <p className="sec-details">
                        {formInfo.description ||
                            "Fill out the form below to apply as a Saksham distributor and grow with us."}
                    </p>
                </div>

                {/* Card */}
                <div className="bg-gray-bg rounded-lg p-4 sm:p-6 md:p-8 shadow-sm">
                    <form
                        onSubmit={handleSubmit}
                        aria-label="Join distribution network form"
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8"
                    >
                        {fields.map((field) => {
                            const { name, type, placeholder, label, required } = field;

                            // 🔸 Textarea
                            if (type === "textarea") {
                                return (
                                    <textarea
                                        key={name}
                                        id={name}
                                        name={name}
                                        placeholder={placeholder || label}
                                        value={formData[name] || ""}
                                        onChange={handleChange}
                                        required={required}
                                        className="col-span-1 md:col-span-2 w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none min-h-[110px] resize-y transition"
                                    />
                                );
                            }

                            // 🔸 Field layout control
                            let colClass = "col-span-1 md:col-span-2";
                            if (name === "email" || name === "phone") {
                                colClass = "md:col-span-1"; // Email & Phone same row
                            }
                            if (name === "city" || name === "outletName" || name === "business") {
                                colClass = "md:col-span-1"; // Business & City same row
                            }

                            return (
                                <input
                                    key={name}
                                    id={name}
                                    name={name}
                                    type={type}
                                    placeholder={placeholder || label}
                                    value={formData[name] || ""}
                                    onChange={handleChange}
                                    required={required}
                                    className={`${colClass} w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition`}
                                />
                            );
                        })}

                        {/* Submit button */}
                        <div className="col-span-1 md:col-span-2 flex justify-center">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full sm:w-72 md:w-80 lg:w-96 bg-btn text-white text-base font-medium px-6 py-3 rounded-md shadow-md hover:shadow-lg transition transform ${loading ? "opacity-70 cursor-not-allowed" : ""
                                    }`}
                            >
                                {loading ? "Submitting..." : "Reserve My Spot"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/30 z-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-[400px] text-center">
                        <div className="text-green-500 text-5xl mb-4">✓</div>
                        <h3 className="text-xl font-semibold mb-2">
                            Form Submitted Successfully!
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Thank you for joining our distributor network.
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
