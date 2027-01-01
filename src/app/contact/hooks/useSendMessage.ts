import { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";

export type SendStatus =
  | { state: "idle" }
  | { state: "success" }
  | { state: "error"; message: string };

export default function useSendMessage() {
  const [status, setStatus] = useState<SendStatus>({ state: "idle" });

  const formik = useFormik({
    initialValues: {
      phoneNumber: "",
      Name: "",
      email: "",
      Message: "",
      website: "", // hidden spam trap, real visitors never see it
    },
    validationSchema: Yup.object({
      phoneNumber: Yup.string()
        .min(10, "Phone number must be at least 10 digits")
        .required("Phone number is required"),
      Name: Yup.string().trim().required("Please Input Your Name"),
      email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email is Required"),
      Message: Yup.string().trim().required("Please Enter Text"),
    }),

    onSubmit: async (values, { resetForm }) => {
      setStatus({ state: "idle" });
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values.Name,
            email: values.email,
            phone: values.phoneNumber,
            message: values.Message,
            website: values.website,
          }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          setStatus({
            state: "error",
            message: data.error ?? "Something went wrong. Please try again.",
          });
          return;
        }
        resetForm();
        setStatus({ state: "success" });
      } catch {
        setStatus({
          state: "error",
          message: "Couldn't reach the server. Check your connection and try again.",
        });
      }
    },
  });

  return { formik, status };
}
