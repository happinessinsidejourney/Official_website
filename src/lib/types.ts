import type { PortableTextBlock } from "@portabletext/types";
import type { Image } from "sanity";

/** `src` is set only on photos that ship with the site (see src/content). */
export type SanityImage = Image & { alt?: string; src?: string };

export interface SiteSettings {
  companyName: string;
  tagline?: string;
  logo?: SanityImage;
  contact?: {
    email?: string;
    phone?: string;
    whatsapp?: string;
    address?: string;
    city?: string;
    country?: string;
    mapEmbedUrl?: string;
  };
  social?: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    tripadvisor?: string;
    googleReviews?: string;
  };
  footerText?: string;
  seo?: { metaTitle?: string; metaDescription?: string; ogImage?: SanityImage };
}

export interface HeroSlide {
  headline?: string;
  subheadline?: string;
  image?: SanityImage;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface HomeDestination {
  name: string;
  tagline?: string;
  image?: SanityImage;
}

export interface WhyUsItem {
  icon?: string;
  title: string;
  description?: string;
}

export interface CtaBanner {
  heading?: string;
  subheading?: string;
  image?: SanityImage;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface Homepage {
  heroSlides?: HeroSlide[];
  introHeading?: string;
  introBody?: PortableTextBlock[];
  featuredTours?: TourSummary[];
  popularDestinations?: HomeDestination[];
  reviewSummary?: { rating?: number; count?: number };
  whyUs?: WhyUsItem[];
  ctaBanner?: CtaBanner;
}

export interface TourSummary {
  _id: string;
  title: string;
  slug: { current: string };
  coverImage?: SanityImage;
  summary?: string;
  durationDays?: number;
  durationNights?: number;
  price?: number;
  priceNote?: string;
  category?: string;
  difficulty?: string;
  featured?: boolean;
  destinations?: string[];
  /** Days of each itinerary, for tours offered in several lengths. */
  lengths?: number[];
}

export interface ItineraryItem {
  day: number;
  title: string;
  description?: string;
}

export interface TourItinerary {
  _key: string;
  days: number;
  nights: number;
  tagline?: string;
  route?: string[];
  plan?: {
    _key: string;
    title: string;
    summary?: string;
    walk?: string;
    drive?: string;
    stay?: string;
    stops?: { _key: string; name: string; note?: string }[];
    image?: SanityImage;
  }[];
}

export interface Hotel {
  _key: string;
  name: string;
  place?: string;
  description?: string;
  about?: string;
  features?: string[];
  videos?: { title?: string; url: string }[];
  cover?: SanityImage;
  photos?: SanityImage[];
}

export interface Tour extends TourSummary {
  hotels?: Hotel[];
  itineraries?: TourItinerary[];
  trekInclusions?: string[];
  goodToKnow?: string[];
  gallery?: SanityImage[];
  groupSize?: string;
  description?: PortableTextBlock[];
  highlights?: string[];
  itinerary?: ItineraryItem[];
  inclusions?: string[];
  exclusions?: string[];
}

export interface Testimonial {
  _id: string;
  name: string;
  country?: string;
  title?: string;
  date?: string;
  sourceUrl?: string;
  quote: string;
  rating?: number;
  photo?: SanityImage;
  tourTitle?: string;
}

export interface About {
  heading?: string;
  heroImage?: SanityImage;
  introHeading?: string;
  story?: PortableTextBlock[];
  mission?: string;
  vision?: string;
  values?: { title: string; description?: string }[];
  team?: { name: string; role?: string; photo?: SanityImage; bio?: string }[];
}

export interface TravelInfo {
  heading?: string;
  heroImage?: SanityImage;
  visaGuide?: {
    subtitle?: string;
    overview?: { value?: string; label?: string }[];
    feesSubtitle?: string;
    fees?: { title?: string; value?: string; description?: string }[];
    steps?: { title?: string; description?: string }[];
    documents?: string[];
    regionalNote?: string;
    regionalEntry?: { country?: string; details?: string }[];
    helpTitle?: string;
    helpText?: string;
  };
  sections?: { title: string; icon?: string; body?: PortableTextBlock[] }[];
  faqs?: { _id: string; question: string; answer: string; order?: number }[];
}
