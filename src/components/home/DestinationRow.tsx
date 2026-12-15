"use client";

import { useRef } from "react";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { SlideArrows } from "@/components/home/SlideArrows";

export type DestinationCard = { name: string; tagline?: string; img?: string };

export function DestinationRow({ destinations }: { destinations: DestinationCard[] }) {
  const row = useRef<HTMLUListElement>(null);
  return (
    <div className="relative">
      <ul ref={row} className="photo-row">
        {/* Twice, so the row can slide round without an end. */}
        {[...destinations, ...destinations].map((d, i) => {
          const copy = i >= destinations.length;
          return (
            <li key={i} aria-hidden={copy || undefined}>
              <Link
                href={`/tours?place=${encodeURIComponent(d.name)}`}
                tabIndex={copy ? -1 : undefined}
                className="group relative isolate flex h-full items-end overflow-hidden rounded bg-gradient-to-br from-brand-400 to-brand-800"
              >
                {d.img ? (
                  <Photo src={d.img} alt="" fill sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 85vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <Icon name="mountain" strokeWidth={0.6} className="absolute inset-x-0 top-20 -z-20 mx-auto h-40 w-40 text-white/40" />
                )}
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 via-50% to-transparent" />
                <span className="photo-row-label"><Icon name="pin" className="h-4 w-4" /> Destination</span>
                <span className="block p-6 pb-8 text-white">
                  <span className="block font-display text-2xl font-bold">{d.name}</span>
                  {d.tagline && <span className="mt-2 block leading-relaxed text-white/90">{d.tagline}</span>}
                  <span className="mt-4 inline-flex items-center font-semibold text-saffron-400">
                    Explore <Icon name="arrow" className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <SlideArrows row={() => row.current} label="destinations" />
    </div>
  );
}
