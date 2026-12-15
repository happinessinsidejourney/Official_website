import type { Metadata } from "next";
import travelInfo from "@/content/travel-info.json";
import { slugify } from "@/lib/utils";
import { sanityFetch } from "@/sanity/fetch";
import { travelInfoQuery } from "@/sanity/queries";
import type { TravelInfo } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { PortableBody } from "@/components/PortableBody";
import { FaqAccordion } from "./FaqAccordion";

export const metadata: Metadata = { title: "Travel Information" };

// Shown until Studio → Travel Information is filled in (`npm run import:travel-info` copies it there).
const builtIn = travelInfo[0] as unknown as TravelInfo;

export default async function TravelInfoPage() {
  const info = await sanityFetch<TravelInfo | null>({
    query: travelInfoQuery,
    tags: ["travelInfo"],
  }).catch(() => null);

  const sections = (info?.sections?.length ? info.sections : builtIn.sections) ?? [];
  const faqs = info?.faqs || [];

  return (
    <>
      <PageHeader
        eyebrow="Travel Information"
        title={info?.heading || builtIn.heading || ""}
        subtitle="Visas, flights, money, weather, and what to wear to a temple."
        image={info?.heroImage ?? builtIn.heroImage}
      />

      <Section>
        <div className="lg:grid lg:grid-cols-[14rem_minmax(0,44rem)] lg:gap-20">
          <nav aria-label="On this page" className="mb-12 h-fit lg:sticky lg:top-28 lg:mb-0">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-3">
              {sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slugify(s.title)}`} className="text-brand-700 underline-offset-4 hover:text-saffron-600 hover:underline">{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="divide-y divide-brand-100">
            {sections.map((s) => (
              <article key={s.title} id={slugify(s.title)} className="scroll-mt-24 py-10 first:pt-0 last:pb-0">
                <h2 className="mb-4 font-display text-3xl text-brand-900">{s.title}</h2>
                <PortableBody value={s.body} />
              </article>
            ))}
          </div>
        </div>
      </Section>

      {faqs.length > 0 && (
        <Section className="bg-brand-50" eyebrow="FAQs" title="Frequently Asked Questions" center>
          <FaqAccordion faqs={faqs} />
        </Section>
      )}
    </>
  );
}
