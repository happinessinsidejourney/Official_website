import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/fetch";
import { tourSlugsQuery } from "@/sanity/queries";
import { builtInTours, getTour } from "@/sanity/tours";
import { EnquireLink, HotelPicker } from "@/components/tour/HotelChoice";
import { ItineraryPicker } from "@/components/tour/ItineraryPicker";
import { FULL_WIDTH, Photo } from "@/components/Photo";
import { PortableBody } from "@/components/PortableBody";
import { formatDuration, formatPrice, imageSrc, slugify, youTubeId } from "@/lib/utils";

const NO_DAY_PHOTOS = ["trekking", "festival", "photography", "honeymoon"];

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({ query: tourSlugsQuery, tags: ["tour"] }).catch(() => []);
  return [...new Set([...builtInTours.map((t) => t.slug.current), ...slugs])].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);
  return { title: tour?.title || "Tour", description: tour?.summary };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getTour(slug);
  if (!tour) notFound();

  const cover = imageSrc(tour.coverImage, 2000);
  const duration = formatDuration({ ...tour, lengths: tour.itineraries?.map((i) => i.days) }) || "Flexible";

  return (
    <>
      {/* Hero */}
      <section className="relative isolate pt-40 pb-20 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-900 to-brand-600">
          {cover && <Photo src={cover} alt="" fill priority sizes={FULL_WIDTH} className="object-cover" />}
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/40 to-black/80" />
        <div className="container-wide">
          {tour.category && (
            <p className="text-xs uppercase tracking-[0.3em] text-saffron-300">{tour.category}</p>
          )}
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold max-w-4xl">{tour.title}</h1>
          {tour.summary && <p className="mt-4 max-w-2xl text-lg text-white/90">{tour.summary}</p>}

          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <Stat label="Duration" value={duration} />
            {tour.difficulty && <Stat label="Difficulty" value={tour.difficulty} />}
            {tour.groupSize && <Stat label="Group size" value={tour.groupSize} />}
            {tour.price && <Stat label="From" value={formatPrice(tour.price, tour.priceNote)} />}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <EnquireLink tour={tour.title} className="btn-primary">Enquire about this tour</EnquireLink>
            {tour.hotels && tour.hotels.length > 0 && <a href="#hotels" className="btn-ghost">Choose your hotels</a>}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="container-wide py-16 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-14">
          {tour.description && (
            <section>
              <h2 className="font-display text-3xl text-brand-900 mb-5">Overview</h2>
              <PortableBody value={tour.description} />
            </section>
          )}

          {tour.highlights && tour.highlights.length > 0 && (
            <section>
              <h2 className="font-display text-3xl text-brand-900 mb-5">Highlights</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {tour.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-800">
                    <span className="mt-1 h-2 w-2 rounded-full bg-saffron-500 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tour.hotels && tour.hotels.length > 0 && (
            <section id="hotels" className="scroll-mt-28">
              <h2 className="font-display text-3xl text-brand-900">Choose your hotels</h2>
              <p className="mb-6 mt-2 text-brand-700">Open a hotel to see more, then choose the ones you like. We will check the rooms and prices for your dates.</p>
              <HotelPicker
                tour={tour.title}
                hotels={tour.hotels.map((h) => ({
                  key: h._key,
                  name: h.name.trim(),
                  href: `/tours/${slug}/${slugify(h.name)}`,
                  place: h.place,
                  description: h.description,
                  photos: [h.cover, ...(h.photos ?? [])].map((p) => imageSrc(p, 900, 675)).filter((src) => src !== undefined),
                  videoId: (h.videos ?? []).map((v) => youTubeId(v.url)).find(Boolean),
                }))}
              />
            </section>
          )}

          {tour.itineraries && tour.itineraries.length > 0 && (
            <section id="itinerary" className="scroll-mt-28">
              <h2 className="font-display text-3xl text-brand-900">
                {tour.itineraries.length > 1 ? "Choose your trip length" : "Itinerary"}
              </h2>
              <p className="mb-6 mt-2 text-brand-700">
                {tour.itineraries.length > 1 && "Pick one to see the plan. "}Click any day for the details.
              </p>
              <ItineraryPicker
                tour={tour.title}
                itineraries={tour.itineraries}
                showPhotos={!NO_DAY_PHOTOS.includes(tour.category ?? "")}
              />
            </section>
          )}

          {!tour.itineraries?.length && tour.itinerary && tour.itinerary.length > 0 && (
            <section>
              <h2 className="font-display text-3xl text-brand-900 mb-5">Itinerary</h2>
              <ol className="space-y-5">
                {tour.itinerary.map((d, i) => (
                  <li key={i} className="rounded-xl bg-brand-50 p-6 border-l-4 border-saffron-400">
                    <div className="text-sm font-semibold text-saffron-600 uppercase tracking-wider">
                      Day {d.day}
                    </div>
                    <h3 className="font-display text-xl text-brand-900 mt-1">{d.title}</h3>
                    {d.description && <p className="mt-2 text-brand-700/85">{d.description}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(tour.inclusions?.length || tour.exclusions?.length) && (
            <section className="grid sm:grid-cols-2 gap-8">
              {tour.inclusions && tour.inclusions.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl text-brand-900 mb-3">What&apos;s Included</h3>
                  <ul className="space-y-2">
                    {tour.inclusions.map((x, i) => (
                      <li key={i} className="flex items-start gap-2 text-brand-800">
                        <span className="text-brand-500">✓</span> {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tour.trekInclusions && tour.trekInclusions.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl text-brand-900 mb-3">Included on the Trek</h3>
                  <ul className="space-y-2">
                    {tour.trekInclusions.map((x, i) => (
                      <li key={i} className="flex items-start gap-2 text-brand-800">
                        <span className="text-brand-500">✓</span> {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tour.exclusions && tour.exclusions.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl text-brand-900 mb-3">Not Included</h3>
                  <ul className="space-y-2">
                    {tour.exclusions.map((x, i) => (
                      <li key={i} className="flex items-start gap-2 text-brand-800">
                        <span className="text-saffron-600">·</span> {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {tour.goodToKnow && tour.goodToKnow.length > 0 && (
            <section>
              <h2 className="font-display text-3xl text-brand-900 mb-5">Good to know</h2>
              <ul className="list-disc space-y-2 pl-5 text-brand-800 marker:text-saffron-500">
                {tour.goodToKnow.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </section>
          )}

          {tour.category !== "luxury" && tour.gallery && tour.gallery.length > 0 && (
            <section>
              <h2 className="font-display text-3xl text-brand-900 mb-5">Gallery</h2>
              <div className={`grid grid-cols-2 gap-3 ${tour.gallery.length === 4 ? "" : "md:grid-cols-3"}`}>
                {tour.gallery.map((g, i) => {
                  const url = imageSrc(g, 900, 900);
                  return url ? (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <Photo src={url} alt={g.alt || tour.title} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                    </div>
                  ) : null;
                })}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 h-fit space-y-6">
          <div className="rounded-2xl bg-white border border-brand-100 shadow-soft p-6">
            <p className="text-sm text-brand-600">{tour.price ? "Starting from" : "Tailored to your dates and group"}</p>
            <p className="text-3xl font-display font-bold text-saffron-600 mt-1">
              {formatPrice(tour.price, tour.priceNote)}
            </p>
            <EnquireLink tour={tour.title} className="btn-primary w-full mt-5">Enquire now</EnquireLink>
            <Link href="/tours" className="block text-center mt-3 text-sm text-brand-700 hover:text-saffron-600">
              ← Back to all tours
            </Link>
          </div>

          {tour.destinations && tour.destinations.length > 0 && (
            <div className="rounded-2xl bg-brand-50 p-6">
              <h3 className="font-display text-lg text-brand-900">Places You’ll Visit</h3>
              <p className="mb-3 text-sm text-brand-600">{(tour.itineraries?.length ?? 0) > 1 && "Depends on the trip length you choose"}</p>
              <ul className="space-y-2">
                {tour.destinations.map((place, i) => (
                  <li key={i} className="text-brand-800">{place}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-white/70">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}
