"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { Arrow } from "@/components/tour/HotelPhotos";

const SHOWN = 5;

// One big photo and four small ones. Clicking a photo opens all of them, full screen.
export function HotelGallery({ hotel, photos }: { hotel: string; photos: { small: string; large: string; width?: number }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const turn = (by: number) => setCurrent((c) => ((c ?? 0) + by + photos.length) % photos.length);

  const many = photos.length >= SHOWN;
  const firstIsWide = many || photos.length % 2 === 1;
  const hidden = photos.length - SHOWN;

  return (
    <>
      <div className={`grid grid-cols-2 gap-3 ${many ? "md:grid-cols-4" : ""}`}>
        {photos.slice(0, SHOWN).map((p, i) => (
          <button
            key={p.small}
            type="button"
            aria-label={`Open photo ${i + 1} of ${photos.length}`}
            onClick={() => { setCurrent(i); dialog.current?.showModal(); }}
            className={`group relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-100 ${i === 0 && firstIsWide ? "col-span-2" : ""} ${i === 0 && many ? "md:row-span-2 md:aspect-auto" : ""}`}
          >
            <Photo src={p.small} alt={`${hotel}, photo ${i + 1}`} fill sizes={i === 0 || !many ? "(min-width:1024px) 60vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="object-cover transition duration-500 group-hover:scale-105" />
            {i === SHOWN - 1 && hidden > 0 && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-lg font-semibold text-white">+{hidden} more</span>
            )}
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={`Photos of ${hotel}`}
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") turn(-1);
          if (e.key === "ArrowRight") turn(1);
        }}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/95 p-0 text-white"
      >
        {current !== null && (
          <>
            {/* Not larger than the photo really is, so a small one stays sharp. */}
            <div className="absolute inset-4 mx-auto md:inset-16" style={{ maxWidth: photos[current].width }}>
              <Photo key={photos[current].large} src={photos[current].large} alt={`${hotel}, photo ${current + 1}`} fill sizes="100vw" className="object-contain" />
            </div>
            {photos.length > 1 && (
              <>
                <Arrow side="left" label="Previous photo" onClick={() => turn(-1)} />
                <Arrow side="right" label="Next photo" onClick={() => turn(1)} />
              </>
            )}
            <p className="absolute inset-x-0 bottom-4 text-center text-sm">{current + 1} / {photos.length}</p>
          </>
        )}
        <form method="dialog" className="absolute right-4 top-4">
          <button className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-900 hover:bg-saffron-500">Close ✕</button>
        </form>
      </dialog>
    </>
  );
}
