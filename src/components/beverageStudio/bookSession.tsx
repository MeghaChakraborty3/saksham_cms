"use client";
import React, { useEffect, useState } from "react";
import {
  fetchTestingSessionDetails,
  submitTestingSessionDetails,
} from "@/services/beverage.service";
import { Formik, Form, Field as FormikField, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ChevronDown } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface FieldOption {
  label: string;
  value: string;
}

interface Field {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  options?: {
    multiSelect?: boolean;
    optionFields?: FieldOption[];
  };
}

export default function TestingSession({ uid }: { uid: string }) {
  const [fields, setFields] = useState<Field[]>([]);
  const [formInfo, setFormInfo] = useState<{
    title?: string;
    description?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  /* ---------------- FETCH ---------------- */
  useEffect(() => {
    const getFormFields = async () => {
      try {
        const response = await fetchTestingSessionDetails(uid);
        setFields(response?.fields || []);
        setFormInfo({
          title: response?.form?.title,
          description: response?.form?.description,
        });
      } catch (error) {
        console.error("Error fetching form fields:", error);
      }
    };
    getFormFields();
  }, [uid]);

  if (!fields.length) return <div>Loading...</div>;

  /* ---------------- VALIDATION ---------------- */
  const validationSchema = Yup.object(
    fields.reduce((schema, field) => {
      let validator = Yup.string();
      if (field.required) {
        validator = validator.required(`${field.label} is required`);
      }
      schema[field.name] = validator;
      return schema;
    }, {} as Record<string, Yup.AnySchema>)
  );

  /* ---------------- INITIAL VALUES ---------------- */
  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {} as Record<string, string>);

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (
    values: Record<string, any>,
    { resetForm }: { resetForm: () => void }
  ) => {
    setLoading(true);
    try {
      await submitTestingSessionDetails(uid, values);
      setShowPopup(true);
      resetForm();
      setTimeout(() => setShowPopup(false), 3000);
    } catch {
      alert("Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- FIELD RENDER ---------------- */
  const renderField = (f: Field) => {
    if (f.type === "select") {
      const options = f.options?.optionFields || [];
      return (
        <div className="relative">
          <FormikField
            as="select"
            id={f.name}
            name={f.name}
            className="
              w-full px-4 pr-12 py-3 rounded-md
              border border-gray bg-white
              text-base 4xl:text-lg! text-drakgray
              focus:outline-none cursor-pointer appearance-none
            "
          >
            <option value="" disabled hidden>
              Select {f.label}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </FormikField>

          <ChevronDown
            size={20}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      );
    }

    if (f.type === "textarea") {
      return (
        <FormikField
          as="textarea"
          id={f.name}
          name={f.name}
          placeholder={f.placeholder || f.label}
          className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:text-lg! focus:outline-none h-30 md:h-40 resize-none"
        />
      );
    }

    return (
      <FormikField
        type={f.type || "text"}
        id={f.name}
        name={f.name}
        placeholder={f.placeholder || f.label}
        className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:text-lg! focus:outline-none"
      />
    );
  };

  /* ---------------- ROW LOGIC (FIXED) ---------------- */
  const renderRows = () => {
    const rows: React.ReactNode[] = [];

    const normalFields = fields.slice(0, -3);
    const thirdLast = fields[fields.length - 3];
    const secondLast = fields[fields.length - 2];
    const last = fields[fields.length - 1];

    let start = 0;
    const layout = [3, 3, 3, 3];

    /* -------- NORMAL FIELDS (UNCHANGED) -------- */
    for (const count of layout) {
      const rowFields = normalFields.slice(start, start + count);
      start += count;

      if (!rowFields.length) continue;

      const gridClass =
        count === 1
          ? "grid-cols-1"
          : count === 2
          ? "grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
          : "grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8";

      rows.push(
        <div
          className={`grid ${gridClass} gap-4 md:gap-8`}
          key={`row-${start}`}
        >
          {rowFields.map((f) => (
            <div key={f.name}>
              {renderField(f)}
              <ErrorMessage
                name={f.name}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          ))}
        </div>
      );
    }

    /* -------- LAST 2 FIELDS → ONE ROW -------- */
    if (secondLast && last) {
      rows.push(
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 text-drakgray"
          key="last-two"
        >
          <div>
            {renderField(secondLast)}
            <ErrorMessage
              name={secondLast.name}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div>
            {renderField(last)}
            <ErrorMessage
              name={last.name}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
        </div>
      );
    }

    /* -------- 3RD LAST FIELD -------- */
    if (thirdLast) {
      rows.push(
        <div className="grid grid-cols-1 gap-4 md:gap-8" key="third-last">
          <div>
            {renderField(thirdLast)}
            <ErrorMessage
              name={thirdLast.name}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
        </div>
      );
    }

    return rows;
  };

  /* ---------------- JSX ---------------- */
  return (
    <section className="md:py-20 py-10 bg-white">
      <div className="container">
        <div className="pb-8 md:pb-12">
          <h2 className="sec-title">
            {formInfo?.title || "Book A Tasting Session"}
          </h2>
        </div>

        <div className="bg-gray-bg rounded-lg py-6 md:py-10 md:px-8 px-4">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {() => (
              <Form className="space-y-4 md:space-y-10">
                {renderRows()}

                <div className="mx-auto max-w-100 pt-4 md:pt-8">
                  <button
                    type="submit"
                    disabled={loading}
                    className="site_btn w-full border border-btn!"
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/30 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-100 text-center">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h3 className="text-xl font-semibold mb-2">
              Form Submitted Successfully!
            </h3>
            <p className="text-gray-600 text-sm">
              Thank you for joining our Tasting Session.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
