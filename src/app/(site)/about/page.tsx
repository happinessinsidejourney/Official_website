import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/fetch";
import { aboutQuery } from "@/sanity/queries";
import type { About } from "@/lib/types";
import { Photo } from "@/components/Photo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Icon } from "@/components/Icons";
import { imageSrc } from "@/lib/utils";

export const metadata: Metadata = { title: "About Us" };

export default async function AboutPage() {
  const about = await sanityFetch<About | null>({ query: aboutQuery, tags: ["about"] }).catch(() => null);

  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={about?.heading || "About Happiness Inside Journey"}
        subtitle="A Bhutanese travel company guided by the belief that happiness lives in the journey, not just the destination."
        image={about?.heroImage}
      />

      <Section
        eyebrow="Who We Are"
        title={about?.introHeading || "Born in Bhutan, Built on Warmth"}
      >
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <p className="text-brand-700/85 leading-relaxed">
              Happiness Inside Journey is a locally owned and operated travel company based in Thimphu,
              the capital city of Bhutan. We are officially licensed by the Department of Tourism under
              the Ministry of Economic Affairs, Royal Government of Bhutan.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              Our mission is to provide our guests with unique, authentic, and unforgettable travel
              experiences through thoughtfully designed and personalized itineraries tailored to their
              individual interests, needs, and preferences.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              We specialize in a diverse range of travel experiences, including Cultural Tours, Luxury Tours,
              Trekking Adventures, Honeymoon Tours, Nature Exploration, Mindfulness Retreats, and Photography
              Tours. As a local tour operator, we possess extensive knowledge of Bhutan and regularly explore
              and assess destinations, attractions, and tourism facilities to ensure the quality, comfort, and
              reliability of every journey we organize.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              We provide comprehensive travel arrangements, including Bhutanese visa assistance, flight
              bookings, hotel and accommodation reservations, and transportation throughout the country.
              Our goal is to ensure a smooth, comfortable, and hassle-free travel experience from arrival
              to departure.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              Bhutan is a truly remarkable destination, blessed with breathtaking natural landscapes, a rich
              cultural heritage, ancient traditions, and warm hospitality. Our tour packages are thoughtfully
              designed to offer complete and worry-free travel experiences, covering meals, accommodation,
              monument and sightseeing entrance fees, transportation, and all essential travel arrangements.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              At Happiness Inside Journey, we are dedicated to delivering exceptional customer service and
              maintaining the highest standards of quality through seamless, personalized, and professionally
              organized private tours. Your comfort, satisfaction, and happiness are always our top priorities.
            </p>
            <p className="mt-4 text-brand-700/85 leading-relaxed">
              Join us on an unforgettable journey to discover the extraordinary culture, pristine natural beauty,
              and timeless traditions of Bhutan. Let us take care of every detail while you immerse yourself in
              the wonders of our beautiful kingdom and create memories that will last a lifetime.
            </p>
            <p className="mt-4 font-semibold text-brand-900">
              Happiness Inside Journey – Discover Bhutan, Experience Happiness!
            </p>
          </div>
          <div className="grid gap-6">
            <div className="rounded-2xl bg-brand-50 p-7">
              <h3 className="font-display text-2xl text-brand-900">Our Mission</h3>
              <p className="mt-3 text-brand-700/85 leading-relaxed">
                To provide our guests with unique, authentic, and unforgettable travel experiences through thoughtfully designed and personalized itineraries tailored to their individual interests, needs, and preferences.
              </p>
            </div>
            <div className="rounded-2xl bg-saffron-50 p-7">
              <h3 className="font-display text-2xl text-brand-900">Our Vision</h3>
              <p className="mt-3 text-brand-700/85 leading-relaxed">
                {about?.vision ||
                  "A Bhutan that welcomes the world on its own terms — and travellers who leave as friends of the kingdom."}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Why Travel with Us?" center>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="text-center">
            <Icon name="mountain" strokeWidth={1.3} className="mx-auto h-12 w-12 text-brand-900" />
            <h3 className="mt-4 font-display text-xl text-brand-900">Expertly Curated Tours</h3>
            <p className="mt-2 text-sm text-brand-700/80">Travel with confidence</p>
          </div>
          <div className="text-center">
            <Icon name="lotus" strokeWidth={1.3} className="mx-auto h-12 w-12 text-saffron-500" />
            <h3 className="mt-4 font-display text-xl text-brand-900">Authentic Experiences</h3>
            <p className="mt-2 text-sm text-brand-700/80">Feel the real Bhutan</p>
          </div>
          <div className="text-center">
            <Icon name="shield" strokeWidth={1.3} className="mx-auto h-12 w-12 text-brand-900" />
            <h3 className="mt-4 font-display text-xl text-brand-900">Safe & Reliable</h3>
            <p className="mt-2 text-sm text-brand-700/80">Your safety, our priority</p>
          </div>
          <div className="text-center">
            <Icon name="heart" strokeWidth={1.3} className="mx-auto h-12 w-12 text-saffron-500" />
            <h3 className="mt-4 font-display text-xl text-brand-900">Personalized Service</h3>
            <p className="mt-2 text-sm text-brand-700/80">Tailored just for you</p>
          </div>
        </div>
      </Section>

      {about?.values && about.values.length > 0 && (
        <Section className="bg-brand-50" eyebrow="What Guides Us" title="Our Values" center>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => (
              <div key={i} className="rounded-2xl bg-white p-7 shadow-soft">
                <h3 className="font-display text-xl text-brand-900">{v.title}</h3>
                <p className="mt-2 text-sm text-brand-700/80">{v.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {about?.team && about.team.length > 0 && (
        <Section eyebrow="Our Team" title="The People Behind the Journeys" center>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {about.team.map((m, i) => {
              const photo = imageSrc(m.photo, 600, 600);
              return (
                <div key={i} className="text-center">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-100 mx-auto max-w-xs">
                    {photo ? (
                      <Photo src={photo} alt={m.name} fill sizes="320px" className="object-cover" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-300 to-clay-400 flex items-center justify-center text-5xl font-display text-white">
                        {m.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl text-brand-900">{m.name}</h3>
                  {m.role && <p className="text-sm text-saffron-600 uppercase tracking-wider">{m.role}</p>}
                  {m.bio && <p className="mt-2 text-sm text-brand-700/80 max-w-xs mx-auto">{m.bio}</p>}
                </div>
              );
            })}
          </div>
        </Section>
      )}
    </>
  );
}
