"use client";

import { useState, FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";

const info = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["1247 Construction Blvd, Suite 300", "New York, NY 10001"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (555) 234-5678"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@buildcraft.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon - Fri: 8:00 AM - 6:00 PM"],
  },
];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectDetails: string;
};

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  projectDetails: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError("");
  };

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.projectDetails.trim())
      newErrors.projectDetails = "Please tell us about your project";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSubmitError("");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="text-center">
          <p className="mb-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
            <span>—</span>
            <span>GET IN TOUCH</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Contact Us
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base text-gray-500 leading-relaxed px-2">
            Have a project in mind? We&apos;d love to hear from you and
            we&apos;ll respond within 24 hours.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 pt-2">
            <h3 className="text-xl font-bold text-slate-900">
              Let&apos;s Start a Conversation
            </h3>
            <p className="mt-2 text-sm text-gray-500 leading-relaxed">
              Whether you&apos;re planning a new build or renovation, we
              want to hear from you.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {info.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF6EA] text-accent">
                    <item.icon size={18} />
                  </div>
                  <div className="pt-0.5">
                    <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-xs sm:text-sm text-gray-500 mt-0.5">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#F8F9FA] p-5 sm:p-8 lg:p-10 shadow-sm border border-slate-100/80"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent ${
                      errors.firstName ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent ${
                      errors.lastName ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent ${
                    errors.email ? "border-red-400" : "border-slate-200"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div className="mt-4">
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (optional)"
                  className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="mt-4">
                <textarea
                  name="projectDetails"
                  value={form.projectDetails}
                  onChange={handleChange}
                  placeholder="Tell us about your project"
                  rows={4}
                  className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-gray-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent ${
                    errors.projectDetails ? "border-red-400" : "border-slate-200"
                  }`}
                />
                {errors.projectDetails && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.projectDetails}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-bold text-white shadow-md shadow-amber-500/15 transition-all hover:bg-amber-600 active:scale-[0.99] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {submitted && (
                <p className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-center text-sm font-semibold text-emerald-700">
                  Thanks! Your message has been sent — we&apos;ll get back to
                  you within 24 hours.
                </p>
              )}

              {submitError && (
                <p className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-center text-sm font-semibold text-red-600">
                  {submitError}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
