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
  const otherSections = sections.filter((section) => !["Visa", "The daily fee (SDF)", "Sustainable Development Fee"].includes(section.title));
  const fallbackFaqs = [
    { _id: "visa-online", question: "Can I get a Bhutan visa on arrival?", answer: "Most foreign visitors need advance visa approval. We recommend applying before travel and confirming the latest entry rules for your nationality." },
    { _id: "visa-fee", question: "How much is the visa application fee?", answer: "The tourist visa application fee is USD 40 per person, paid once and generally non-refundable." },
    { _id: "processing", question: "How long does visa processing take?", answer: "Allow around five working days for approval, and preferably apply two to three weeks before departure to allow for questions or document updates." },
    { _id: "sdf", question: "What is the Sustainable Development Fee?", answer: "The SDF is USD 100 per person per night for visitors. It supports healthcare, education, conservation and sustainable tourism infrastructure in Bhutan." },
  ];
  const displayedFaqs = faqs.length > 0 ? faqs : fallbackFaqs;
  const guide = info?.visaGuide;
  const overview = guide?.overview?.length ? guide.overview : [
    { value: "USD 40", label: "Visa application fee" },
    { value: "~5 days", label: "Typical processing time" },
    { value: "6 months", label: "Passport validity recommended" },
    { value: "Fully online", label: "Application system" },
  ];
  const configuredFees = guide?.fees?.length ? guide.fees : [
    { title: "Visa fee", value: "USD 40", description: "One-time, non-refundable application fee per person." },
    { title: "SDF", value: "USD 100", description: "Sustainable Development Fee per person for each night of your stay." },
    { title: "SDF", value: "USD 50", description: "SDF per child (age 6–11), per night." },
  ];
  const fees = configuredFees.some((fee) => fee.description?.toLowerCase().includes("age 6") || fee.title?.toLowerCase().includes("child"))
    ? configuredFees
    : [...configuredFees, { title: "SDF", value: "USD 50", description: "SDF per child (age 6–11), per night." }];
  const steps = guide?.steps?.length ? guide.steps : [
    { title: "Prepare", description: "Have a passport valid for at least six months beyond departure, a digital passport scan and a recent passport-style photo." },
    { title: "Register", description: "Create an account on the official immigration portal or ask your licensed tour operator to apply on your behalf." },
    { title: "Submit & pay", description: "Add your itinerary and passport details, upload documents and pay the required visa and SDF charges." },
    { title: "Receive approval", description: "Once approved, save or print the visa clearance letter and carry it for check-in and arrival." },
  ];
  const documents = guide?.documents?.length ? guide.documents : [
    "Passport valid for at least six months beyond your departure",
    "Digital scan of the passport's information page",
    "Recent passport-style photograph",
    "Confirmed arrival, departure and travel details",
    "Travel insurance details if required or requested",
  ];
  const regionalEntry = guide?.regionalEntry?.length ? guide.regionalEntry : [
    {
      country: "India",
      details: "Indian nationals do not need a visa to enter Bhutan but must obtain an entry permit. Please bring your original passport or Voter ID card; other identity documents are not accepted.\n\nChildren under the age of 18 may use either a passport or birth certificate and must be accompanied by a legal guardian.\n\nThe Sustainable Development Fee (SDF) for Indian nationals is INR 1,200 per person, per night.\n\nEntry permits are available on arrival. However, we recommend applying online in advance to avoid unnecessary waiting at the border.",
    },
    {
      country: "Bangladesh",
      details: "Bangladeshi nationals can obtain a visa on arrival in Bhutan with no visa fee.\n\nThe Sustainable Development Fee (SDF) is USD 15 per person, per night, applicable to the first 15,000 visitors each year.",
    },
    {
      country: "Maldives",
      details: "Maldivian nationals can obtain a visa on arrival in Bhutan with no visa fee.\n\nThe Sustainable Development Fee (SDF) is USD 100 per person, per night.",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Travel Information"
        title={info?.heading || builtIn.heading || ""}
        subtitle="Visas, flights, money, weather, and what to wear to a temple."
        image={info?.heroImage ?? builtIn.heroImage}
      />

      <Section eyebrow="Visa Overview" title="Bhutan Visa Guide" subtitle={guide?.subtitle || "A simple overview of entry requirements, fees and the application process."}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map(({ value, label }) => (
            <div key={label} className="rounded-2xl border border-brand-100 bg-brand-50/60 p-6">
              <p className="text-2xl font-bold text-brand-900">{value}</p>
              <p className="mt-1 text-sm text-brand-700">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50" eyebrow="Fees" title="Visa Fee & Sustainable Development Fee" subtitle={guide?.feesSubtitle || "Fees are generally paid as part of the online visa process. Current rates and concessions should be confirmed when you apply."}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {fees.map((fee) => (
            <div key={fee.title} className="rounded-2xl bg-white p-7 shadow-soft">
              <p className="text-sm uppercase tracking-wider text-saffron-600">{fee.title}</p>
              <p className="mt-3 text-3xl font-bold text-brand-900">{fee.value}</p>
              <p className="mt-2 text-brand-700/85">{fee.description}</p>
            </div>
          ))}
          <div className="rounded-2xl bg-brand-900 p-7 text-white shadow-soft">
            <p className="text-sm uppercase tracking-wider text-saffron-300">Our help</p>
            <p className="mt-3 text-2xl font-bold">{guide?.helpTitle || "We can guide you"}</p>
            <p className="mt-2 text-brand-100">{guide?.helpText || "Share your passport and travel dates and our team can help arrange the application."}</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Step by Step" title="How to Apply" subtitle="The exact portal and payment process can change, so always follow the Department of Immigration instructions at the time of application.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={`${step.title}-${i}`} className="rounded-2xl border border-brand-100 p-6">
              <p className="text-sm font-bold text-saffron-600">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-2xl text-brand-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-700/85">{step.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-900 text-white" eyebrow="Before You Apply" title="Documents You'll Need" center>
        <div className="mx-auto grid max-w-4xl gap-4 text-left md:grid-cols-2">
          {documents.map((item) => (
            <div key={item} className="rounded-xl border border-white/15 px-5 py-4 text-brand-100">{item}</div>
          ))}
        </div>
        <p className="mt-8 text-brand-200">
          {guide?.regionalNote || "Indian nationals normally use a permit rather than a tourist visa. Travellers from Bangladesh and the Maldives should confirm current entry arrangements before booking."}
        </p>
      </Section>

      <Section eyebrow="Entry by Nationality" title="Regional Entry Information">
        <div className="grid gap-6 lg:grid-cols-3">
          {regionalEntry.map((entry) => (
            <article key={entry.country} className="rounded-2xl border border-brand-100 bg-white p-7 shadow-soft">
              <h3 className="font-display text-3xl text-brand-900">{entry.country}</h3>
              <div className="mt-4 space-y-4 text-brand-700/85 leading-relaxed">
                {entry.details?.split(/\n\s*\n/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="lg:grid lg:grid-cols-[14rem_minmax(0,44rem)] lg:gap-20">
          <nav aria-label="On this page" className="mb-12 h-fit lg:sticky lg:top-28 lg:mb-0">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-3">
              {otherSections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slugify(s.title)}`} className="text-brand-700 underline-offset-4 hover:text-saffron-600 hover:underline">{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="divide-y divide-brand-100">
            {otherSections.map((s) => (
              <article key={s.title} id={slugify(s.title)} className="scroll-mt-24 py-10 first:pt-0 last:pb-0">
                <h2 className="mb-4 font-display text-3xl text-brand-900">{s.title}</h2>
                <PortableBody value={s.body} />
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-brand-50" eyebrow="FAQs" title="Frequently Asked Questions" center>
        <FaqAccordion faqs={displayedFaqs} />
      </Section>
    </>
  );
}
