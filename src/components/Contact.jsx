
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";

const Contact = ({ pageHeading = false }) => {
  const Heading = pageHeading ? "h1" : "h2";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus("");

    try {
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_CONTACT_US,
        {
          ...formData,
          title: "New Website Inquiry",
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        }
      );

      if (result.status === 200) {
        setIsSuccess(true);
        window.dispatchEvent(new CustomEvent("rcss-lead-success", { detail: "contact" }));
        setStatus("Message sent successfully! Our team will contact you shortly.");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("EmailJS Contact Form Error:", error);

      setIsSuccess(false);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative py-16">
      {/* ===== DARK BACKGROUND IMAGE ===== */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/contact-bg.jpg"
          alt="Contact Rakshak Command Security Services"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4">
        {/* ===== HEADING ===== */}
        <div className="text-center mb-10">
          <Heading className="text-3xl md:text-4xl font-extrabold text-white">
            {pageHeading ? "Contact Rakshak Command Security Services" : "Send Your Inquiry"}
          </Heading>

          <p className="mt-3 text-gray-300">
            Our team will get back to you shortly.
          </p>
        </div>

        {/* ===== CONTACT FORM ===== */}
        <div className="rounded-lg shadow-lg p-8 md:p-10 max-w-2xl mx-auto bg-white/80 backdrop-blur-sm">
          <form onSubmit={handleSubmit}>
            <div className="space-y-5">

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" aria-label="Full name" autoComplete="name"
                required
                className="w-full text-black bg-white px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email" aria-label="Email address" autoComplete="email"
                required
                className="w-full px-4 py-2 text-black bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number" aria-label="Phone number" autoComplete="tel"
                required
                className="w-full px-4 py-2 text-black bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message" aria-label="Inquiry message"
                rows="4"
                required
                className="w-full px-4 py-2 text-black bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <p className="text-sm text-gray-700">We use your details to respond to this inquiry. <Link href="/privacy" className="underline">Privacy notice</Link>.</p>
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSending}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-8 rounded-md transition-colors cursor-pointer pointer-events-auto disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </div>

            </div>
          </form>

          {status && (
            <p
              role="status"
              className={`mt-4 text-center font-medium ${
                isSuccess ? "text-green-600" : "text-red-600"
              }`}
            >
              {status}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
