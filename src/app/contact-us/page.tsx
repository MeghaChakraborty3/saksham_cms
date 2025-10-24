"use client";

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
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

import {
  fetchBannerData,
  fetchContactDetails,
  submitContactForm,
} from "@/services/contactUs.service";



export default function ContactSection() {
  const [banner, setBanner] = useState<BannerItem | null>(null);
  const [fields, setFields] = useState<FieldItem[]>([]);
  const [formInfo, setFormInfo] = useState<{
    title: string;
    description: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // 🔹 Fetch Banner & Form Fields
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
              "Have a question, partnership idea, or just want to say hello? We’d love to hear from you.",
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // 🔹 Create Yup Validation Schema
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Full name is required")
      .matches(/^[A-Za-z\s]+$/, "Only letters are allowed"),
    email: Yup.string()
      .required("Email is required")
      .email("Enter a valid email address")
      .matches(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        "Email must include a valid domain like .com or .co"
      ),

    phone: Yup.string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
    message: Yup.string()
      .required("Message is required")
      .min(10, "Message should be at least 10 characters"),
  });

  // 🔹 Formik Setup
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values: Record<string, any>, { resetForm }: any) => {
      setLoading(true);
      try {
        const response = await submitContactForm(
          "ebbce152-342d-4331-bf9b-5178823fb41c",
          values
        );

        if (response?.success) {
          setShowPopup(true);
          resetForm();
          setTimeout(() => setShowPopup(false), 3000);
        }
      } catch (error) {
        console.error("Error submitting contact form:", error);
        alert("Something went wrong. Please try again later.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <>
      {/* 🔹 Hero Section */}
      <section
        className="relative w-full h-[400px] md:h-[480px] lg:h-[500px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${banner?.desktopImage ||
            banner?.mobileImage ||
            "/assets/images/contact-banner.jpeg"
            })`,
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-xl mx-auto text-center">
              <h1 className="page-m-title !text-white">
                {banner?.title || "Contact Us"}
              </h1>
              <div
                className="mt-4 sec-details !text-white"
                dangerouslySetInnerHTML={{
                  __html:
                    banner?.description ||
                    "Discover, learn, and taste the art of beverages with Saksham.",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Map + Dynamic Form Section */}
      <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center pb-8 md:pb-12">
            <h2 className="sec-title">{formInfo?.title}</h2>
            <p className="sec-details">{formInfo?.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 🔹 Map */}
            <div className="lg:col-span-7">
              <div className="w-full overflow-hidden shadow-sm border border-gray h-50 md:h-[520px]">
                <iframe
                  title="Saksham Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58959.69022257812!2d87.2823068!3d22.4267331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f7e5b240ff5d9f%3A0xf6230b1ad8f26b9a!2sBlueHorse%20Software%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1728548576948!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  className="border-0 w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* 🔹 Contact Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={formik.handleSubmit}
                className="bg-white shadow-lg p-8 md:p-10 space-y-6 rounded-lg"
              >
                {/* Name */}
                <div>
                  <label className="block text-base font-medium text-gray-800 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-base font-medium text-gray-800 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-base font-medium text-gray-800 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all"
                  />
                  {formik.touched.phone && formik.errors.phone && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.phone}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-base font-medium text-gray-800 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Type your message"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all resize-none"
                  ></textarea>
                  {formik.touched.message && formik.errors.message && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.message}
                    </p>
                  )}
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="site_btn border-2 border-btn focus:outline-none focus:ring-1 focus:ring-btn transition-all duration-200"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>

              {/* Success Popup */}
              {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                  <div className="bg-white rounded-lg shadow-lg p-8 text-center animate-fadeIn">
                    <div className="text-green-600 text-5xl mb-3">✓</div>
                    <h3 className="text-xl font-semibold mb-2">
                      Contact Form Submitted!
                    </h3>
                    <p className="text-gray-600">
                      Thank you for reaching out. We’ll get back to you soon.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}
