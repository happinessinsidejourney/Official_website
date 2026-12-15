"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { Icon } from "@/components/Icons";
import { EnquireLink } from "@/components/tour/HotelChoice";
import { imageSrc } from "@/lib/utils";
import type { TourItinerary } from "@/lib/types";

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

// Lets visitors choose a trip length and read that day-by-day plan.
// Every plan is in the page, so search engines can read all of them.
export function ItineraryPicker({
  tour,
  itineraries,
  showPhotos,
}: {
  tour: string;
  itineraries: TourItinerary[];
  showPhotos: boolean;
}) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      {itineraries.length > 1 && (
      <div role="group" aria-label="Trip length" className={`mb-10 grid gap-4 ${itineraries.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {itineraries.map((it, i) => {
          const on = i === selected;
          return (
            <button
              key={it._key}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(i)}
              className={`rounded-2xl border-2 p-5 text-left transition ${
                on ? "border-brand-900 bg-brand-900 text-white shadow-soft" : "border-brand-200 bg-white text-brand-900 hover:border-brand-500"
              }`}
            >
              <span className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{it.days} days</span>
                <span className={`text-sm ${on ? "text-brand-100" : "text-brand-600"}`}>{it.nights} nights</span>
              </span>
              {it.tagline && <span className="mt-1 block font-semibold">{it.tagline}</span>}
              {it.route && <span className={`mt-2 block text-sm ${on ? "text-brand-100" : "text-brand-600"}`}>{it.route.join(" → ")}</span>}
            </button>
          );
        })}
      </div>
      )}

      {itineraries.map((it, i) => (
        <div key={it._key} hidden={i !== selected}>
          <h3 className="text-2xl font-bold text-brand-900">Your {it.days} days, day by day</h3>
          <ol className="ml-5 mt-6">
            {it.plan?.map((d, n) => (
              <li key={d._key} className="relative border-l-2 border-saffron-400 pb-5 pl-7 last:pb-0 sm:pl-8">
                <span className="absolute -left-[1.2rem] top-3 flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 font-bold text-brand-900">
                  {n + 1}
                </span>
                <details open={n === 0} className="group rounded-2xl border border-brand-100 bg-white shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 hover:bg-brand-50 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="sr-only">Day {n + 1}: </span>
                      <span className="block text-lg font-semibold text-brand-900">{d.title}</span>
                      {(d.walk || d.drive || d.stay) && (
                        <span className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand-600">
                          {d.walk && <span>Walk: {lowerFirst(d.walk)}</span>}
                          {d.drive && <span>Drive: {lowerFirst(d.drive)}</span>}
                          {d.stay && <span>Overnight: {d.stay}</span>}
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true" className="text-2xl leading-none text-saffron-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className={`gap-6 px-5 pb-6 pt-1 ${showPhotos && d.image ? "grid md:grid-cols-[1.6fr_1fr]" : ""}`}>
                    <div>
                      {d.summary && <p className="text-brand-800">{d.summary}</p>}
                      {d.stops && d.stops.length > 0 && (
                        <ul className="mt-4 space-y-3">
                          {d.stops.map((s) => (
                            <li key={s._key} className="flex gap-3">
                              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
                              <span>
                                <span className="font-semibold text-brand-900">{s.name}</span>
                                {s.note && <span className="block text-sm text-brand-700">{s.note}</span>}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {showPhotos && d.image && (
                      <div className="relative min-h-56 overflow-hidden rounded-xl">
                        <Photo src={imageSrc(d.image, 800)!} alt={d.image.alt || ""} fill sizes="(min-width:768px) 40vw, 150vw" className="object-cover" />
                      </div>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-50 p-6">
            <p className="text-brand-900">
              <span className="block text-lg font-semibold">Like this {it.days}-day plan?</span>
              Tell us your dates and we&apos;ll adjust it to suit you.
            </p>
            <EnquireLink tour={tour} days={it.days} className="btn-primary">
              Enquire about {it.days} days <Icon name="arrow" className="ml-2 h-4 w-4" />
            </EnquireLink>
          </div>
        </div>
      ))}
    </div>
  );
}
