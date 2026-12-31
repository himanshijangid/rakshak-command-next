
"use client";

import { useState, useEffect } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { Download, Smartphone } from "lucide-react";

/* ===== SLIDER IMAGES ===== */

const desktopImages = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
];

const mobileImages = [
  "/images/hero-mob-1.jpg",
  "/images/hero-mob-2.jpg",
  "/images/hero-mob-3.jpg",
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  user_message: "",
};

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setCurrentSlide((i) => (i + 1) % desktopImages.length);
    }, 4000);

    return () => clearInterval(t);
  }, []);

  /* ===== MODAL ===== */

  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function openModal() {
    setStatus("");
    setIsSuccess(false);
    setIsOpen(true);
  }

  function closeModal() {
    if (loading) return;
    setIsOpen(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((f) => ({
      ...f,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    if (!form.name || !form.phone || !form.email || !form.service) {
      setIsSuccess(false);
      setStatus("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_INQUIRY_FORM,
        {
          ...form,
          title: "New Security Service Inquiry",
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        }
      );

      if (result.status === 200) {
        setIsSuccess(true);
        window.dispatchEvent(new CustomEvent("rcss-lead-success", { detail: "hero" }));
        setStatus(
          "Inquiry sent successfully! Our team will contact you shortly."
        );
        setForm(initialForm);
      }
    } catch (error) {
      console.error("EmailJS Inquiry Form Error:", error);

      setIsSuccess(false);
      setStatus("Failed to send inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex flex-col min-h-[calc(100vh-72px)] md:min-h-[600px]">

      {/* Responsive art direction: a single picture per slide instead of duplicate mobile/desktop requests. */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="flex h-full transition-transform duration-1000 motion-reduce:transition-none" style={{transform: `translateX(-${currentSlide * 100}%)`}}>
          {desktopImages.map((image, index) => {
            const mobile = getImageProps({src: mobileImages[index], alt: "", fill: true, sizes: "100vw"}).props;
            const desktop = getImageProps({src: image, alt: "", fill: true, sizes: "100vw"}).props;
            return <div key={image} className="relative w-full h-full shrink-0">
              <picture>
                <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
                <img {...mobile} alt="" className="object-cover" loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} />
              </picture>
            </div>;
          })}
        </div>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* ===== HERO CONTENT ===== */}
      <section className="flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-4 pt-8 pb-12 md:pt-20 md:pb-20 text-white">

          <p className="text-3xl md:text-5xl font-extrabold uppercase">
            Your Safety <br />
            <span className="text-yellow-400">
              Our Responsibility
            </span>
          </p>

          <h1 className="mt-5 max-w-xl text-xl md:text-2xl font-semibold text-gray-100">Professional Security Guard Services in Jaipur</h1>
          <p className="mt-2 max-w-xl text-gray-200">Trusted &amp; verified guards • Ex-servicemen-led management • 24×7 security operations</p>

          <div className="mt-7 flex gap-3 flex-wrap">
            <a
              href="https://wa.me/918003001702"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md hover:scale-105 transition"
            >
              Chat on WhatsApp
            </a>

            <button
              type="button"
              onClick={openModal}
              className="px-6 py-3 border border-yellow-400 rounded-md hover:bg-yellow-400 hover:text-black font-semibold transition"
            >
              Inquiry Form
            </button>
          </div>

          {/* ===== GUARD APP INSTALL ===== */}
          <div className="mt-4 inline-flex max-w-full flex-wrap items-center gap-3 rounded-md border border-yellow-400/50 bg-black/65 px-3 py-2.5 sm:gap-4 sm:px-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white sm:text-base">
              <Smartphone className="h-5 w-5 shrink-0 text-yellow-400" aria-hidden="true" />
              RCSS Guard App
            </div>
            <a
              href="/download/guard-app"
              aria-label="Install RCSS Guard App for Android or iPhone"
              onClick={(event) => {
                if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) {
                  event.preventDefault();
                  window.location.assign("https://rakshak-command-operations.laceyorbit2048.chatgpt.site/guard?install=ios");
                }
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-yellow-400 px-3 py-2 text-sm font-bold text-black transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Install Now
            </a>
          </div>
        </div>
      </section>

      {/* ===== LIVE TICKER ===== */}
      <LiveTicker />

      {/* ===== INQUIRY FORM MODAL ===== */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Security Service Inquiry Form"
        >
          <div
            onClick={closeModal}
            className="absolute inset-0 bg-black/60"
          />

          <div className="bg-white p-6 rounded-md z-10 w-full max-w-md">
            <form onSubmit={handleSubmit} className="space-y-3">

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border p-2 text-black bg-white placeholder-gray-500"
                placeholder="Name" aria-label="Full name" autoComplete="name"
              />

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full border p-2 text-black bg-white placeholder-gray-500"
                placeholder="Phone" aria-label="Phone number" autoComplete="tel"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border p-2 text-black bg-white placeholder-gray-500"
                placeholder="Email" aria-label="Email address" autoComplete="email"
              />

              <select
                name="service" aria-label="Select security service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full border p-2 text-black bg-white"
              >
                <option value="">Select Service</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Hotel / Hospitality</option>
                <option>Industrial</option>
                <option>Bouncers / Doorman</option>
                <option>Event</option>
                <option>VIP</option>
              </select>

              <textarea
                name="user_message"
                value={form.user_message}
                onChange={handleChange}
                className="w-full border p-2 text-black bg-white placeholder-gray-500"
                placeholder="Message" aria-label="Optional inquiry message"
              />

              <p className="text-xs text-gray-700">We use your details to respond to this inquiry. <Link href="/privacy" className="underline">Privacy notice</Link>.</p>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-400 py-2 font-semibold text-black disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Submit"}
              </button>

              {status && (
                <p
                  role="status"
                  className={`text-center ${
                    isSuccess ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {status}
                </p>
              )}

              {isSuccess && (
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full text-center text-black underline"
                >
                  Close
                </button>
              )}

            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= LIVE TICKER ================= */

function LiveTicker() {
  const badges = [
    { text: "HIRING", cls: "hiring" },
    { text: "VIP SECURITY", cls: "vip" },
    { text: "UPDATE", cls: "update" },
    { text: "URGENT", cls: "urgent" },
  ];

  const [index, setIndex] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const b = setInterval(() => {
      setIndex((i) => (i + 1) % 4);
    }, 2500);

    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      const now = new Date();

      setTime(
        now.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    }, 1000);

    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative bg-yellow-400 overflow-hidden py-2">
      <div
        className="ticker-track flex w-max"
        style={{
          animation: "slideRTL 25s linear infinite",
        }}
      >
        <TickerRow badges={badges} index={index} time={time} />
        <TickerRow badges={badges} index={index} time={time} />
      </div>

      <style>{`
        @keyframes slideRTL {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .badge {
          min-width: 120px;
          text-align: center;
          box-shadow: 0 0 14px rgba(0,0,0,0.4);
          animation: blink 1.2s infinite;
        }

        .hiring { background:#16a34a; }

        .vip {
          background:linear-gradient(135deg,#facc15,#a16207);
          color:#000;
        }

        .update { background:#2563eb; }

        .urgent { background:#dc2626; }

        @keyframes blink {
          0%,100% { opacity:1; }
          50% { opacity:.5; }
        }
      `}</style>
    </div>
  );
}

function TickerRow({ badges, index, time }) {
  return (
    <div className="flex items-center">

      <span
        className={`mx-3 px-4 py-1 text-xs font-extrabold rounded-full text-white badge ${badges[index].cls}`}
      >
        {badges[index].text}
      </span>

      <p className="mx-6 font-semibold text-black">
        🕒 {time}
      </p>

      <p className="mx-6 font-bold text-black">
        WE ARE HIRING SECURITY GUARDS – JAIPUR
      </p>

      <p className="mx-6 font-bold text-black">
        📞 CONTACT: +91-8003001702
      </p>

      <p className="mx-6 font-bold text-black">
        🛡️ PROFESSIONAL SECURITY SERVICES 24×7
      </p>

    </div>
  );
}
