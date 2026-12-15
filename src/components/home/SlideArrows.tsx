"use client";

import { Icon } from "@/components/Icons";

// Slides a row of cards one card along, round and round. The row must hold its cards
// twice: when it reaches the second set it jumps back to the same spot in the first.
function slide(row: HTMLElement, direction: 1 | -1) {
  const cards = row.children as HTMLCollectionOf<HTMLElement>;
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  const lap = cards[cards.length / 2].offsetLeft - cards[0].offsetLeft;
  if (direction === 1 && row.scrollLeft >= lap - 4) row.scrollTo({ left: row.scrollLeft - lap, behavior: "instant" });
  if (direction === -1 && row.scrollLeft <= 4) row.scrollTo({ left: row.scrollLeft + lap, behavior: "instant" });
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  row.scrollBy({ left: direction * step, behavior: still ? "instant" : "smooth" });
}

// Not shown on phones, where people swipe.
export function SlideArrows({ row, label }: { row: () => HTMLElement | null | undefined; label: string }) {
  return ([-1, 1] as const).map((direction) => (
    <button
      key={direction}
      type="button"
      aria-label={`${direction === 1 ? "Next" : "Previous"} ${label}`}
      onClick={() => {
        const el = row();
        if (el && el.children.length > 2) slide(el, direction);
      }}
      className={`absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-brand-200 bg-white/90 text-brand-900 shadow-lg transition hover:bg-saffron-500 sm:flex ${
        direction === 1 ? "-right-5" : "-left-5"
      }`}
    >
      <Icon name="arrow" className={`h-4 w-4 ${direction === 1 ? "" : "rotate-180"}`} />
    </button>
  ));
}
