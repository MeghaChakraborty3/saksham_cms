"use client";

import { CheckCircle } from "lucide-react";

type Props = {
    open: boolean;
    message?: string;
    onClose: () => void;
};

export default function SuccessPopup({
    open,
    message = "Form submitted successfully",
    onClose,
}: Props) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-[320px] text-center shadow-lg animate-fadeIn">
                <CheckCircle className="mx-auto text-green-500" size={50} />

                <p className="mt-4 font-semibold text-lg">{message}</p>

                <button
                    onClick={onClose}
                    className="mt-5 px-6 py-2 bg-secondary text-white rounded-full"
                >
                    OK
                </button>
            </div>
        </div>
    );
}
