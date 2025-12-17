"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function ContactOthersForm() {
    const formik = useFormik({
        initialValues: {
            firstName: "",
            lastName: "",
            city: "",
            address: "",
            pincode: "",
            contactNumber: "",
            email: "",
            query: "",
        },

        validationSchema: Yup.object({
            firstName: Yup.string().required("Required"),
            lastName: Yup.string().required("Required"),
            city: Yup.string().required("Required"),
            address: Yup.string().required("Required"),
            pincode: Yup.string().required("Required"),
            contactNumber: Yup.string().required("Required"),
            email: Yup.string().email().required("Required"),
            query: Yup.string().required("Required"),
        }),

        onSubmit(values) {
            console.log("Others Submit:", values);
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className="grid gap-4 mt-6">
            <input name="firstName" placeholder="First Name" onChange={formik.handleChange} />
            <input name="lastName" placeholder="Last Name" onChange={formik.handleChange} />
            <input name="city" placeholder="City" onChange={formik.handleChange} />
            <input name="address" placeholder="Address" onChange={formik.handleChange} />
            <input name="pincode" placeholder="Pincode" onChange={formik.handleChange} />
            <input name="contactNumber" placeholder="Contact Number" onChange={formik.handleChange} />
            <input name="email" placeholder="Email" onChange={formik.handleChange} />

            <textarea name="query" placeholder="Your Query" onChange={formik.handleChange} />

            <button type="submit" className="bg-secondary text-white px-6 py-2 rounded-full">
                Submit
            </button>
        </form>
    );
}
