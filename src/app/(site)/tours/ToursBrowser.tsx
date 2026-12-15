"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TourCard } from "@/components/TourCard";
import type { TourSummary } from "@/lib/types";

const CATEGORIES = [
  "all",
  "cultural",
  "trekking",
  "festival",
  "photography",
  "honeymoon",
  "luxury",
];

export function ToursBrowser({ tours }: { tours: TourSummary[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const router = useRouter();
  const params = useSearchParams();
  const place = params.get("place") || "";
  const date = params.get("date") || "";
  const travellers = params.get("travellers") || "";
  const trip = [
    place,
    date,
    travellers && `${travellers} ${travellers === "1" ? "traveler" : "travelers"}`,
  ].filter(Boolean);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const where = place.trim().toLowerCase();
    return tours.filter((t) => {
      const matchesCat = cat === "all" || t.category === cat;
      const matchesQ =
        !term ||
        t.title.toLowerCase().includes(term) ||
        (t.summary || "").toLowerCase().includes(term);
      const matchesPlace =
        !where || [t.title, t.summary || "", ...(t.destinations || [])].some((x) => x.toLowerCase().includes(where));
      return matchesCat && matchesQ && matchesPlace;
    });
  }, [tours, q, cat, place]);

  return (
    <div>
      {trip.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-50 px-6 py-4 text-brand-900">
          <p><span className="font-semibold">Your trip:</span> {trip.join(" · ")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => router.replace("/tours", { scroll: false })} className="underline">Clear</button>
            <Link href={`/contact?${params.toString()}`} className="btn-primary !py-2 !px-5">Enquire with these details</Link>
          </div>
        </div>
      )}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-10">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tours…"
          className="w-full lg:w-80 rounded-full border border-brand-200 px-5 py-3 focus:ring-2 focus:ring-saffron-400 focus:border-saffron-400"
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition ${
                cat === c
                  ? "bg-brand-800 text-white"
                  : "bg-brand-50 text-brand-700 hover:bg-brand-100"
              }`}
            >
              {c === "all" ? "All tours" : c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 rounded-2xl bg-brand-50">
          <p className="text-brand-700">
            {tours.length === 0 ? "Our packages are being added. Contact us and we'll plan a trip for you." : "No tours match your filters."}
          </p>
          <button
            onClick={() => {
              setQ("");
              setCat("all");
              if (trip.length) router.replace("/tours", { scroll: false });
            }}
            className="mt-4 text-saffron-600 underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TourCard key={t._id} tour={t} />
          ))}
        </div>
      )}
    </div>
  );
}
