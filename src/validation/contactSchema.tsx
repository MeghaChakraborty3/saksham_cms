import * as Yup from "yup";

/* ----------------------------------
   Field Type from API
----------------------------------- */
export type DynamicField = {
    name: string;
    type: string;
    required?: boolean;
};

export const createContactInitialValues = (fields: any[]) => {
    const values: Record<string, any> = {};

    fields.forEach((field) => {
        values[field.name] = field.type === "checkbox" ? false : "";
    });
    values.accept = false;
    return values;
};

export const createContactValidationSchema = (fields: any[]) => {
    const shape: Record<string, any> = {};

    const formatLabel = (name: string) =>
        name
            .replace(/_/g, " ")
            .replace(/([A-Z])/g, " $1")
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .trim();

    fields.forEach((field) => {
        const name = field.name.toLowerCase();

        // checkbox
        if (field.type === "checkbox") {
            shape[field.name] = Yup.boolean().oneOf([true], "Required");
            return;
        }

        let validator = Yup.string()
            .trim()
            .required(`${formatLabel(field.name)} is required`);

        // email
        if (name.includes("email")) {
            validator = validator
                .email("Invalid email")
                .matches(
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
                    "Enter a valid email like admin@gmail.com"
                );
        }

        // phone/contact
        if (name.includes("contact") || name.includes("phone")) {
            validator = validator.matches(/^\d{10}$/, "Invalid number");
        }

        // pin
        if (name.includes("pin")) {
            validator = validator.matches(/^\d{6}$/, "Invalid pin code");
        }

        shape[field.name] = validator;
    });
    shape.accept = Yup.boolean().oneOf([true], "You must accept terms");
    return Yup.object().shape(shape);
};
