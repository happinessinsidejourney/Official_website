import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { sanityFetch } from "@/sanity/fetch";
import { siteSettingsQuery } from "@/sanity/queries";
import type { SiteSettings } from "@/lib/types";

// Public site menu + footer. Kept out of the root layout so it doesn't cover /studio.
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await sanityFetch<SiteSettings | null>({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
  });

  return (
    <>
      <Navbar settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
