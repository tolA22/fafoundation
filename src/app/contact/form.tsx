import useSendMessage from "./hooks/useSendMessage";
import clsx from "clsx";
import {
  ContactFormInput,
  ContactFormLabel,
  ContactFormPhone,
  ContactRequestType,
  ContactSubmitButton,
} from "./contactFormField";

export default function ContactForm() {
  const { formik, status } = useSendMessage();
  return (
    <section className="mt-8 mb-24">
      <form
        className={clsx(
          "border border-[#DCDCDC] rounded-3xl bg-white p-4 lg:p-7 flex-col"
        )}
        onSubmit={formik.handleSubmit}
        noValidate
      >
        {/* Spam trap: hidden from people, bots tend to fill it in */}
        <input
          type="text"
          name="website"
          value={formik.values.website}
          onChange={formik.handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid lg:grid-cols-2 gap-x-10 lg:gap-y-5">
          <div>
            <ContactFormLabel id="Name" label="Name*" />
            <ContactFormInput
              onblur={formik.handleBlur}
              onchange={formik.handleChange}
              name="Name"
              id="Name"
              textarea={false}
              value={formik.values.Name}
              placeholder="Your Name"
              type="text"
              touched={!!formik.touched.Name && !!formik.errors.Name}
              errorText={formik.errors.Name}
            />
          </div>
          <div className="">
            <ContactFormLabel id="email" label="Email*" />
            <ContactFormInput
              onblur={formik.handleBlur}
              onchange={formik.handleChange}
              name="email"
              id="email"
              textarea={false}
              value={formik.values.email}
              placeholder="Your Email"
              type="email"
              touched={!!formik.touched.email && !!formik.errors.email}
              errorText={formik.errors.email}
            />
          </div>
        </div>
        <div className="grid lg:grid-cols-2 mt-2 gap-x-10 lg:gap-y-5 lg:mt-4">
          <ContactRequestType />
          {/* Phone number field */}
          <ContactFormPhone
            name="phoneNumber"
            placeholder="Enter your phone number"
            value={formik.values.phoneNumber}
            onchange={(value) => formik.setFieldValue("phoneNumber", value)}
            onblur={formik.handleBlur} // Pass Formik's handleBlur
            touched={!!formik.touched.phoneNumber}
            label="Phone Number*"
            errorText={formik.errors.phoneNumber}
          />
        </div>
        <div className="mt-4 lg:mt-6">
          <ContactFormLabel id="Message" label="Message*" />
          <ContactFormInput
            onblur={formik.handleBlur}
            onchange={formik.handleChange}
            name="Message"
            id="Message"
            textarea={true}
            value={formik.values.Message}
            placeholder="Enter your message here"
            type=""
            touched={!!formik.touched.Message && !!formik.errors.Message}
            errorText={formik.errors.Message}
          />
        </div>
        {status.state === "success" && (
          <p
            role="status"
            className="mt-4 rounded-2xl bg-[#EBF4E1] px-4 py-3 text-[#0D6032] font-aventa_Medium"
          >
            Thank you! Your message has been sent. We&apos;ll get back to you soon.
          </p>
        )}
        {status.state === "error" && (
          <p
            role="alert"
            className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-red-700 font-aventa_Medium"
          >
            {status.message}
          </p>
        )}
        <ContactSubmitButton
          type="submit"
          text={formik.isSubmitting ? "Sending..." : "Submit"}
          isValid={formik.isValid && !formik.isSubmitting}
          dirty={formik.dirty}
        />
      </form>
    </section>
  );
}
