import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/fetch";
import { aboutQuery } from "@/sanity/queries";
import type { About } from "@/lib/types";
import { Photo } from "@/components/Photo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { PortableBody } from "@/components/PortableBody";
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
            {about?.story ? (
              <PortableBody value={about.story} />
            ) : (
              <>
                <p className="text-brand-700/85 leading-relaxed">
                  Happiness Inside Journey is a Bhutanese-owned travel company specialising in
                  cultural, spiritual and trekking experiences across the Kingdom of Bhutan. We
                  design each journey as if it were our own — thoughtful, unhurried, and rooted in
                  local life.
                </p>
                <p className="mt-4 text-brand-700/85 leading-relaxed">
                  From private audiences with monks to quiet walks through rice-terraced valleys,
                  we help travellers see Bhutan beyond the postcard — the Bhutan we grew up in.
                </p>
              </>
            )}
          </div>
          <div className="grid gap-6">
            <div className="rounded-2xl bg-brand-50 p-7">
              <h3 className="font-display text-2xl text-brand-900">Our Mission</h3>
              <p className="mt-3 text-brand-700/85 leading-relaxed">
                {about?.mission ||
                  "To share Bhutan's living culture with the world responsibly — supporting local communities, preserving traditions and leaving each traveller a little more present."}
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
