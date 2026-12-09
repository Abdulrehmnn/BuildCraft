"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Residential Construction",
  "Commercial Construction",
  "Renovation & Remodeling",
  "Interior Design",
  "Architecture & Planning",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleNewsletter = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Subscription failed");
      }

      setStatus("ok");
      setMessage(data.message || "Subscribed!");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <footer className="bg-[#0A0B0E] text-slate-400 border-t border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 py-12 sm:py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-serif text-xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-xs font-sans font-bold text-slate-950 shadow-sm">
              BC
            </span>
            <span>
              <span className="text-white">Build</span>
              <span className="text-accent">Craft</span>
            </span>
          </Link>
          <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Building excellence since 1999. Premium construction services for
            residential, commercial, and industrial projects.
          </p>
          <div className="mt-5 flex gap-2.5">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Twitter, label: "Twitter" },
              { icon: Instagram, label: "Instagram" },
              { icon: Linkedin, label: "LinkedIn" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18191E] border border-white/10 text-slate-400 transition-all hover:bg-accent hover:text-slate-950 hover:border-accent active:scale-90 cursor-pointer"
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold text-white">Quick Links</p>
          <ul className="flex flex-col gap-2.5 text-xs sm:text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="transition-colors hover:text-accent">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold text-white">Services</p>
          <ul className="flex flex-col gap-2.5 text-xs sm:text-sm">
            {services.map((s) => (
              <li key={s}>
                <Link href="/services" className="transition-colors hover:text-accent">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold text-white">Newsletter</p>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
            Subscribe for the latest updates on our projects and industry
            insights.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="flex overflow-hidden rounded-lg border border-white/15 bg-[#14151B]"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus("idle");
              }}
              required
              placeholder="Your email"
              className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-xs sm:text-sm text-white outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-accent px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer shrink-0 active:scale-95 disabled:opacity-70"
            >
              {status === "loading" ? "..." : "Join"}
            </button>
          </form>
          {message && (
            <p
              className={`mt-2 text-xs ${
                status === "ok" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:px-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 BuildCraft Construction. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-colors hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
