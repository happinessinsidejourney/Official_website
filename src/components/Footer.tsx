import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Icon } from "@/components/Icons";
import { SocialLinks } from "@/components/SocialLinks";
import { telHref } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

type FooterLink = { href: string; label: string };

const INFORMATION: FooterLink[] = [
  { href: "/travel-info", label: "Travel Info" },
  { href: "https://web.abto.org.bt/festivals", label: "Festival Calendar" },
  { href: "/tours", label: "Tours" },
];

const PARTNERS: FooterLink[] = [
  { href: "https://bhutan.travel/", label: "Department of Tourism" },
  { href: "https://drukair.com.bt/", label: "Druk Airlines" },
  { href: "https://www.bhutanairlines.bt/", label: "Bhutan Airlines" },
  { href: "https://immi.gov.bt/", label: "Department of Immigration" },
  { href: "https://web.abto.org.bt/", label: "ABTO" },
  { href: "https://bnb.bt/", label: "Bhutan National Bank" },
];

const COMPANY: FooterLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const name = settings?.companyName || "Happiness Inside Journey";
  const c = settings?.contact;
  const place = [c?.address, c?.city, c?.country].filter(Boolean).join(", ");
  const tripadvisor = settings?.social?.tripadvisor;
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-wide grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1fr_1.3fr_1fr_1.6fr] xl:grid-cols-[repeat(5,auto)] xl:justify-between">
        <div className="col-span-2 lg:col-span-4 xl:col-span-1">
          <div className="flex"><BrandLogo settings={settings} light /></div>
          {settings?.footerText && <p className="mt-4 text-sm text-brand-200 max-w-sm">{settings.footerText}</p>}
          <div className="mt-6"><SocialLinks social={settings?.social} /></div>
        </div>

        <LinkColumn title="Information" links={INFORMATION} />
        <LinkColumn title="Partners" links={tripadvisor ? [...PARTNERS, { href: tripadvisor, label: "Tripadvisor" }] : PARTNERS} />
        <LinkColumn title="Company" links={COMPANY} />

        <div className="col-span-2 sm:col-span-1">
          <h3 className="text-lg font-semibold text-white mb-3">Get in Touch</h3>
          <ul className="space-y-2 text-sm">
            {c?.phone && (
              <li><a href={telHref(c.phone)} className="flex items-center gap-3 hover:text-saffron-300"><Icon name="phone" className="h-4 w-4 shrink-0" /> {c.phone}</a></li>
            )}
            {c?.email && (
              <li><a href={`mailto:${c.email}`} className="flex items-center gap-3 break-all hover:text-saffron-300"><Icon name="mail" className="h-4 w-4 shrink-0" /> {c.email}</a></li>
            )}
            {place && <li className="flex items-center gap-3"><Icon name="pin" className="h-4 w-4 shrink-0" /> {place}</li>}
          </ul>
        </div>
      </div>
      <div className="container-wide">
        <div className="border-t border-brand-600 py-5 text-xs text-brand-200 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} {name}. All Rights Reserved.</p>
          <p className="italic">Explore • Experience • Be Happy</p>
        </div>
      </div>
    </footer>
  );
}

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            {l.href.startsWith("/") ? (
              <Link href={l.href} className="hover:text-saffron-300">{l.label}</Link>
            ) : (
              <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-saffron-300">{l.label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
