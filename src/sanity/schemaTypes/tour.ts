import { defineType, defineField, defineArrayMember } from "sanity";
import { atLeast } from "../photoSize";

export const tour = defineType({
  name: "tour",
  title: "Tour / Package",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Title", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "coverImage", type: "image", title: "Cover Image", options: { hotspot: true }, validation: atLeast(1600), fields: [{ name: "alt", type: "string", title: "Alt" }] }),
    defineField({
      name: "gallery",
      title: "Gallery",
      description: "Not shown on the website for Luxury tours. Their photos are on the hotel pages.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alt" }],
        }),
      ],
    }),
    defineField({
      name: "category",
      type: "string",
      title: "Category",
      options: {
        list: [
          { title: "Cultural", value: "cultural" },
          { title: "Trekking", value: "trekking" },
          { title: "Festival", value: "festival" },
          { title: "Photography", value: "photography" },
          { title: "Honeymoon", value: "honeymoon" },
          { title: "Luxury", value: "luxury" },
        ],
      },
    }),
    defineField({ name: "durationDays", type: "number", title: "Duration (days)" }),
    defineField({ name: "durationNights", type: "number", title: "Nights" }),
    defineField({ name: "groupSize", type: "string", title: "Group Size" }),
    defineField({ name: "difficulty", type: "string", title: "Difficulty", options: { list: ["Easy", "Moderate", "Challenging", "Hard"] } }),
    defineField({ name: "price", type: "number", title: "Price (USD)" }),
    defineField({ name: "priceNote", type: "string", title: "Price Note (e.g. per person, from)" }),
    defineField({ name: "summary", type: "text", rows: 3, title: "Short Summary" }),
    defineField({ name: "description", type: "blockContent", title: "Full Description" }),
    defineField({
      name: "highlights",
      type: "array",
      title: "Highlights",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "destinations",
      type: "array",
      title: "Places Visited",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "itinerary",
      title: "Itinerary (one length only)",
      description: "For tours with a single length. Use Trip Lengths below for tours offered in several.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "day", type: "number", title: "Day #" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "description", type: "text", rows: 4, title: "Description" }),
          ],
          preview: { select: { title: "title", subtitle: "day" }, prepare: ({ title, subtitle }) => ({ title: `Day ${subtitle}: ${title}` }) },
        }),
      ],
    }),
    defineField({
      name: "itineraries",
      title: "Trip Lengths",
      description: "Visitors choose between these, e.g. 5, 7 or 10 days.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "days", type: "number", title: "Days", validation: (r) => r.required().integer().min(1) }),
            defineField({ name: "nights", type: "number", title: "Nights", validation: (r) => r.required().integer().min(0) }),
            defineField({ name: "tagline", type: "string", title: "Who It Suits (short line)" }),
            defineField({ name: "route", type: "array", title: "Route", of: [defineArrayMember({ type: "string" })] }),
            defineField({
              name: "plan",
              title: "Day by Day",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({ name: "title", type: "string", title: "Title", validation: (r) => r.required() }),
                    defineField({ name: "summary", type: "text", rows: 2, title: "Short Description" }),
                    defineField({
                      name: "stops",
                      title: "Stops",
                      type: "array",
                      of: [
                        defineArrayMember({
                          type: "object",
                          fields: [
                            defineField({ name: "name", type: "string", title: "Place or Activity", validation: (r) => r.required() }),
                            defineField({ name: "note", type: "string", title: "One-Line Explanation" }),
                          ],
                          preview: { select: { title: "name", subtitle: "note" } },
                        }),
                      ],
                    }),
                    defineField({ name: "walk", type: "string", title: "Walking Time (e.g. 5 to 6 hours)" }),
                    defineField({ name: "drive", type: "string", title: "Drive Time (e.g. About 2 hours)" }),
                    defineField({ name: "stay", type: "string", title: "Overnight (e.g. Hotel in Paro)" }),
                    defineField({
                      name: "image",
                      type: "image",
                      title: "Photo",
                      description: "Not shown on the website for Trekking, Festival, Photography and Honeymoon tours.",
                      options: { hotspot: true },
                      fields: [{ name: "alt", type: "string", title: "Alt" }],
                    }),
                  ],
                  preview: { select: { title: "title", subtitle: "stay", media: "image" } },
                }),
              ],
            }),
          ],
          preview: { select: { days: "days", subtitle: "tagline" }, prepare: ({ days, subtitle }) => ({ title: `${days} days`, subtitle }) },
        }),
      ],
    }),
    defineField({
      name: "inclusions",
      type: "array",
      title: "Inclusions",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "trekInclusions",
      type: "array",
      title: "Included on the Trek",
      description: "Only for treks: guide, tents, horses and so on.",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "exclusions",
      type: "array",
      title: "Exclusions",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "hotels",
      title: "Hotels",
      description: "Visitors choose from these on the tour page. Drag to change the order.",
      type: "array",
      of: [
        defineArrayMember({
          name: "hotel",
          title: "Hotel",
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", title: "Hotel Name", validation: (r) => r.required() }),
            defineField({ name: "place", type: "string", title: "Location (e.g. Paro)" }),
            defineField({
              name: "cover",
              type: "image",
              title: "Cover Photo",
              description: "The big photo at the top of the hotel's page. A wide photo, 2000 pixels or more, looks best.",
              options: { hotspot: true },
              validation: atLeast(1600),
            }),
            defineField({ name: "description", type: "text", rows: 2, title: "Short Description", description: "Shown on the hotel's card." }),
            defineField({ name: "about", type: "text", rows: 8, title: "Full Description", description: "Shown on the hotel's own page. Leave an empty line between paragraphs." }),
            defineField({ name: "features", type: "array", title: "What You Will Find", of: [defineArrayMember({ type: "string" })] }),
            defineField({
              name: "videos",
              title: "YouTube Videos",
              description: "Copy the link from YouTube. The hotel's own channel is best.",
              type: "array",
              of: [
                defineArrayMember({
                  name: "video",
                  title: "Video",
                  type: "object",
                  fields: [
                    defineField({ name: "title", type: "string", title: "Title" }),
                    defineField({ name: "url", type: "url", title: "YouTube Link", validation: (r) => r.required() }),
                  ],
                  preview: { select: { title: "title", subtitle: "url" } },
                }),
              ],
            }),
            defineField({
              name: "photos",
              title: "Photo Gallery",
              description: "Drop in as many as you like. The first one is shown biggest. Drag to change the order.",
              type: "array",
              options: { layout: "grid" },
              of: [defineArrayMember({ type: "image", options: { hotspot: true }, validation: atLeast(1000) })],
            }),
          ],
          preview: { select: { title: "name", subtitle: "place", media: "cover" } },
        }),
      ],
    }),
    defineField({ name: "goodToKnow", type: "array", title: "Good to Know", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "featured", type: "boolean", title: "Show as Featured", initialValue: false }),
    defineField({ name: "published", type: "boolean", title: "Published", initialValue: true }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});
