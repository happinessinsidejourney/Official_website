"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FULL_WIDTH, Photo } from "@/components/Photo";
import { imageSrc } from "@/lib/utils";
import type { HeroSlide } from "@/lib/types";

const FALLBACK: HeroSlide[] = [
  {
    headline: "Discover the Last Himalayan Kingdom",
    subheadline:
      "Curated journeys through Bhutan — monasteries carved into cliffs, prayer flags on misty passes, warmth in every welcome.",
    ctaLabel: "Explore Our Tours",
    ctaHref: "/tours",
  },
];

const SLIDE_MS = 5000;

export function Hero({ slides }: { slides?: HeroSlide[] }) {
  const items = slides && slides.length ? slides : FALLBACK;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length < 2) return;
    // Restarts whenever the slide changes, so clicking a dot gives that slide its full time.
    const t = setTimeout(() => setI((x) => (x + 1) % items.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, items.length]);

  // Photo-only slides keep the default text.
  const slide = items[i] ?? items[0];
  const cur = slide.headline ? slide : { ...FALLBACK[0], ...slide, headline: FALLBACK[0].headline, subheadline: slide.subheadline || FALLBACK[0].subheadline };

  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        {items.map((s, idx) => {
          const url = imageSrc(s.image, 2400);
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
                idx === i ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: "linear-gradient(135deg, #0b2a55 0%, #2c5385 60%, #5f8abb 100%)",
                transform: idx === i ? "scale(1.05)" : "scale(1)",
                transition: "opacity 1.5s ease-out, transform 8s ease-out",
              }}
            >
              {url && <Photo src={url} alt="" fill priority={idx === 0} sizes={FULL_WIDTH} className="object-cover" />}
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/70" />
      </div>

      <div className="relative z-10 container-wide h-full flex flex-col justify-end pb-20 md:pb-28 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-saffron-300 mb-4 fade-in">
          Happiness Inside Journey
        </p>
        <h1 key={cur.headline} className="fade-in font-display text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-[1.05]">
          {cur.headline}
        </h1>
        {cur.subheadline && (
          <p key={cur.subheadline} className="fade-in mt-5 max-w-2xl text-lg md:text-xl text-white/90">
            {cur.subheadline}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={cur.ctaHref || "/tours"} className="btn-primary">
            {cur.ctaLabel || "Explore Tours"}
          </Link>
          <Link href="/contact" className="btn-ghost">Plan Your Journey</Link>
        </div>

        {items.length > 1 && (
          <div className="mt-10 flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1 rounded-full transition-all ${
                  idx === i ? "w-10 bg-saffron-400" : "w-4 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
