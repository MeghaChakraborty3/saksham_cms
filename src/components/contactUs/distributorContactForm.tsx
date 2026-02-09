"use client";

import React from "react";
import { useFormik } from "formik";
import { ArrowLeft } from "lucide-react";

type Props = {
  fields: any[];
  initialValues: any;
  validationSchema: any;
  goBack: () => void;
  onSubmit: (values: any) => void;
};

export default function DistributorContactForm({
  fields,
  initialValues,
  validationSchema,
  goBack,
  onSubmit,
}: Props) {
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit,
  });

  const ErrorText = ({ name }: { name: string }) =>
    formik.touched[name] && formik.errors[name] ? (
      <p className="text-red-500 text-sm">{(formik.errors as any)[name]}</p>
    ) : null;

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      <h3 className="text-xl font-semibold">Distributor Enquiry</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {fields.map((field) => (
          <div key={field.name}>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                placeholder={`${field.label} *`}
                value={formik.values[field.name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="p-3 pl-0 border-b border-gray outline-none w-full"
              />
            ) : field.type === "checkbox" ? (
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name={field.name}
                  checked={formik.values[field.name]}
                  onChange={formik.handleChange}
                />
                <label>
                  {field.label} <span className="text-red-500">*</span>
                </label>
              </div>
            ) : (
              <input
                type={field.type || "text"}
                name={field.name}
                placeholder={`${field.label} *`}
                value={formik.values[field.name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="p-3 pl-0 border-b border-gray outline-none w-full"
              />
            )}

            <ErrorText name={field.name} />
          </div>
        ))}
      </div>

      {/* Accept section */}
      <div className="md:col-span-2 mt-4 space-y-4">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="accept"
            checked={formik.values.accept}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-5 h-5 cursor-pointer border-2 border-primary"
          />
          <label className="text-base font-semibold">
            I HAVE READ AND ACCEPT <span className="text-secondary">*</span>
          </label>
        </div>

        <ErrorText name="accept" />

        <div className="flex items-center justify-between pt-4">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 text-primary cursor-pointer"
          >
            <ArrowLeft size={18} /> Previous
          </button>

          <button
            type="submit"
            className="py-2 px-8 text-white bg-secondary rounded-full cursor-pointer"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}
