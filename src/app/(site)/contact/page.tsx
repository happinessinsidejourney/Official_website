import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/fetch";
import { getTours } from "@/sanity/tours";
import { siteSettingsQuery } from "@/sanity/queries";
import type { SiteSettings } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Happiness Inside Journey to plan your Bhutan adventure.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tour?: string; place?: string; date?: string; travellers?: string; days?: string; hotel?: string | string[] }>;
}) {
  const [settings, tours, sp] = await Promise.all([
    sanityFetch<SiteSettings | null>({ query: siteSettingsQuery, tags: ["siteSettings"] }).catch(() => null),
    getTours(),
    searchParams,
  ]);
  const c = settings?.contact;
  const tourListed = tours.some((t) => t.title === sp.tour);
  const defaultMessage = [
    sp.tour && !tourListed && `Tour: ${sp.tour}`,
    sp.days && `Trip length: ${sp.days} days`,
    sp.hotel && `Hotels I like:\n${[sp.hotel].flat().map((h) => `- ${h}`).join("\n")}`,
    sp.place && `Destination: ${sp.place}`,
    sp.date && `Travel date: ${sp.date}`,
    sp.travellers && `Travelers: ${sp.travellers}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Plan Your Bhutan Journey"
        subtitle="Tell us your dates and dreams — we'll craft an itinerary that is uniquely yours. We reply within 24 hours."
      />

      <Section className="!pt-14">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 rounded-2xl bg-white shadow-soft p-8 border border-brand-100">
            <h2 className="font-display text-2xl text-brand-900 mb-6">Send us an enquiry</h2>
            <ContactForm
              tours={tours.map((t) => ({ _id: t._id, title: t.title }))}
              defaultTour={sp.tour}
              defaultMessage={defaultMessage}
            />
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-brand-50 p-7">
              <h3 className="font-display text-xl text-brand-900">Reach us directly</h3>
              <ul className="mt-4 space-y-3 text-brand-800">
                {c?.email && (
                  <li>
                    <div className="text-xs uppercase tracking-wider text-brand-500">Email</div>
                    <a href={`mailto:${c.email}`} className="hover:text-saffron-600">{c.email}</a>
                  </li>
                )}
                {c?.phone && (
                  <li>
                    <div className="text-xs uppercase tracking-wider text-brand-500">Phone</div>
                    <a href={`tel:${c.phone}`} className="hover:text-saffron-600">{c.phone}</a>
                  </li>
                )}
                {c?.whatsapp && (
                  <li>
                    <div className="text-xs uppercase tracking-wider text-brand-500">WhatsApp</div>
                    <span>{c.whatsapp}</span>
                  </li>
                )}
                {(c?.address || c?.city) && (
                  <li>
                    <div className="text-xs uppercase tracking-wider text-brand-500">Office</div>
                    <p>
                      {c?.address}
                      {c?.city ? <><br />{c.city}{c.country ? `, ${c.country}` : ""}</> : null}
                    </p>
                  </li>
                )}
                {!c && (
                  <li className="text-sm text-brand-600">
                    Add contact details in Sanity Studio → Site Settings.
                  </li>
                )}
              </ul>
            </div>

            {c?.mapEmbedUrl && (
              <div className="rounded-2xl overflow-hidden shadow-soft">
                <iframe
                  src={c.mapEmbedUrl}
                  className="w-full h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our location"
                />
              </div>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
