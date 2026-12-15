import type { Metadata } from "next";
import "./globals.css";
import { Kaushan_Script, Source_Serif_4 } from "next/font/google";
import { sanityFetch } from "@/sanity/fetch";
import { siteSettingsQuery } from "@/sanity/queries";
import type { SiteSettings } from "@/lib/types";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export async function generateMetadata(): Promise<Metadata> {
  try {
    const s = await sanityFetch<SiteSettings>({ query: siteSettingsQuery, tags: ["siteSettings"] });
    return {
      title: {
        default: s?.seo?.metaTitle || s?.companyName || "Happiness Inside Journey",
        template: `%s | ${s?.companyName || "Happiness Inside Journey"}`,
      },
      description:
        s?.seo?.metaDescription ||
        "Discover the Kingdom of Bhutan with Happiness Inside Journey — curated cultural, trekking and festival tours.",
      metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://happinessinsidejourney.com"),
    };
  } catch {
    return {
      title: "Happiness Inside Journey",
      description: "Discover the Kingdom of Bhutan.",
    };
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable}`}>
      <body className="font-display">{children}</body>
    </html>
  );
}
