import culturalTour from "@/content/cultural-tour.json";
import festivals from "@/content/festivals.json";
import specialTours from "@/content/special-tours.json";
import treks from "@/content/treks.json";
import type { Tour, TourSummary } from "@/lib/types";
import { sanityFetch } from "./fetch";
import { existingTourSlugsQuery, tourBySlugQuery, toursListQuery } from "./queries";

// These tours ship with the site. As soon as a tour with the same slug exists in Studio
// (see the `import:` scripts in package.json), the Studio version is used instead, and
// unticking "Published" there hides it.
export const builtInTours = [culturalTour, ...specialTours, ...festivals, ...treks] as unknown as Tour[];

async function builtInsNotInStudio() {
  const taken = await sanityFetch<string[]>({
    query: existingTourSlugsQuery,
    params: { slugs: builtInTours.map((t) => t.slug.current) },
    tags: ["tour"],
  });
  return builtInTours.filter((t) => !taken.includes(t.slug.current));
}

export async function getTours(): Promise<TourSummary[]> {
  const [tours, builtIns] = await Promise.all([
    sanityFetch<TourSummary[]>({ query: toursListQuery, tags: ["tour"] }),
    builtInsNotInStudio(),
  ]);
  return [...tours, ...builtIns.map((t) => ({ ...t, lengths: t.itineraries?.map((i) => i.days) }))];
}

export async function getTour(slug: string): Promise<Tour | null> {
  const tour = await sanityFetch<Tour | null>({ query: tourBySlugQuery, params: { slug }, tags: ["tour"] });
  return tour ?? (await builtInsNotInStudio()).find((t) => t.slug.current === slug) ?? null;
}
