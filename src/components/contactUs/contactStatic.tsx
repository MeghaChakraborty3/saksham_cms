"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ContactFrom() {
    const [option, setOption] = useState("dist");
    const [view, setView] = useState("options");
    const sectionRef = useRef<HTMLElement | null>(null);
    const optionsRef = useRef<HTMLDivElement | null>(null);

    // Helper: go back to options without causing jump — keeps design intact
    const goToOptions = () => {
        // remove focus from any focused form control so the browser won't auto-scroll to it
        try {
            (document.activeElement as HTMLElement | null)?.blur();
        } catch (e) {
            /* ignore */
        }

        setView("options");

        // Ensure the options container is focusable and bring it into view (for sticky headers)
        if (sectionRef.current) {
            const topOffset = 20; // match your sticky top value (top-20)
            const rect = sectionRef.current.getBoundingClientRect();
            const scrollTo = window.scrollY + rect.top - topOffset;
            window.scrollTo({ top: scrollTo, behavior: "smooth" });
        }

        // focus the options block so keyboard users land there; doesn't change layout
        try {
            optionsRef.current?.focus();
        } catch (e) {
            /* ignore */
        }
    };

    const goToForm = () => {
        setView("form");
        // Keep user in same viewport when opening the form
        // Blur the options to avoid unexpected scrolls when form fields receive focus
        try {
            optionsRef.current?.blur();
        } catch (e) {
            /* ignore */
        }
    };

    return (
        <>
            <section ref={sectionRef} className="py-10 md:py-20">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start text-drakgray">
                        {/* Left helper column */}
                        <div className="lg:sticky top-20">
                            <p className="mt-4 text-drakgray text-base md:text-xl 4xl:!text-22">
                                We’d love to hear from you! Whether it’s feedback, appreciation,
                                or a concern— we are all ears. Write to us at
                            </p>
                            <p className="mt-2 text-drakgray text-base md:text-xl 4xl:!text-22">
                                info@sakshamimpex.com
                            </p>
                        </div>

                        {/* Main column */}
                        <div className="lg:col-span-2">
                            {/* OPTIONS VIEW */}
                            {view === "options" && (
                                <div className="4" ref={optionsRef} tabIndex={-1}>
                                    <div className="space-y-2">
                                        {/* Distributor */}
                                        <label
                                            htmlFor="radio-dist"
                                            className={`w-full flex items-center gap-4 md:gap-x-8 py-4 border-b cursor-pointer`}
                                            onClick={() => setOption("dist")}
                                        >
                                            <span className="relative w-7 h-7 flex items-center justify-center">
                                                <input
                                                    id="radio-dist"
                                                    type="radio"
                                                    name="contactOption"
                                                    className=" absolute w-7 h-7 opacity-0 cursor-pointer"
                                                />

                                                {/* Outer circle */}
                                                <span
                                                    className={`
          block w-7 h-7 rounded-full border-2 bg-white
          ${option === "dist" ? "border-secondary" : "border-primary"}
        `}
                                                />

                                                {/* Inner fill */}
                                                <span
                                                    className={`
          absolute rounded-full transition-all duration-200
          ${option === "dist"
                                                            ? "w-4 h-4 bg-secondary"
                                                            : "w-0 h-0 bg-transparent"
                                                        }
        `}
                                                />
                                            </span>

                                            <span className="text-base md:text-lg  4xl:!text-22">
                                                I am a Distributor
                                            </span>
                                        </label>

                                        {/* Food Service Operator */}
                                        <label
                                            htmlFor="radio-fs"
                                            className={`w-full flex items-center gap-4 md:gap-x-8 py-4 border-b cursor-pointer`}
                                            onClick={() => setOption("fs")}
                                        >
                                            <span className="relative w-7 h-7 flex items-center justify-center">
                                                <input
                                                    id="radio-fs"
                                                    type="radio"
                                                    name="contactOption"
                                                    className="peer absolute w-7 h-7 opacity-0 cursor-pointer"
                                                />

                                                <span
                                                    className={`
          block w-7 h-7 rounded-full border-2 bg-white
          ${option === "fs" ? "border-secondary" : "border-primary"}
        `}
                                                />

                                                <span
                                                    className={`
          absolute rounded-full transition-all duration-200
          ${option === "fs" ? "w-4 h-4 bg-secondary" : "w-0 h-0 bg-transparent"}
        `}
                                                />
                                            </span>

                                            <span className="text-base md:text-lg  4xl:!text-22">
                                                I am a Food Service Operator
                                            </span>
                                        </label>

                                        {/* Others */}
                                        <label
                                            htmlFor="radio-oth"
                                            className={`w-full flex items-center gap-4 md:gap-x-8 py-4 border-b cursor-pointer`}
                                            onClick={() => setOption("oth")}
                                        >
                                            <span className="relative w-7 h-7 flex items-center justify-center">
                                                <input
                                                    id="radio-oth"
                                                    type="radio"
                                                    name="contactOption"
                                                    className="peer absolute w-7 h-7 opacity-0 cursor-pointer"
                                                />

                                                <span
                                                    className={`
          block w-7 h-7 rounded-full border-2 bg-white
          ${option === "oth" ? "border-secondary" : "border-primary"}
        `}
                                                />

                                                <span
                                                    className={`
          absolute rounded-full transition-all duration-200
          ${option === "oth" ? "w-4 h-4 bg-secondary" : "w-0 h-0 bg-transparent"
                                                        }
        `}
                                                />
                                            </span>

                                            <span className="text-base md:text-lg  4xl:!text-22">
                                                Others
                                            </span>
                                        </label>
                                    </div>

                                    <div className="flex justify-end mt-6">
                                        <button
                                            type="button"
                                            onClick={goToForm}
                                            className="inline-flex items-center gap-2 py-2 px-4 rounded-full border text-secondary text-base md:text-lg 4xl:!text-22 hover:bg-secondary hover:text-white transition cursor-pointer"
                                        >
                                            NEXT <ArrowRight />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* FORMS VIEW */}
                            {view === "form" && (
                                <div className=" space-y-6">
                                    {/* Distributor */}
                                    {option === "dist" && (
                                        <div className="">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-xl md:text-22 4xl:!text-2xl font-semibold">
                                                    Distributor Enquiry
                                                </h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-x-8 mt-4">
                                                <input
                                                    name="firstName"
                                                    placeholder="First Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="lastName"
                                                    placeholder="Last Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <input
                                                    name="city"
                                                    placeholder="City *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="address"
                                                    placeholder="Address *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <input
                                                    name="pinCode"
                                                    placeholder="Pin Code *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="contactNumber"
                                                    placeholder="Contact Number *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <input
                                                    name="email"
                                                    placeholder="Email ID *"
                                                    type="email"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="companyName"
                                                    placeholder="Company Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <input
                                                    name="industry"
                                                    placeholder="Industry *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="annualTurnover"
                                                    placeholder="Annual Turnover *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <input
                                                    name="existingBrands"
                                                    placeholder="Existing Brands Distributed *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="territoryCovered"
                                                    placeholder="Territory Covered *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />

                                                <textarea
                                                    name="query"
                                                    placeholder="Query *"
                                                    rows={4}
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none md:col-span-2"
                                                />

                                                <div className="md:col-span-2 mt-4">
                                                    <p className="text-sm md:text-base 4xl:!text-lg text-drakgray mb-2">
                                                        I declare that I have read the{" "}
                                                        <span className="text-secondary font-medium">
                                                            information
                                                        </span>{" "}
                                                        and consent to the processing of data.
                                                    </p>

                                                    <div className="flex items-center gap-3 mb-4">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base md:text-lg  4xl:!text-22 font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>

                                                    <p className="text-sm md:text-base 4xl:!text-lg text-drakgray mb-2">
                                                        I give my consent to the processing of my personal
                                                        data for marketing, commercial and promotional
                                                        purposes carried out through both automated
                                                        (newsletters) and traditional (phone calls) means
                                                    </p>

                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base md:text-lg  4xl:!text-22  font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-4">
                                                <button
                                                    type="button"
                                                    onClick={goToOptions}
                                                    className="inline-flex items-center md:text-lg 4xl:!text-22 gap-2 text-primary cursor-pointer"
                                                >
                                                    <ArrowLeft size={18} />
                                                    Previous
                                                </button>

                                                <div className="flex justify-end">
                                                    <button
                                                        type="button"
                                                        className="py-2 px-8  text-base md:text-lg 4xl:!text-22 rounded-full border text-white bg-secondary  transition cursor-pointer"
                                                    >
                                                        Submit
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Food Service */}
                                    {option === "fs" && (
                                        <div className="">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-xl font-semibold">
                                                    Food Service Operator Enquiry
                                                </h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-8 mt-4">
                                                <select
                                                    name="businessNature"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-drakgray text-sm md:text-base 4xl:!text-xl cursor-pointer outline-none"
                                                >
                                                    <option
                                                        value=""
                                                        disabled
                                                        selected
                                                        hidden
                                                        className="text-gray-400"
                                                    >
                                                        Nature of Business *
                                                    </option>
                                                    <option value="hotel">Hotel</option>
                                                    <option value="restaurant">Restaurant</option>
                                                    <option value="cafe">Cafe</option>
                                                    <option value="Caterer">Caterer</option>
                                                </select>

                                                <select
                                                    name="isChef"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-drakgray text-sm md:text-base 4xl:!text-xl cursor-pointer outline-none"
                                                >
                                                    <option
                                                        value=""
                                                        disabled
                                                        selected
                                                        hidden
                                                        className="text-gray-400"
                                                    >
                                                        Are you a chef? *
                                                    </option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>

                                                <input
                                                    name="fs_city"
                                                    placeholder="City *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="outletName"
                                                    placeholder="Outlet Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="outletAddress"
                                                    placeholder="Outlet Address *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="fs_pinCode"
                                                    placeholder="Pin Code *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="FirstName"
                                                    placeholder="Your First Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="fullName"
                                                    placeholder="Your Last Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="fs_contactNumber"
                                                    placeholder="Contact Number *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="fs_email"
                                                    placeholder="Email ID *"
                                                    type="email"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <textarea
                                                    name="fs_query"
                                                    placeholder="Query *"
                                                    rows={4}
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none md:col-span-2"
                                                />

                                                <div className="md:col-span-2 mt-4">
                                                    <p className="text-sm md:text-base 4xl:!text-lg text-drakgray mb-2">
                                                        I declare that I have read the{" "}
                                                        <span className="text-secondary font-medium">
                                                            information
                                                        </span>{" "}
                                                        and consent to data processing.
                                                    </p>

                                                    <div className="flex items-center gap-3 mb-4">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base  font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>

                                                    <p className="text-base text-drakgray ">
                                                        I give my consent to the processing of my personal
                                                        data for marketing, commercial and promotional
                                                        purposes carried out through both automated
                                                        (newsletters) and traditional (phone calls) means
                                                    </p>

                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-4">
                                                <button
                                                    type="button"
                                                    onClick={goToOptions}
                                                    className="inline-flex items-center md:text-lg 4xl:!text-22 gap-2 text-primary cursor-pointer"
                                                >
                                                    <ArrowLeft size={18} />
                                                    Previous
                                                </button>

                                                <div className="flex justify-end">
                                                    <button
                                                        type="button"
                                                        className="py-2 px-8  text-base md:text-lg 4xl:!text-22 rounded-full border text-white bg-secondary  transition cursor-pointer"
                                                    >
                                                        Submit
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Others */}
                                    {option === "oth" && (
                                        <div className="">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-xl font-semibold">Other Enquiry</h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-8 mt-4">
                                                <input
                                                    name="o_firstName"
                                                    placeholder="First Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_lastName"
                                                    placeholder="Last Name *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_city"
                                                    placeholder="City *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_address"
                                                    placeholder="Address *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_pinCode"
                                                    placeholder="Pin Code *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_contactNumber"
                                                    placeholder="Contact Number *"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <input
                                                    name="o_email"
                                                    placeholder="Email ID *"
                                                    type="email"
                                                    required
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none"
                                                />
                                                <textarea
                                                    name="o_query"
                                                    placeholder="Query *"
                                                    rows={4}
                                                    className="p-3 pl-0 border-b border-gray focus:border-black text-sm md:text-base 4xl:!text-xl outline-none md:col-span-2"
                                                />

                                                <div className="md:col-span-2 mt-4">
                                                    <p className="text-sm md:text-base 4xl:!text-lg text-drakgray mb-2">
                                                        I declare that I have read the{" "}
                                                        <span className="text-secondary font-medium">
                                                            information
                                                        </span>{" "}
                                                        and consent to data processing.
                                                    </p>

                                                    <div className="flex items-center gap-3 mb-4">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>

                                                    <p className="text-sm md:text-base 4xl:!text-lg text-drakgray mb-2">
                                                        I give my consent to the processing of my personal
                                                        data for marketing, commercial and promotional
                                                        purposes carried out through both automated
                                                        (newsletters) and traditional (phone calls) means
                                                    </p>

                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            type="checkbox"
                                                            required
                                                            className="w-5 h-5 cursor-pointer border-2 border-primary rounded-sm"
                                                        />
                                                        <label className="text-base font-semibold">
                                                            I HAVE READ AND ACCEPT{" "}
                                                            <span className="text-secondary">*</span>
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-4">
                                                <button
                                                    type="button"
                                                    onClick={goToOptions}
                                                    className="inline-flex items-center md:text-lg 4xl:!text-22 gap-2 text-primary cursor-pointer"
                                                >
                                                    <ArrowLeft size={18} />
                                                    Previous
                                                </button>

                                                <div className="flex justify-end">
                                                    <button
                                                        type="button"
                                                        className="py-2 px-8  text-base md:text-lg 4xl:!text-22 rounded-full border text-white bg-secondary  transition cursor-pointer"
                                                    >
                                                        Submit
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
