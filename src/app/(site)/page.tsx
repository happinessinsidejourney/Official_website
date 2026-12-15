import Link from "next/link";
import { sanityFetch } from "@/sanity/fetch";
import { homepageQuery, siteSettingsQuery, testimonialsQuery } from "@/sanity/queries";
import { getTours } from "@/sanity/tours";
import type { HomeDestination, Homepage, SiteSettings, Testimonial } from "@/lib/types";
import { FULL_WIDTH, Photo } from "@/components/Photo";
import { Hero } from "@/components/Hero";
import { Icon, type IconName } from "@/components/Icons";
import { PortableBody } from "@/components/PortableBody";
import { DestinationRow } from "@/components/home/DestinationRow";
import { Reviews } from "@/components/home/Reviews";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { formatDuration, imageSrc } from "@/lib/utils";

const DEFAULT_WHY: { icon: IconName; title: string; description: string; tone: string }[] = [
  { icon: "mountain", title: "Expertly Curated Tours", description: "Travel with confidence", tone: "text-brand-900" },
  { icon: "lotus", title: "Authentic Experiences", description: "Feel the real Bhutan", tone: "text-saffron-500" },
  { icon: "shield", title: "Safe & Reliable", description: "Your safety, our priority", tone: "text-brand-900" },
  { icon: "heart", title: "Personalized Service", description: "Tailored just for you", tone: "text-saffron-500" },
];

// Shown until destinations are added in Studio → Homepage → Popular Destinations. After that,
// a short line here is still used for a place that has none of its own.
const DEFAULT_DESTINATIONS: HomeDestination[] = [
  { name: "Paro", tagline: "Home of Tiger’s Nest, the monastery on the cliff." },
  { name: "Thimphu", tagline: "The capital, where old traditions meet modern life." },
  { name: "Punakha", tagline: "A grand dzong where two rivers meet." },
  { name: "Phobjikha Valley", tagline: "A quiet valley where black-necked cranes spend the winter." },
];

