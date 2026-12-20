import { defineType, defineField, defineArrayMember } from "sanity";

export const travelInfo = defineType({
  name: "travelInfo",
  title: "Travel Information",
  type: "document",
  fields: [
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "visaGuide",
      title: "Visa Guide",
      type: "object",
      initialValue: {
        subtitle: "A simple overview of entry requirements, fees and the application process.",
        overview: [
          { value: "USD 40", label: "Visa application fee" },
          { value: "~5 days", label: "Typical processing time" },
          { value: "6 months", label: "Passport validity recommended" },
          { value: "Fully online", label: "Application system" },
        ],
        feesSubtitle: "Fees are generally paid as part of the online visa process. Current rates and concessions should be confirmed when you apply.",
        fees: [
          { title: "Visa fee", value: "USD 40", description: "One-time, non-refundable application fee per person." },
          { title: "SDF", value: "USD 100", description: "Sustainable Development Fee per person for each night of your stay." },
          { title: "SDF", value: "USD 50", description: "SDF per child (age 6–11), per night." },
        ],
        regionalNote: "Indian nationals normally use a permit rather than a tourist visa. Travellers from Bangladesh and the Maldives should confirm current entry arrangements before booking.",
        helpTitle: "We can guide you",
        helpText: "Share your passport and travel dates and our team can help arrange the application.",
      },
      fields: [
        defineField({ name: "subtitle", title: "Guide Introduction", type: "text", rows: 3 }),
        defineField({
          name: "overview",
          title: "Overview Highlights",
          type: "array",
          of: [defineArrayMember({ type: "object", fields: [
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ] })],
        }),
        defineField({ name: "feesSubtitle", title: "Fees Introduction", type: "text", rows: 3 }),
        defineField({
          name: "fees",
          title: "Fee Cards",
          type: "array",
          of: [defineArrayMember({ type: "object", fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ] })],
        }),
        defineField({
          name: "steps",
          title: "Application Steps",
          type: "array",
          of: [defineArrayMember({ type: "object", fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ] })],
        }),
        defineField({
          name: "documents",
          title: "Required Documents",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({ name: "regionalNote", title: "Nationality / Regional Entry Note", type: "text", rows: 4 }),
        defineField({
          name: "regionalEntry",
          title: "Regional Entry Details",
          type: "array",
          of: [defineArrayMember({
            type: "object",
            fields: [
              defineField({ name: "country", title: "Country", type: "string" }),
              defineField({ name: "details", title: "Details", type: "text", rows: 8 }),
            ],
            preview: { select: { title: "country" } },
          })],
        }),
        defineField({ name: "helpTitle", title: "Help Card Title", type: "string" }),
        defineField({ name: "helpText", title: "Help Card Text", type: "text", rows: 4 }),
      ],
    }),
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
