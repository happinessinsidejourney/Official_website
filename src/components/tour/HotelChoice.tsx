"use client";

import { createContext, useContext, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { HotelPhotos } from "@/components/tour/HotelPhotos";
import { VideoPreview } from "@/components/tour/HotelVideos";

type Choice = { chosen: string[]; toggle: (hotel: string) => void };

const ChoiceContext = createContext<Choice>({ chosen: [], toggle: () => {} });

// Remembers the hotels a visitor picks, so every enquiry button can pass them on.
export function HotelChoiceProvider({ children }: { children: React.ReactNode }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const toggle = (hotel: string) => setChosen((c) => (c.includes(hotel) ? c.filter((h) => h !== hotel) : [...c, hotel]));
  return <ChoiceContext.Provider value={{ chosen, toggle }}>{children}</ChoiceContext.Provider>;
}

/** `hotel` is passed on as well, even if the visitor has not chosen it. */
export function EnquireLink({ tour, days, hotel, className, children }: { tour: string; days?: number; hotel?: string; className?: string; children: React.ReactNode }) {
  const { chosen } = useContext(ChoiceContext);
  const params = new URLSearchParams({ tour });
  if (days) params.set("days", String(days));
  new Set(hotel ? [...chosen, hotel] : chosen).forEach((h) => params.append("hotel", h));
  return <Link href={`/contact?${params}`} className={className}>{children}</Link>;
}

export function ChooseButton({ hotel, className = "" }: { hotel: string; className?: string }) {
  const { chosen, toggle } = useContext(ChoiceContext);
  const on = chosen.includes(hotel);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`Choose ${hotel}`}
      onClick={() => toggle(hotel)}
      className={`btn w-full border ${on ? "border-saffron-500 bg-saffron-500 text-brand-900" : "border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white"} ${className}`}
    >
      {on ? "✓ Chosen" : "Choose this hotel"}
    </button>
  );
}

/** The chosen hotels as a short line of text. */
export function ChosenList() {
  const { chosen } = useContext(ChoiceContext);
  return <p role="status" className="mt-4 text-sm text-brand-700 empty:hidden">{chosen.length > 0 && <><b>You chose:</b> {chosen.join(" · ")}</>}</p>;
}

// Stays at the bottom of the screen while the visitor looks through the hotels.
function ChosenHotels({ tour }: { tour: string }) {
  const { chosen } = useContext(ChoiceContext);
  if (!chosen.length) return null;
  return (
    <div role="status" className="sticky bottom-4 z-20 mt-6 flex flex-col gap-4 rounded-2xl bg-brand-900 p-5 text-white shadow-xl sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="block font-semibold">{chosen.length} {chosen.length === 1 ? "hotel" : "hotels"} chosen</span>
        <span className="line-clamp-2 text-sm text-brand-100">{chosen.join(" · ")}</span>
      </p>
      <EnquireLink tour={tour} className="btn-primary shrink-0">Enquire with {chosen.length === 1 ? "this hotel" : "these hotels"}</EnquireLink>
    </div>
  );
}

export type HotelCard = { key: string; name: string; href: string; place?: string; description?: string; photos: string[]; videoId?: string };

export function HotelPicker({ tour, hotels }: { tour: string; hotels: HotelCard[] }) {
  const { chosen } = useContext(ChoiceContext);
  return (
    <div>
      <ul className="grid gap-6 sm:grid-cols-2">
        {hotels.map((h) => (
          <li key={h.key} className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition ${chosen.includes(h.name) ? "ring-4 ring-saffron-500" : "ring-1 ring-brand-100"}`}>
            {!h.photos.length && h.videoId ? (
              <Link href={h.href} aria-label={`Watch the video of ${h.name}`} className="group relative block aspect-[4/3] overflow-hidden bg-brand-900">
                <VideoPreview id={h.videoId} fallback="mqdefault" />
              </Link>
            ) : (
              <HotelPhotos hotel={h.name} photos={h.photos} />
            )}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-semibold text-brand-900">
                <Link href={h.href} className="hover:text-saffron-600">{h.name}</Link>
              </h3>
              {h.place && <HotelPlace place={h.place} />}
              {h.description && <p className="mt-3 leading-relaxed text-brand-700">{h.description}</p>}
              <div className="mt-auto space-y-3 pt-5">
                <Link href={h.href} aria-label={`View ${h.name}`} className="btn w-full bg-brand-900 text-white hover:bg-brand-700">View hotel</Link>
                <ChooseButton hotel={h.name} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <ChosenHotels tour={tour} />
    </div>
  );
}

export function HotelPlace({ place }: { place: string }) {
  return (
    <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-saffron-700">
      <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0" /> <span className="sr-only">Location:</span> {place}
    </p>
  );
}
