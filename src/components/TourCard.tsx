import Link from "next/link";
import { Photo } from "@/components/Photo";
import { formatDuration, formatPrice, imageSrc } from "@/lib/utils";
import type { TourSummary } from "@/lib/types";

export function TourCard({ tour }: { tour: TourSummary }) {
  const img = imageSrc(tour.coverImage, 900, 600);
  const duration = formatDuration(tour) || "Flexible";
  return (
    <Link
      href={`/tours/${tour.slug.current}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] bg-brand-100 overflow-hidden">
        {img ? (
          <Photo
            src={img}
            alt={tour.title}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-clay-500" />
        )}
        {tour.category && (
          <span className="absolute top-4 left-4 bg-white/95 text-brand-800 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            {tour.category}
          </span>
        )}
        {tour.featured && (
          <span className="absolute top-4 right-4 bg-saffron-500 text-brand-900 text-xs font-semibold px-3 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-brand-900 group-hover:text-saffron-600 transition">
          {tour.title}
        </h3>
        {tour.summary && (
          <p className="mt-2 text-sm text-brand-700/80 line-clamp-2">{tour.summary}</p>
        )}
        <div className="mt-5 flex items-end justify-between">
          <div className="text-xs uppercase tracking-wider text-brand-500">
            {duration}
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-saffron-600">
              {formatPrice(tour.price, tour.priceNote)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
