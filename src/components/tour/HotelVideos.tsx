"use client";

import { useState } from "react";
import Image from "next/image";

// The preview picture YouTube keeps for every video. Not all videos have the large one: YouTube
// then sends a tiny grey picture (120px wide) instead, and we use `fallback`.
// "sddefault" is sharper, but has black bars above and below that only a 16:9 box hides.
export function VideoPreview({ id, fallback }: { id: string; fallback: "sddefault" | "mqdefault" }) {
  const [size, setSize] = useState<string>("maxresdefault");
  return (
    <>
      <Image
        unoptimized
        src={`https://i.ytimg.com/vi/${id}/${size}.jpg`}
        onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) setSize(fallback); }}
        onError={() => setSize(fallback)}
        alt=""
        fill
        className="object-cover"
      />
      <span className="absolute inset-0 bg-black/20" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-saffron-500 text-brand-900 shadow-xl transition group-hover:scale-110">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1 h-7 w-7"><path d="M6 4l14 8-14 8z" /></svg>
      </span>
    </>
  );
}

// Plays on our page. YouTube is only loaded once the visitor presses play.
export function HotelVideos({ hotel, videos }: { hotel: string; videos: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { id, title } = videos[current];

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-brand-950">
        {playing ? (
          <iframe
            key={id}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={`${hotel}: ${title}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0">
            <VideoPreview key={id} id={id} fallback="sddefault" />
          </button>
        )}
      </div>
      {videos.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {videos.map((v, i) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={i === current}
              onClick={() => { setCurrent(i); setPlaying(true); }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${i === current ? "bg-brand-800 text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-100"}`}
            >
              {v.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
