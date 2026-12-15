import { defineType, defineField } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", title: "Guest Name", validation: (r) => r.required() }),
    defineField({ name: "country", type: "string", title: "Country" }),
    defineField({ name: "date", type: "date", title: "Review Date" }),
    defineField({ name: "title", type: "string", title: "Review Title" }),
    defineField({ name: "quote", type: "text", rows: 8, title: "Review", description: "The guest’s own words, used with their permission.", validation: (r) => r.required() }),
    defineField({ name: "rating", type: "number", title: "Rating (1–5)", validation: (r) => r.min(1).max(5) }),
    defineField({ name: "photo", type: "image", title: "Guest Photo", options: { hotspot: true } }),
    defineField({ name: "sourceUrl", type: "url", title: "Link to Original Review", description: "Optional. Adds a “View original review” link." }),
    defineField({ name: "tour", type: "reference", title: "Tour Taken", to: [{ type: "tour" }] }),
    defineField({ name: "published", type: "boolean", title: "Published", initialValue: true }),
  ],
  preview: { select: { title: "name", subtitle: "country", media: "photo" } },
});
