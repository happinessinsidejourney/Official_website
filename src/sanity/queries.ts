import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  companyName, tagline, logo, contact, social, footerText, seo
}`;

export const homepageQuery = groq`*[_type == "homepage"][0]{
  heroSlides[]{ headline, subheadline, image, ctaLabel, ctaHref },
  introHeading, introBody,
  "featuredTours": featuredTours[@->published == true]->{
    _id, title, slug, coverImage, summary, durationDays, durationNights, price, priceNote, category,
    "lengths": itineraries[].days
  },
  popularDestinations[defined(name)]{ name, tagline, image },
  reviewSummary,
  whyUs,
  ctaBanner
}`;

export const aboutQuery = groq`*[_type == "about"][0]{
  heading, heroImage, introHeading, story, mission, vision, values,
  team[]{ name, role, photo, bio }
}`;

export const travelInfoQuery = groq`*[_type == "travelInfo"][0]{
  heading, heroImage,
  visaGuide{ subtitle, overview[]{ value, label }, feesSubtitle, fees[]{ title, value, description }, steps[]{ title, description }, documents, regionalNote, regionalEntry[]{ country, details }, helpTitle, helpText },
  sections[]{ title, icon, body },
  "faqs": faqs[]->{ _id, question, answer, order } | order(order asc)
}`;

export const toursListQuery = groq`*[_type == "tour" && published == true] | order(featured desc, _createdAt desc){
  _id, title, slug, coverImage, summary, durationDays, durationNights,
  price, priceNote, category, difficulty, featured, destinations, "lengths": itineraries[].days
}`;

export const tourBySlugQuery = groq`*[_type == "tour" && published == true && slug.current == $slug][0]{
  _id, title, slug, coverImage, gallery, category, durationDays, durationNights,
  groupSize, difficulty, price, priceNote, summary, description, highlights,
  destinations,
  itinerary, itineraries, inclusions, trekInclusions, exclusions, goodToKnow,
  hotels[defined(name)]{ _key, name, place, description, about, features, videos[defined(url)]{ title, url }, cover, photos[defined(asset)] }
}`;

export const existingTourSlugsQuery = groq`*[_type == "tour" && slug.current in $slugs].slug.current`;

export const tourSlugsQuery = groq`*[_type == "tour" && published == true && defined(slug.current)][].slug.current`;

export const testimonialsQuery = groq`*[_type == "testimonial" && published == true] | order(coalesce(date, _createdAt) desc){
  _id, name, country, title, date, sourceUrl, quote, rating, photo,
  "tourTitle": tour->title
}`;

export const faqsQuery = groq`*[_type == "faq"] | order(order asc){ _id, question, answer }`;
