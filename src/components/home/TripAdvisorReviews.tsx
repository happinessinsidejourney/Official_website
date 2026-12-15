"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SlideArrows } from "@/components/home/SlideArrows";

const WIDGET_ID = "917";

// Globals created by TripAdvisor's script.
type TaWindow = Window & { taValidate?: () => void; taValList?: unknown[]; taValIndex?: number };

// TripAdvisor's free "review snippets" widget. Their script fills the container with
// the latest reviews. Until that happens, or if TripAdvisor is blocked or has nothing
// to show, visitors see a link to the reviews instead.
export function TripAdvisorReviews({ url }: { url: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [row, setRow] = useState<HTMLElement | null>(null); // the list of reviews, once drawn
  const locationId = url.match(/-d(\d+)-/)?.[1];

  useEffect(() => {
    const el = box.current;
    if (!el || !locationId) return;

    const target = document.createElement("div");
    target.id = `TA_selfserveprop${WIDGET_ID}`;
    target.className = "TA_selfserveprop";
    el.replaceChildren(target);

    const changes = new MutationObserver(() => {
      const list = target.querySelector<HTMLElement>(".widSSPBullet");
      // Their script sometimes draws everything a second time, so prepare each new list.
      if (!list?.children.length || list.classList.contains("photo-row")) return;
      list.classList.add("photo-row");
      // A second set of the same cards lets the row slide round without an end.
      for (const card of [...list.children]) {
        const copy = card.cloneNode(true) as HTMLElement;
        copy.setAttribute("aria-hidden", "true");
        copy.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
        list.append(copy);
      }
      setRow(list);
    });
    changes.observe(target, { childList: true, subtree: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.jscache.com/wejs?${new URLSearchParams({
      wtype: "selfserveprop",
      uniq: WIDGET_ID,
      locationId,
      lang: "en_US",
      rating: "true",
      nreviews: "4",
      writereviewlink: "true",
      popIdx: "false",
      iswide: "true", // longer extracts; globals.css makes it fit any screen
      border: "false",
      display_version: "2",
    })}`;

    // Their script draws the widget on the page's load event, which may have passed
    // already or be held up by slow photos, so run that step ourselves once it's ready.
    const w = window as TaWindow;
    let tries = 0;
    let poll: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      document.body.appendChild(script);
      poll = setInterval(() => {
        if (w.taValidate && w.taValIndex) {
          clearInterval(poll);
          w.taValidate();
          // Clear the queue so revisiting the page doesn't draw the widget twice.
          w.taValList = [];
          w.taValIndex = 0;
        } else if (++tries > 480) { // two minutes, for slow connections
          clearInterval(poll);
        }
      }, 250);
    };

    // Only contact TripAdvisor when the visitor scrolls near this section.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        start();
      },
      { rootMargin: "1200px" },
    );
    near.observe(el.parentElement ?? el);

    return () => {
      near.disconnect();
      changes.disconnect();
      clearInterval(poll);
      script.remove();
      setRow(null);
      el.replaceChildren();
    };
  }, [locationId]);

  return (
    <div>
      {!row && (
        <a href={url} target="_blank" rel="noreferrer" className="mx-auto flex min-h-48 max-w-2xl flex-col items-center justify-center gap-2 rounded-2xl bg-white p-6 text-center text-brand-900 shadow-xl hover:underline">
          <span className="text-2xl font-bold">Read our guest reviews</span>
          <span className="text-lg text-brand-700">See what travellers say about their trips with us on Tripadvisor.</span>
        </a>
      )}
      {/* Laid out as one card per review by the .ta-reviews rules in globals.css. */}
      <div className={row ? "" : "h-0 overflow-hidden"}>
        <div ref={box} className="ta-reviews" />
      </div>
      {row?.parentElement && createPortal(<SlideArrows row={() => row} label="reviews" />, row.parentElement)}
    </div>
  );
}