export default async function HomePage() {
  const [home, settings, tours, testimonials] = await Promise.all([
    sanityFetch<Homepage | null>({ query: homepageQuery, tags: ["homepage", "tour"] }),
    sanityFetch<SiteSettings | null>({ query: siteSettingsQuery, tags: ["siteSettings"] }),
    getTours(),
    sanityFetch<Testimonial[]>({ query: testimonialsQuery, tags: ["testimonial"] }),
  ]);

  const slides = home?.heroSlides ?? [];
  const featured = (home?.featuredTours?.length ? home.featuredTours : tours).slice(0, 3);
  const destinations = (home?.popularDestinations?.length ? home.popularDestinations : DEFAULT_DESTINATIONS).map((d) => {
    const name = d.name.trim();
    // Borrow a banner photo of the same place when the destination has none of its own.
    const photo = d.image?.asset ? d.image : slides.find((s) => s.headline?.toLowerCase().includes(name.toLowerCase()))?.image;
    return {
      name,
      tagline: d.tagline || DEFAULT_DESTINATIONS.find((x) => x.name === name)?.tagline,
      img: imageSrc(photo, 750, 1000),
    };
  });
  const packagesBg = imageSrc(slides[1]?.image ?? slides[0]?.image, 2000);
  const reviewsBg = imageSrc(slides[slides.length - 1]?.image, 2000);
  const ctaImg = imageSrc(home?.ctaBanner?.image ?? slides[slides.length - 1]?.image, 900);

  return (
    <>
      <Hero slides={slides} />

      {/* Why travel with us */}
      <section className="container-wide py-12">
        <Heading>Why Travel with Us?</Heading>
        <ul className="mt-8 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-saffron-300">
          {home?.whyUs?.length
            ? home.whyUs.map((w, i) => (
                <WhyItem key={i} title={w.title} description={w.description} icon={<span className="text-4xl leading-none">{w.icon || "🪷"}</span>} />
              ))
            : DEFAULT_WHY.map((w) => (
                <WhyItem key={w.title} title={w.title} description={w.description} icon={<Icon name={w.icon} strokeWidth={1.3} className={`h-12 w-12 ${w.tone}`} />} />
              ))}
        </ul>
      </section>

      {home?.introBody && (
        <section className="container-wide max-w-3xl pb-12 text-center">
          {home.introHeading && <h2 className="mb-4 text-3xl font-bold text-brand-900">{home.introHeading}</h2>}
          <PortableBody value={home.introBody} />
        </section>
      )}

      {/* Popular destinations */}
      <section className="bg-gradient-to-b from-brand-100/60 to-white py-16">
        <div className="container-strip">
          <Heading large>Popular Destinations</Heading>
          <div className="mt-10">
            <DestinationRow destinations={destinations} />
          </div>
        </div>
      </section>

      {/* Tour packages */}
      <section className="relative isolate pt-16 pb-32">
        {packagesBg && <Photo src={packagesBg} alt="" fill sizes={FULL_WIDTH} className="-z-20 object-cover object-bottom" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-brand-50/90 to-brand-50/40" />
        <div className="container-wide grid items-center gap-8 xl:grid-cols-[18rem_1fr]">
          <div>
            <p className="font-script text-4xl text-saffron-600 md:text-5xl xl:text-4xl">Our Tour Packages</p>
            <h2 className="mt-1 text-4xl font-bold text-brand-900 md:text-5xl xl:text-4xl">Explore Bhutan Your Way</h2>
            <p className="mt-4 text-lg text-brand-800">From cultural tours to nature adventures, we offer a range of travel experiences.</p>
            <Link href="/tours" className="btn-primary mt-6">View All Tours <Icon name="arrow" className="ml-2 h-4 w-4" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {featured.map((t) => (
              <PackageCard key={t._id} title={t.title} duration={formatDuration(t) || "Flexible"} href={`/tours/${t.slug.current}`} img={imageSrc(t.coverImage, 800, 960)} />
            ))}
          </div>
        </div>
        <Wave className="text-brand-950" />
      </section>

      {/* Reviews: guests' own testimonials from Studio; until there are any, TripAdvisor's widget */}
      <section className="relative isolate overflow-clip bg-brand-950 pt-14 pb-28">
        {reviewsBg && <Photo src={reviewsBg} alt="" fill sizes={FULL_WIDTH} className="-z-20 object-cover" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-950 via-brand-950/50 to-brand-950/80" />
        <Reviews reviews={testimonials} social={settings?.social} summary={home?.reviewSummary} />
        <Wave className="text-saffron-500" />
      </section>

      {/* Call to action */}
      <section className="relative isolate overflow-hidden bg-saffron-500">
        {ctaImg && (
          <div className="absolute inset-y-0 left-0 -z-10 hidden w-1/3 opacity-60 mix-blend-multiply sepia [mask-image:linear-gradient(to_right,black_40%,transparent)] md:block">
            <Photo src={ctaImg} alt="" fill sizes="33vw" className="object-cover" />
          </div>
        )}
        <div className="container-wide flex flex-col items-center justify-end gap-6 py-8 text-center md:flex-row md:pl-[26%]">
          <h2 className="flex-1 font-script text-3xl font-normal text-brand-900 lg:text-4xl">
            {home?.ctaBanner?.heading || "Let's Plan Your Dream Trip to Bhutan Today!"}
          </h2>
          <div className="flex items-center gap-5">
            <Link href={home?.ctaBanner?.ctaHref || "/contact"} className="btn whitespace-nowrap bg-brand-900 text-white hover:bg-brand-700">
              {home?.ctaBanner?.ctaLabel || "Contact Us"} <Icon name="arrow" className="ml-2 h-4 w-4" />
            </Link>
            <WhatsAppLink number={settings?.contact?.whatsapp} />
          </div>
        </div>
      </section>
    </>
  );
}

function Heading({ children, large }: { children: React.ReactNode; large?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-6">
      <span className="hidden h-0.5 w-full max-w-40 bg-gradient-to-r from-transparent to-saffron-500 sm:block" />
      <h2 className={`text-center font-bold text-brand-900 sm:whitespace-nowrap ${large ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}`}>{children}</h2>
      <span className="hidden h-0.5 w-full max-w-40 bg-gradient-to-l from-transparent to-saffron-500 sm:block" />
    </div>
  );
}

function WhyItem({ icon, title, description }: { icon: React.ReactNode; title: string; description?: string }) {
  return (
    <li className="flex flex-col items-center px-3 text-center">
      {icon}
      <h3 className="mt-3 text-lg font-semibold text-brand-900 xl:text-xl">{title}</h3>
      {description && <p className="mt-1 text-brand-700">{description}</p>}
    </li>
  );
}

function PackageCard({ title, duration, href, img }: { title: string; duration: string | null; href: string; img?: string }) {
  return (
    <Link href={href} className="group overflow-hidden rounded-2xl bg-white p-1.5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <span className="relative block aspect-[5/6] overflow-hidden rounded-xl bg-gradient-to-br from-brand-300 to-brand-700">
        {img && <Photo src={img} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
      </span>
      <span className="block px-3 py-5 text-center">
        <span className="block text-xl font-semibold leading-snug text-brand-900">{title}</span>
        {duration && <span className="mt-1 block text-lg text-brand-700">{duration}</span>}
      </span>
    </Link>
  );
}

// Curved edge that leads into the next section; its colour matches that section.
function Wave({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-12 w-full md:h-16 ${className}`}>
      <path fill="currentColor" d="M0 30C240-10 480 10 760 40s460 30 680-15v55H0z" />
    </svg>
  );
}
