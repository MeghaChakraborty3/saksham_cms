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

export default function FoodServiceForm({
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
      <p className="text-red text-sm">{(formik.errors as any)[name]}</p>
    ) : null;

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      <h3 className="text-xl md:text-22 4xl:text-2xl! font-semibold">
        Food Service Operator Enquiry
      </h3>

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
            ) : field.type === "select" ? (
              <select
                name={field.name}
                value={formik.values[field.name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="p-3 pl-0 border-b border-gray outline-none w-full"
              >
                <option value="" disabled hidden>
                  {field.label} *
                </option>
                {field.options?.optionFields?.map((opt: any) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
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

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          name="accept"
          checked={formik.values.accept}
          onChange={formik.handleChange}
        />
        <label>
          I HAVE READ AND ACCEPT <span className="text-red">*</span>
        </label>
      </div>
      <ErrorText name="accept" />

      <div className="flex items-center justify-between pt-4 text-base md:text-lg 4xl:text-2xl!">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 text-primary  cursor-pointer"
        >
          <ArrowLeft size={18} /> Previous
        </button>

        <button
          type="submit"
          className="py-2 px-8 text-white bg-secondary rounded-full"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
