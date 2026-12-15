import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem()
        .title("Homepage")
        .child(S.document().schemaType("homepage").documentId("homepage")),
      S.listItem()
        .title("About Us")
        .child(S.document().schemaType("about").documentId("about")),
      S.listItem()
        .title("Travel Information")
        .child(S.document().schemaType("travelInfo").documentId("travelInfo")),
      S.divider(),
      S.documentTypeListItem("tour").title("Tours & Packages"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.documentTypeListItem("faq").title("FAQs"),
    ]);
