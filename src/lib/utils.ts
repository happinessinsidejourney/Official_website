import { urlFor } from "@/sanity/image";
import type { SanityImage } from "./types";

export function imageSrc(img: SanityImage | undefined, w = 1600, h?: number) {
  if (img?.src) return img.src;
  if (!img?.asset) return undefined;
  let b = urlFor(img).width(w).auto("format").fit("max");
  if (h) b = b.height(h).fit("crop");
  return b.url();
}

/** How many pixels wide the uploaded photo is, after any cropping in Studio. */
export function photoWidth(img: SanityImage | undefined) {
  const width = Number(img?.asset?._ref?.match(/-(\d+)x\d+-/)?.[1]);
  return width ? Math.round(width * (1 - (img?.crop?.left ?? 0) - (img?.crop?.right ?? 0))) : undefined;
}

export function formatPrice(n?: number, note?: string) {
  if (typeof n !== "number") return "Price on request";
  const amt = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
  return note ? `${note} ${amt}` : amt;
}

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function formatDuration(t: { durationDays?: number; durationNights?: number; lengths?: number[] }) {
  if (t.lengths && t.lengths.length > 1) {
    return `${t.lengths.slice(0, -1).join(", ")} or ${t.lengths[t.lengths.length - 1]} Days`;
  }
  if (!t.durationDays) return null;
  return t.durationNights ? `${t.durationDays} Days / ${t.durationNights} Nights` : `${t.durationDays} Days`;
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// WhatsApp links need the country code; 8-digit numbers are Bhutanese mobiles (+975).
export function whatsappUrl(number?: string) {
  const digits = (number || "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length < 8) return undefined;
  return `https://wa.me/${digits.length === 8 ? `975${digits}` : digits}`;
}

/** "Le Méridien Paro, Riverfront" → "le-meridien-paro-riverfront" */
export function slugify(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The video's id from any kind of YouTube link. */
export function youTubeId(url: string) {
  return url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];
}
