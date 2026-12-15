import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", title: "Company Name", type: "string", initialValue: "Happiness Inside Journey" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "logo", title: "Logo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "contact",
      title: "Contact Information",
      type: "object",
      fields: [
        defineField({ name: "email", type: "string", title: "Email" }),
        defineField({ name: "phone", type: "string", title: "Phone" }),
        defineField({ name: "whatsapp", type: "string", title: "WhatsApp" }),
        defineField({ name: "address", type: "string", title: "Address" }),
        defineField({ name: "city", type: "string", title: "City" }),
        defineField({ name: "country", type: "string", title: "Country", initialValue: "Bhutan" }),
        defineField({ name: "mapEmbedUrl", type: "url", title: "Google Maps Embed URL" }),
      ],
    }),
    defineField({
      name: "social",
      title: "Social Links",
      type: "object",
      fields: [
        defineField({ name: "facebook", type: "url", title: "Facebook" }),
        defineField({ name: "instagram", type: "url", title: "Instagram" }),
        defineField({ name: "tiktok", type: "url", title: "TikTok" }),
        defineField({ name: "youtube", type: "url", title: "YouTube" }),
        defineField({ name: "tripadvisor", type: "url", title: "TripAdvisor" }),
        defineField({ name: "googleReviews", type: "url", title: "Google Reviews", description: "Adds a “View all reviews on Google” button to the home page." }),
      ],
    }),
    defineField({ name: "footerText", title: "Footer Description", type: "text", rows: 3 }),
    defineField({
      name: "seo",
      title: "Default SEO",
      type: "object",
      fields: [
        defineField({ name: "metaTitle", type: "string", title: "Meta Title" }),
        defineField({ name: "metaDescription", type: "text", title: "Meta Description", rows: 3 }),
        defineField({ name: "ogImage", type: "image", title: "OG Image" }),
      ],
    }),
  ],
  preview: { select: { title: "companyName" }, prepare: ({ title }) => ({ title: title || "Site Settings" }) },
});
