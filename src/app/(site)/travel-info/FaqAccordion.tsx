"use client";

import { useState } from "react";

export function FaqAccordion({
  faqs,
}: {
  faqs: { _id: string; question: string; answer: string }[];
}) {
  const [open, setOpen] = useState<string | null>(faqs[0]?._id || null);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((f) => {
        const isOpen = open === f._id;
        return (
          <div key={f._id} className="rounded-xl bg-white border border-brand-100 overflow-hidden">
            <button
              onClick={() => setOpen(isOpen ? null : f._id)}
              className="w-full flex items-center justify-between px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg text-brand-900">{f.question}</span>
              <span className={`text-saffron-600 text-2xl transition-transform ${isOpen ? "rotate-45" : ""}`}>
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-brand-700/85 leading-relaxed">{f.answer}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
