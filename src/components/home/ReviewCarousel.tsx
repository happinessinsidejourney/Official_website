"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icons";
import { imageSrc } from "@/lib/utils";
import type { Testimonial } from "@/lib/types";

export function ReviewCarousel({ reviews }: { reviews: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [can, setCan] = useState({ back: true, next: true });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    if (reviews.length > 1) {
      setCan({ back: true, next: true });
    } else {
      setCan({ back: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    }
  }, [reviews.length]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, reviews.length]);

  const move = useCallback((direction: 1 | -1) => {
    const el = track.current;
    const cards = el?.children as HTMLCollectionOf<HTMLElement> | undefined;
    if (!el || !cards || cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const lap = cards[Math.floor(cards.length / 2)].offsetLeft - cards[0].offsetLeft;
    if (direction === 1 && el.scrollLeft >= lap - 4) el.scrollTo({ left: el.scrollLeft - lap, behavior: "instant" });
    if (direction === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollLeft + lap, behavior: "instant" });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reducedMotion ? "instant" : "smooth" });
  }, []);

  useEffect(() => {
    if (reviews.length < 2) return;
    const interval = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(interval);
  }, [move, reviews.length]);

  const displayedReviews = reviews.length > 1 ? [...reviews, ...reviews] : reviews;

  return (
    <div className="relative">
      <ul ref={track} onScroll={update} className="flex snap-x snap-mandatory items-start gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {displayedReviews.map((r, i) => (
          <li key={`${r._id}-${i}`} aria-hidden={i >= reviews.length || undefined} className="w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
            <ReviewCard r={r} />
          </li>
        ))}
      </ul>
      {(can.back || can.next) && (
        <div className="mt-4 flex justify-center gap-4 sm:mt-0">
          <Arrow side="left" disabled={!can.back} onClick={() => move(-1)} />
          <Arrow side="right" disabled={!can.next} onClick={() => move(1)} />
        </div>
      )}
    </div>
  );
}

function Arrow({ side, disabled, onClick }: { side: "left" | "right"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous reviews" : "More reviews"}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-900 shadow-lg ring-1 ring-brand-100 transition hover:bg-saffron-500 disabled:opacity-40 disabled:hover:bg-white sm:absolute sm:top-40 sm:z-10 sm:disabled:invisible ${
        side === "left" ? "sm:-left-5" : "sm:-right-5"
      }`}
    >
      <Icon name="arrow" className={`h-4 w-4 ${side === "left" ? "rotate-180" : ""}`} />
    </button>
  );
}

function ReviewCard({ r }: { r: Testimonial }) {
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  const photo = imageSrc(r.photo, 160, 160);
  const rating = r.rating ? Math.round(r.rating) : 0;
  const date = r.date && new Date(`${r.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  useEffect(() => {
    const el = text.current;
    if (!el || open) return;
    const check = () => setClipped(el.scrollHeight > el.clientHeight + 2);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [open, r.quote]);

  return (
    <article className="flex min-h-[22rem] flex-col rounded-3xl bg-white p-7 text-brand-900 shadow-xl">
      <div className="flex items-center gap-4">
        {photo ? (
          <Image src={photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
        ) : (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl font-semibold">{r.name.charAt(0)}</span>
        )}
        <div>
          <p className="text-lg font-semibold leading-tight">{r.name}</p>
          <p className="text-sm text-brand-600">{[r.country, date].filter(Boolean).join(" · ")}</p>
        </div>
      </div>

      {rating > 0 && (
        <p className="mt-5 text-2xl leading-none tracking-wide text-saffron-500" role="img" aria-label={`${rating} out of 5 stars`}>
          {"★".repeat(rating)}
          <span className="text-brand-100">{"★".repeat(5 - rating)}</span>
        </p>
      )}
      {r.title && <h3 className="mt-3 text-lg font-bold leading-snug">{r.title}</h3>}
      <p ref={text} className={`mt-1 whitespace-pre-line leading-relaxed text-brand-800 ${open ? "" : "line-clamp-4"}`}>{r.quote}</p>
      {(clipped || open) && (
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="mt-1 self-start font-medium text-saffron-600 hover:underline">
          {open ? "Show less" : "Read more"}
        </button>
      )}

      {r.sourceUrl && (
        <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold hover:underline">
          View original review <Icon name="arrow" className="h-3.5 w-3.5" />
        </a>
      )}
    </article>
  );
}
