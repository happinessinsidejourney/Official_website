"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import type { TourSummary } from "@/lib/types";
import { formatDuration, imageSrc } from "@/lib/utils";

export function TourPackages({ tours }: { tours: TourSummary[] }) {
  const row = useRef<HTMLUListElement>(null);

  const move = useCallback((direction: -1 | 1) => {
    const el = row.current;
    if (!el) return;
    const cards = el.children as HTMLCollectionOf<HTMLElement>;
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const lap = cards[Math.floor(cards.length / 2)].offsetLeft - cards[0].offsetLeft;
    if (direction === 1 && el.scrollLeft >= lap - 4) el.scrollTo({ left: el.scrollLeft - lap, behavior: "instant" });
    if (direction === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollLeft + lap, behavior: "instant" });
    el.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, []);

  useEffect(() => {
    if (tours.length < 2) return;
    const interval = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(interval);
  }, [move, tours.length]);

  const displayedTours = tours.length > 1 ? [...tours, ...tours] : tours;

  return (
    <div className="relative min-w-0">
      <ul ref={row} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {displayedTours.map((tour, i) => {
          const img = imageSrc(tour.coverImage, 800, 960);
          const duration = formatDuration(tour) || "Flexible";
          const copy = i >= tours.length;
          return (
            <li key={`${tour._id}-${i}`} aria-hidden={copy || undefined} className="w-[85%] shrink-0 snap-start sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)]">
              <Link href={`/tours/${tour.slug.current}`} tabIndex={copy ? -1 : undefined} className="group block overflow-hidden rounded-2xl bg-white p-1.5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-brand-300 to-brand-700">
                  {img && <Photo src={img} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 85vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                </span>
                <span className="block px-3 py-5 text-center">
                  <span className="block text-xl font-semibold leading-snug text-brand-900">{tour.title}</span>
                  <span className="mt-1 block text-lg text-brand-700">{duration}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {tours.length > 1 && (
        <>
          <button type="button" aria-label="Previous tour package" onClick={() => move(-1)} className="absolute left-3 top-[42%] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-lg hover:bg-saffron-500">
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <button type="button" aria-label="Next tour package" onClick={() => move(1)} className="absolute right-3 top-[42%] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-lg hover:bg-saffron-500">
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}
