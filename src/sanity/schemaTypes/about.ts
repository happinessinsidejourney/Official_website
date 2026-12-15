import { defineType, defineField, defineArrayMember } from "sanity";

export const about = defineType({
  name: "about",
  title: "About Us",
  type: "document",
  fields: [
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "introHeading", title: "Intro Heading", type: "string" }),
    defineField({ name: "story", title: "Our Story", type: "blockContent" }),
    defineField({ name: "mission", title: "Mission", type: "text", rows: 4 }),
    defineField({ name: "vision", title: "Vision", type: "text", rows: 4 }),
    defineField({
      name: "values",
      title: "Core Values",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "description", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "team",
      title: "Team Members",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "role", type: "string" }),
            defineField({ name: "photo", type: "image", options: { hotspot: true } }),
            defineField({ name: "bio", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "name", subtitle: "role", media: "photo" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "About Us" }) },
});
