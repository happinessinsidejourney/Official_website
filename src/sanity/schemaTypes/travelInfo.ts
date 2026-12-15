import { defineType, defineField, defineArrayMember } from "sanity";

export const travelInfo = defineType({
  name: "travelInfo",
  title: "Travel Information",
  type: "document",
  fields: [
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "sections",
      title: "Information Sections",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "icon", type: "string", title: "Icon (emoji)", hidden: true }),
            defineField({ name: "body", type: "blockContent", title: "Body" }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "faq" }] })],
    }),
  ],
  preview: { prepare: () => ({ title: "Travel Information" }) },
});
