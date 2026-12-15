import Image from "next/image";
import { imageSrc } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

// Square logos usually have small print under the emblem that is unreadable at
// this size, so only their top part is shown next to the company name.
function isSquare(ref?: string) {
  const m = ref?.match(/-(\d+)x(\d+)-/);
  return !!m && Math.abs(Number(m[1]) / Number(m[2]) - 1) < 0.1;
}

export function BrandLogo({ settings, light }: { settings: SiteSettings | null; light?: boolean }) {
  const name = settings?.companyName || "Happiness Inside Journey";
  const url = imageSrc(settings?.logo, 320);
  const square = isSquare(settings?.logo?.asset?._ref);
  return (
    <span className="flex items-center gap-3">
      {url && (
        <Image
          src={url}
          alt=""
          width={160}
          height={160}
          className={square ? "h-12 w-16 rounded-lg object-cover object-top" : "h-12 w-auto"}
        />
      )}
      <span className="text-center leading-tight">
        <span className={`block font-semibold text-base sm:text-lg xl:text-xl ${light ? "text-white" : "text-brand-900"}`}>{name}</span>
        <span className={`flex items-center gap-2 text-xs ${light ? "text-brand-200" : "text-brand-700"}`}>
          <span className="h-px flex-1 bg-saffron-500" />
          Travel Agency
          <span className="h-px flex-1 bg-saffron-500" />
        </span>
      </span>
    </span>
  );
}
