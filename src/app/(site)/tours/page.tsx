import { Suspense } from "react";
import type { Metadata } from "next";
import { getTours } from "@/sanity/tours";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ToursBrowser } from "./ToursBrowser";

export const metadata: Metadata = { title: "Tour Packages" };

export default async function ToursPage() {
  const tours = await getTours();
  return (
    <>
      <PageHeader
        eyebrow="Tour Packages"
        title="Journeys Across Bhutan"
        subtitle="Browse our full collection — from short cultural escapes to high-altitude Himalayan treks."
        sidePhoto={{ src: "/banners/paro-taktsang.jpg", alt: "Paro Taktsang, the Tiger’s Nest Monastery, on its cliff" }}
      />
      <Section className="!pt-14">
        {/* Suspense keeps this page static while the browser reads the search from the URL */}
        <Suspense>
          <ToursBrowser tours={tours} />
        </Suspense>
      </Section>
    </>
  );
}
