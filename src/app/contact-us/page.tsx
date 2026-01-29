"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import DistributorContactForm from "../../components/contactUs/distributorContactForm";
import FoodServiceContactForm from "../../components/contactUs/foodServiceForm";
import Location from "@/components/contactUs/location";

export default function ContactForm({ fields, formInfo }: any) {
  const [option, setOption] = useState("dist");
  const [view, setView] = useState("options");

  const sectionRef = useRef<HTMLElement | null>(null);
  const optionsRef = useRef<HTMLDivElement | null>(null);

  const goToOptions = () => {
    setView("options");
  };

  const goToForm = () => {
    setView("form");
  };

  return (
    <section ref={sectionRef} className="py-10 md:py-20">
      <div className="container mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-5 md:pb-10">
        {/* Left Section */}
        <div className="lg:sticky top-20">
          <p className="mt-4 text-drakgray text-base md:text-xl 4xl:!text-22">
            We’d love to hear from you! Whether it’s feedback, appreciation, or
            a concern— we are all ears. Write to us at
          </p>
          <p className="mt-2 text-drakgray text-base md:text-xl 4xl:!text-22">
            info@sakshamimpex.com
          </p>
        </div>

        {/* Right Section */}
        <div className="lg:col-span-2">
          {/* ---- STEP 1: Radio Options ---- */}
          {view === "options" && (
            <>
              <div className="space-y-2" ref={optionsRef}>
                {/* Distributor */}
                <label className="flex gap-4 py-4 border-b cursor-pointer">
                  <input
                    type="radio"
                    name="contactType"
                    checked={option === "dist"}
                    onChange={() => setOption("dist")}
                    className="hidden"
                  />
                  <span
                    className={`w-7 h-7 border rounded-full flex items-center justify-center 
                      ${option === "dist" ? "border-secondary" : "border-primary"}`}
                  >
                    {option === "dist" && (
                      <span className="w-3 h-3 bg-secondary rounded-full" />
                    )}
                  </span>
                  <span>I am a Distributor</span>
                </label>

                {/* Food Service */}
                <label className="flex gap-4 py-4 border-b cursor-pointer">
                  <input
                    type="radio"
                    name="contactType"
                    checked={option === "fs"}
                    onChange={() => setOption("fs")}
                    className="hidden"
                  />
                  <span
                    className={`w-7 h-7 border rounded-full flex items-center justify-center 
                      ${option === "fs" ? "border-secondary" : "border-primary"}`}
                  >
                    {option === "fs" && (
                      <span className="w-3 h-3 bg-secondary rounded-full" />
                    )}
                  </span>
                  <span>I am a Food Service Operator</span>
                </label>

                {/* Others */}
                <label className="flex gap-4 py-4 border-b cursor-pointer">
                  <input
                    type="radio"
                    name="contactType"
                    checked={option === "oth"}
                    onChange={() => setOption("oth")}
                    className="hidden"
                  />
                  <span
                    className={`w-7 h-7 border rounded-full flex items-center justify-center 
                      ${option === "oth" ? "border-secondary" : "border-primary"}`}
                  >
                    {option === "oth" && (
                      <span className="w-3 h-3 bg-secondary rounded-full" />
                    )}
                  </span>
                  <span>Others</span>
                </label>
              </div>

              <div className="flex justify-end pt-6">
                <button
                  onClick={goToForm}
                  className="py-2 px-4 border rounded-full text-secondary flex items-center gap-2 cursor-pointer"
                >
                  NEXT <ArrowRight />
                </button>
              </div>
            </>
          )}

          {/* ---- STEP 2: Forms ---- */}
          {view === "form" && option === "dist" && (
            <DistributorContactForm goBack={goToOptions} />
          )}

          {view === "form" && option === "fs" && (
            <FoodServiceContactForm goBack={goToOptions} />
          )}
        </div>
      </div>
</div>

      <Location />
    </section>
  );
}
