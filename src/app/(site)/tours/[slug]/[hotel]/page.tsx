import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTour } from "@/sanity/tours";
import { ChooseButton, ChosenList, EnquireLink, HotelPlace } from "@/components/tour/HotelChoice";
import { HotelCover, StudioHint } from "@/components/tour/HotelCover";
import { HotelGallery } from "@/components/tour/HotelGallery";
import { HotelVideos } from "@/components/tour/HotelVideos";
import { imageSrc, photoWidth, slugify, youTubeId } from "@/lib/utils";

type Props = { params: Promise<{ slug: string; hotel: string }> };

async function getHotel(params: Props["params"]) {
  const { slug, hotel: hotelSlug } = await params;
  const tour = await getTour(slug);
  const hotel = tour?.hotels?.find((h) => slugify(h.name) === hotelSlug);
  return tour && hotel ? { tour, hotel, name: hotel.name.trim(), tourHref: `/tours/${slug}` } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getHotel(params);
  return { title: found?.name || "Hotel", description: found?.hotel.description };
}

export default async function HotelPage({ params }: Props) {
  const found = await getHotel(params);
  if (!found) notFound();
  const { tour, hotel, name, tourHref } = found;

  const photos = (hotel.photos ?? []).flatMap((p) => {
    const small = imageSrc(p, 900, 675);
    const large = imageSrc(p, 2000);
    return small && large ? [{ small, large, width: photoWidth(p) }] : [];
  });
  const videos = (hotel.videos ?? []).flatMap((v, i) => {
    const id = youTubeId(v.url);
    return id ? [{ id, title: v.title || `Video ${i + 1}` }] : [];
  });
  const about = (hotel.about ?? "").split(/\n\s*\n/).filter(Boolean);
  const others = (tour.hotels ?? []).filter((h) => h._key !== hotel._key);

  return (
    <>
      <HotelCover photo={[hotel.cover, ...(hotel.photos ?? [])].find((p) => imageSrc(p))} eyebrow={tour.title} name={name} place={hotel.place} text={hotel.description}>
        <EnquireLink tour={tour.title} hotel={name} className="btn-primary">Enquire now</EnquireLink>
      </HotelCover>

      <div className="container-wide grid gap-12 py-16 lg:grid-cols-3">
        <div className="space-y-14 lg:col-span-2">
          {photos.length > 0 ? (
            <section>
              <h2 className="mb-5 font-display text-3xl text-brand-900">Photos</h2>
              <HotelGallery hotel={name} photos={photos} />
            </section>
          ) : (
            <StudioHint>The photos go here. In Studio: Luxury tour → Hotels → {name} → Photo Gallery. Five or more looks best.</StudioHint>
          )}

          {videos.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-3xl text-brand-900">See the hotel</h2>
              <HotelVideos hotel={name} videos={videos} />
            </section>
          )}

          {about.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-3xl text-brand-900">About the hotel</h2>
              <div className="space-y-4 leading-relaxed text-brand-800">
                {about.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          )}

          {hotel.features && hotel.features.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-3xl text-brand-900">What you will find</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {hotel.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-brand-800">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-saffron-500" /> {f}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-brand-600">Hotels sometimes change what they offer. We will confirm the details when you enquire.</p>
            </section>
          )}

          <section>
            <h2 className="font-display text-3xl text-brand-900">Location</h2>
            {hotel.place && <HotelPlace place={hotel.place} />}
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${name}, Bhutan`)}&output=embed`}
              title={`Map of ${name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-5 h-80 w-full rounded-2xl border-0 bg-brand-50"
            />
          </section>
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
            <p className="font-display text-xl font-semibold text-brand-900">Like this hotel?</p>
            <p className="mb-5 mt-2 text-sm text-brand-700">Add it to your trip, or ask us about rooms and prices.</p>
            <ChooseButton hotel={name} className="mb-3" />
            <EnquireLink tour={tour.title} hotel={name} className="btn-primary w-full">Enquire now</EnquireLink>
            <ChosenList />
            <Link href={`${tourHref}#hotels`} className="mt-4 block text-center text-sm text-brand-700 hover:text-saffron-600">← Back to all hotels</Link>
          </div>

          {others.length > 0 && (
            <nav aria-label="Other hotels" className="rounded-2xl bg-brand-50 p-6">
              <h2 className="mb-3 font-display text-lg text-brand-900">Other hotels</h2>
              <ul className="space-y-2">
                {others.map((h) => (
                  <li key={h._key}><Link href={`${tourHref}/${slugify(h.name)}`} className="text-brand-800 hover:text-saffron-600">{h.name}</Link></li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </>
  );
}
