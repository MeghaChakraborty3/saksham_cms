"use client";

import React, { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import DistributorContactForm from "../../components/contactUs/distributorContactForm";
import FoodServiceContactForm from "../../components/contactUs/foodServiceForm";
import OthersForm from "../../components/contactUs/otherContactForm";
import Location from "@/components/contactUs/location";
import { fetchContactDetails, submitContactForm } from "@/services/contactUs.service";
import { createContactInitialValues, createContactValidationSchema } from "../../validation/contactSchema";
import SuccessPopup from "../../components/contactUs/successPopup";

export default function ContactForm({ formInfo }: any) {
  const [option, setOption] = useState("dist");
  const [view, setView] = useState("options");

  const [fields, setFields] = useState<any[]>([]);
  const [initialValues, setInitialValues] = useState<any>({});
  const [validationSchema, setValidationSchema] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);


  let distributor_uid = "db3beea1-7cc5-48b9-9a84-a81763f04e25"
  let foodServiceOperatpor_uid = "f0a8423f-26ff-4ced-97ea-cbf7ecc723c1"
  let other_uid = "8d0750c6-fbc8-4409-8808-7a64b675edde"


  const getUid = () => {
    if (option === "dist") return distributor_uid;
    if (option === "fs") return foodServiceOperatpor_uid;
    if (option === "oth") return other_uid;
  };

  useEffect(() => {
    const loadFields = async () => {
      const uid = getUid();

      const res = await fetchContactDetails(uid);
      console.log(res, "========================");

      const apiFields = res?.fields || [];

      setFields(apiFields);
      setInitialValues(createContactInitialValues(apiFields));
      setValidationSchema(createContactValidationSchema(apiFields));
    };

    if (view === "form") {
      loadFields();
    }
  }, [option, view]);



  const handleSubmit = async (values: Record<string, any>) => {
    const uid = getUid();

    const payload = Object.fromEntries(
      Object.entries(values)
        .filter(([k]) => k !== "accept")
        .map(([k, v]) => [k, String(v)])
    );

    // console.log("Final payload:", payload);

    try {
      await submitContactForm(uid, payload);
      setShowSuccess(true)
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  const handleClosePopup = () => {
    setShowSuccess(false);
    setView("options");
  };

  const sectionRef = useRef<HTMLElement | null>(null);
  const optionsRef = useRef<HTMLDivElement | null>(null);

  const goToOptions = () => {
    setView("options");
  };

  const goToForm = () => {
    setView("form");
  };

  return (
    <>

      <section ref={sectionRef} className="py-10 md:py-20">
        <div className="container mx-auto ">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
            {/* Left Section */}
            <div className="">
              <div className="lg:sticky top-20">
                <p className="mt-4 text-drakgray text-base md:text-xl 4xl:text-22!">
                  We’d love to hear from you! Whether it’s feedback, appreciation, or
                  a concern— we are all ears. Write to us at
                </p>
                <p className="mt-2 text-drakgray text-base md:text-xl 4xl:text-22!">
                  info@sakshamimpex.com
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="lg:col-span-2">
              {/* ---- STEP 1: Radio Options ---- */}
              {view === "options" && (
                <>
                  <div className="space-y-2 text-base md:text-lg 4xl:text-22!" ref={optionsRef}>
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
              {/* {view === "form" && option === "dist" && (
              <DistributorContactForm goBack={goToOptions} />
            )} */}

              {view === "form" && option === "dist" && validationSchema && (
                <DistributorContactForm
                  fields={fields}
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  goBack={goToOptions}
                  onSubmit={handleSubmit}
                />
              )}

              {/* {view === "form" && option === "fs" && (
              <FoodServiceContactForm goBack={goToOptions} />
            )} */}

              {view === "form" && option === "fs" && validationSchema && (
                <FoodServiceContactForm
                  fields={fields}
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  goBack={goToOptions}
                  onSubmit={handleSubmit}
                />
              )}

              {view === "form" && option === "oth" && validationSchema && (
                <OthersForm
                  fields={fields}
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  goBack={goToOptions}
                  onSubmit={handleSubmit}
                />
              )}


            </div>
          </div>
        </div>



        <SuccessPopup
          open={showSuccess}
          onClose={handleClosePopup}
        />

      </section>
      <Location />
    </>
  );
}