import { Icon } from "@/components/Icons";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { TripAdvisorReviews } from "@/components/home/TripAdvisorReviews";
import type { Homepage, SiteSettings, Testimonial } from "@/lib/types";

// Turns the listing link into TripAdvisor's "write a review" link for the same listing.
const writeReviewUrl = (url: string) => url.replace("/Attraction_Review-", "/UserReview-").replace("-Reviews-", "-").split("?")[0];

export function Reviews({
  reviews,
  social,
  summary,
}: {
  reviews: Testimonial[];
  social?: SiteSettings["social"];
  summary?: Homepage["reviewSummary"];
}) {
  const tripadvisor = social?.tripadvisor;
  const google = social?.googleReviews;
  if (!reviews.length && !tripadvisor) return null;

  return (
    <div className="container-strip">
      <div className="flex flex-col items-center gap-6 text-center">
        <div>
          <p className="font-script text-2xl text-saffron-400 md:text-3xl">Traveler Reviews</p>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-white md:text-5xl">
            What Our Guests <span className="whitespace-nowrap text-saffron-400">Are Saying</span>
          </h2>
        </div>

        {/* Only appears once the real figures are filled in, in Studio → Homepage */}
        {tripadvisor && summary?.rating && summary.count ? (
              <a href={tripadvisor} target="_blank" rel="noreferrer" className="flex items-center gap-5 rounded-2xl bg-white px-6 py-4 text-left text-brand-900 shadow-xl">
                <span className="border-r border-brand-200 pr-5 text-sm font-semibold">Tripadvisor</span>
                <span>
                  <span className="text-4xl font-bold leading-none">{summary.rating.toFixed(1)}</span>
                  <span className="align-top font-semibold text-saffron-600">/5</span>
                  <span className="block text-sm text-brand-700">{summary.count} {summary.count === 1 ? "review" : "reviews"}</span>
                </span>
              </a>
        ) : null}
      </div>

      <div className="mt-7">
        {reviews.length > 0 ? <ReviewCarousel reviews={reviews} /> : tripadvisor && <TripAdvisorReviews url={tripadvisor} />}
      </div>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        {tripadvisor && <a href={writeReviewUrl(tripadvisor)} target="_blank" rel="noreferrer" className="btn-primary">Review us on Tripadvisor</a>}
        {tripadvisor && <AllReviews href={tripadvisor} site="Tripadvisor" />}
        {google && <AllReviews href={google} site="Google" />}
      </div>
    </div>
  );
}

function AllReviews({ href, site }: { href: string; site: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="btn-ghost">
      View all reviews on {site} <Icon name="arrow" className="ml-2 h-4 w-4" />
    </a>
  );
}
