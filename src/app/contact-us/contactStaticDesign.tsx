"use client";

import ContactFrom from "@/components/contactUs/contact-form";
import Location from "@/components/contactUs/location";

export default function contactUs() {
    return (
        <>
            {/* hero section */}
            <section className="relative w-full py-5 md:py-10 overflow-hidden">
                <div className=" flex items-center">
                    <div className="container mx-auto px-6 md:px-12">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="page-m-title !text-secondary font-minion  !tracking-normal">
                                Connect With Us
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            {/* three options section */}
            <ContactFrom />
            {/* map + locations section */}
            <Location />
        </>
    );
}
