"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { Icon } from "@/components/Icons";

export function HotelPhotos({ hotel, photos }: { hotel: string; photos: string[] }) {
  const [current, setCurrent] = useState(0);
  const turn = (by: number) => setCurrent((c) => (c + by + photos.length) % photos.length);

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-500 to-brand-900">
      {photos.length === 0 && <Icon name="mountain" strokeWidth={0.6} className="absolute inset-0 m-auto h-28 w-28 text-white/30" />}
      {photos.length > 0 && <Photo key={photos[current]} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" src={photos[current]} alt={`${hotel}, photo ${current + 1}`} fill className="object-cover" />}
      {photos.length > 1 && (
        <>
          <Arrow side="left" label={`Previous photo of ${hotel}`} onClick={() => turn(-1)} />
          <Arrow side="right" label={`Next photo of ${hotel}`} onClick={() => turn(1)} />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
            {current + 1} / {photos.length}
          </span>
        </>
      )}
    </div>
  );
}

export function Arrow({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-lg transition hover:bg-saffron-500 ${side === "left" ? "left-3" : "right-3"}`}
    >
      <Icon name="arrow" className={`h-4 w-4 ${side === "left" ? "rotate-180" : ""}`} />
    </button>
  );
}
