"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with your API call later
    console.log("Form submitted:", form);
    alert("Thank you! We’ll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      {/* hero section */}
      <section className="relative w-full h-[400px] md:h-[480px] lg:h-[500px] overflow-hidden">
        <Image
          src="/assets/images/contact-banner.jpeg"
          alt="Beverage Studio"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-xl mx-auto text-center">
              <h1 className="page-m-title !text-white">Contact Us</h1>
              <p className="mt-4 sec-details !text-white">
                Discover, learn, and taste the art of beverages with Saksham.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* map + form section */}
      <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center pb-8 md:pb-12">
            <h2 className="sec-title">Get In Touch</h2>
            <p className="sec-details">
              Have a question, partnership idea, or just want to say hello? We’d
              love to hear from you. Fill out the form and our team will reach
              out shortly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="w-full overflow-hidden shadow-sm border border-gray h-50 sm:h-80 lg:h-[570px]">
                {/* Replace src with your Google Maps embed URL */}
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

            {/* RIGHT: Contact Form (takes 5/12) */}
            <div className="lg:col-span-5 lg:h-[570px] bg-white shadow-lg">
              <form
                onSubmit={handleSubmit}
                className="  p-8 md:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-base md:text-base 4xl:!text-xl font-medium text-black mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-base md:text-base 4xl:!text-xl font-medium text-gray-800 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-base md:text-base 4xl:!text-xl font-medium text-gray-800 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all duration-200"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-base md:text-base 4xl:!text-xl font-medium text-gray-800 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full rounded-md border border-gray bg-off-white focus:border-btn focus:ring-1 focus:ring-btn py-3 px-4 outline-none transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="site_btn border-2 border-btn focus:outline-none focus:ring-1 focus:ring-btn transition-all duration-200"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
