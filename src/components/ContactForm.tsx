"use client";

import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";

interface Props {
  tours?: { _id: string; title: string }[];
  defaultTour?: string;
  defaultMessage?: string;
}

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ tours = [], defaultTour, defaultMessage }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = formRef.current!;
    const data = new FormData(form);
    const required = ["name", "email", "message"];
    for (const f of required) {
      if (!String(data.get(f) || "").trim()) {
        setStatus("error");
        setErrMsg("Please fill in all required fields.");
        return;
      }
    }
    const email = String(data.get("email"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrMsg("Please enter a valid email address.");
      return;
    }
    // Honeypot spam protection
    if (String(data.get("company") || "").length > 0) {
      setStatus("success");
      return;
    }

    if (!SERVICE || !TEMPLATE || !PUBLIC_KEY) {
      setStatus("error");
      setErrMsg(
        "Email service is not configured yet. Please email us directly for now."
      );
      return;
    }

    try {
      setStatus("sending");
      setErrMsg("");
      await emailjs.sendForm(SERVICE, TEMPLATE, form, { publicKey: PUBLIC_KEY });
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrMsg("Something went wrong sending your enquiry. Please try again.");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name *" name="name" required />
        <Field label="Email *" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
        <Field label="Subject" name="subject" />
      </div>

      {tours.length > 0 && (
        <label className="block">
          <span className="text-sm font-medium text-brand-800">Interested tour (optional)</span>
          <select
            name="tour"
            defaultValue={defaultTour || ""}
            className="mt-1 w-full rounded-lg border-brand-200 bg-white border px-4 py-3 text-brand-900 focus:ring-2 focus:ring-saffron-400 focus:border-saffron-400"
          >
            <option value="">— Select a tour —</option>
            {tours.map((t) => (
              <option key={t._id} value={t.title}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="block">
        <span className="text-sm font-medium text-brand-800">Your message *</span>
        <textarea
          name="message"
          defaultValue={defaultMessage ? `${defaultMessage}\n\n` : ""}
          rows={6}
          required
          className="mt-1 w-full rounded-lg border-brand-200 bg-white border px-4 py-3 text-brand-900 focus:ring-2 focus:ring-saffron-400 focus:border-saffron-400"
          placeholder="Tell us about your travel dates, group size and interests…"
        />
      </label>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      {status === "success" && (
        <p className="rounded-lg bg-brand-100 border border-brand-200 text-brand-800 px-4 py-3 text-sm">
          Thank you! Your enquiry has been sent. We’ll reply within 24 hours.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-saffron-100 border border-saffron-200 text-saffron-800 px-4 py-3 text-sm">
          {errMsg}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-brand-800">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-lg border-brand-200 bg-white border px-4 py-3 text-brand-900 focus:ring-2 focus:ring-saffron-400 focus:border-saffron-400"
      />
    </label>
  );
}
