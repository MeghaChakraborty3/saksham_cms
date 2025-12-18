"use client";
import React, { useEffect, useState } from "react";
import {
  fetchTestingSessionDetails,
  submitTestingSessionDetails,
} from "@/services/beverage.service";
import { Formik, Form, Field as FormikField, ErrorMessage } from "formik";
import * as Yup from "yup";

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
  const [formInfo, setFormInfo] = useState<{ title?: string; description?: string }>({});
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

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

  if (!fields.length) return null;

  const validationSchema = Yup.object(
    fields.reduce((schema, field) => {
      let validator = Yup.string();
      if (field.required) validator = validator.required(`${field.label} is required`);
      schema[field.name] = validator;
      return schema;
    }, {} as Record<string, Yup.AnySchema>)
  );

  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {} as Record<string, string>);

  // const handleSubmit = async (values: Record<string, any>) => {
  //   console.log("📤 FINAL FORM PAYLOAD:", values);
  //   setLoading(true);
  //   try {
  //     const response = await submitTestingSessionDetails(uid, values);
  //     setShowPopup(true);

  //     setTimeout(() => setShowPopup(false), 3000);
  //   } catch (error) {
  //     console.error("Submit error:", error);
  //     alert("Failed to submit form");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (
    values: Record<string, any>,
    { resetForm }: { resetForm: () => void }
  ) => {
    console.log("FINAL FORM PAYLOAD:", values);
    setLoading(true);
    try {
      await submitTestingSessionDetails(uid, values);

      setShowPopup(true);
      resetForm();

      setTimeout(() => setShowPopup(false), 3000);
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to submit form");
    } finally {
      setLoading(false);
    }
  };


  const renderField = (f: Field) => {
    if (f.type === "select") {
      const options = f.options?.optionFields || [];
      return (
        <FormikField
          as="select"
          id={f.name}
          name={f.name}
          className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
        >
          <option value="" disabled>
            Select {f.label}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value=
              {opt.value}>
              {opt.label}
            </option>
          ))}
        </FormikField>
      );
    }

    if (f.type === "textarea") {
      return (
        <FormikField
          as="textarea"
          id={f.name}
          name={f.name}
          placeholder={f.placeholder || f.label}
          className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none resize-none"
        />
      );
    }

    return (
      <FormikField
        type={f.type || "text"}
        id={f.name}
        name={f.name}
        placeholder={f.placeholder || f.label}
        className="w-full px-4 py-3 rounded-md border border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
      />
    );
  };

  /* -------------------- Dynamic Row Logic -------------------- */
  const renderRows = () => {
    const rows: React.ReactNode[] = [];
    let start = 0;
    const layout = [1, 2, 3, 1]; // your existing row layout

    for (const count of layout) {
      const rowFields = fields.slice(start, start + count);
      start += count;

      if (!rowFields.length) continue;

      const gridClass =
        count === 1
          ? "grid-cols-1"
          : count === 2
            ? "grid-cols-1 md:grid-cols-2 gap-14"
            : count === 3
              ? "grid-cols-1 lg:grid-cols-3 gap-14"
              : "grid-cols-1";

      rows.push(
        <div className={`grid ${gridClass} gap-14`} key={start}>
          {rowFields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="sr-only">
                {f.label}
              </label>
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

    return rows;
  };

  return (
    <section className="md:py-20 py-10 bg-white">
      <div className="container">
        <div className="pb-8 md:pb-12">
          <h2 className="sec-title">{formInfo?.title || "Book A Tasting Session"}</h2>
        </div>

        <div className="bg-gray-bg rounded-lg py-6 md:py-10 md:px-8 px-4">
          <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
            {() => (
              <Form className="space-y-4 md:space-y-10">
                {renderRows()}

                <div className="mx-auto max-w-100 md:pt-10">
                  <button
                    type="submit"
                    disabled={loading}
                    className="text-base 4xl:!text-lg w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md"
                    style={{ boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px" }}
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
          <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-[400px] text-center">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h3 className="text-xl font-semibold mb-2">Form Submitted Successfully!</h3>
            <p className="text-gray-600 text-sm">Thank you for joining our Tasting Session.</p>
          </div>
        </div>
      )}
    </section>
  );
}
