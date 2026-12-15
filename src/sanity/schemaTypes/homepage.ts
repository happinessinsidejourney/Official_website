import { defineType, defineField, defineArrayMember } from "sanity";
import { atLeast } from "../photoSize";

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "heroSlides",
      title: "Hero Slides",
      description: "Photos that rotate at the top of the home page. Add one item per photo (4–5 works well).",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "headline", type: "string", title: "Headline", description: "Large text on the photo, e.g. Punakha Dzong. Leave empty to use the default text." }),
            defineField({ name: "subheadline", type: "text", title: "Line Under the Headline", description: "Optional.", rows: 2 }),
            defineField({ name: "image", type: "image", title: "Background Image", description: "Use a wide (landscape) photo, at least 2000px across.", options: { hotspot: true }, validation: atLeast(1600) }),
            defineField({ name: "ctaLabel", type: "string", title: "Button Text", initialValue: "Explore Our Tours" }),
            defineField({ name: "ctaHref", type: "string", title: "Button Link", initialValue: "/tours" }),
          ],
          preview: { select: { title: "headline", media: "image" } },
        }),
      ],
    }),
    defineField({ name: "introHeading", title: "Introduction Heading", type: "string" }),
    defineField({ name: "introBody", title: "Introduction Body", type: "blockContent" }),
    defineField({
      name: "featuredTours",
      title: "Featured Tours",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "tour" }] })],
    }),
    defineField({
      name: "popularDestinations",
      title: "Popular Destinations",
      description: "Four works best. Explore opens the tours that visit that place.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", title: "Name", validation: (r) => r.required() }),
            defineField({ name: "tagline", type: "string", title: "Short Line (e.g. Timeless charm)" }),
            defineField({ name: "image", type: "image", title: "Photo", options: { hotspot: true }, validation: atLeast(1400) }),
          ],
          preview: { select: { title: "name", subtitle: "tagline", media: "image" } },
        }),
      ],
    }),
    defineField({
      name: "reviewSummary",
      title: "TripAdvisor Rating",
      description: "Copy the current figures from your TripAdvisor page and keep them up to date. Leave empty to hide the rating box.",
      type: "object",
      fields: [
        defineField({ name: "rating", type: "number", title: "Overall Rating (e.g. 4.9)", validation: (r) => r.min(1).max(5) }),
        defineField({ name: "count", type: "number", title: "Number of Reviews", validation: (r) => r.integer().min(1) }),
      ],
    }),
    defineField({
      name: "whyUs",
      title: "Why Choose Us",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "icon", type: "string", title: "Icon (emoji)" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "icon" } },
        }),
      ],
    }),
    defineField({
      name: "ctaBanner",
      title: "Call-to-Action Banner",
      type: "object",
      fields: [
        defineField({ name: "heading", type: "string", title: "Heading" }),
        defineField({ name: "subheading", type: "text", title: "Subheading", rows: 2 }),
        defineField({ name: "image", type: "image", title: "Background Image", options: { hotspot: true } }),
        defineField({ name: "ctaLabel", type: "string", title: "Button Text" }),
        defineField({ name: "ctaHref", type: "string", title: "Button Link" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});
