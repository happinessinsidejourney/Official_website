import { Icon } from "@/components/Icons";
import { FULL_WIDTH, Photo } from "@/components/Photo";
import type { SanityImage } from "@/lib/types";
import { imageSrc, photoWidth } from "@/lib/utils";

// Photos narrower than this look blurry across a whole screen.
const WIDE_ENOUGH = 1400;

// The big cover at the top of a hotel's page. A small photo is shown in a frame, where it stays
// sharp, and without a photo there is a drawing of mountains.
export function HotelCover({ photo, eyebrow, name, place, text, children }: {
  photo?: SanityImage;
  eyebrow: string;
  name: string;
  place?: string;
  text?: string;
  children: React.ReactNode;
}) {
  const src = imageSrc(photo, 2000);
  const focus = photo?.hotspot;
  const small = (photoWidth(photo) ?? WIDE_ENOUGH) < WIDE_ENOUGH;
  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-brand-900 pb-14 pt-36 text-white md:min-h-[80vh] md:pb-20">
      {src ? (
        <>
          <Photo
            priority
            src={src}
            alt={small ? "" : photo?.alt || name}
            fill
            sizes={small ? "640px" : FULL_WIDTH}
            className={`-z-20 object-cover ${small ? "scale-110 blur-2xl" : ""}`}
            style={focus && { objectPosition: `${focus.x * 100}% ${focus.y * 100}%` }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/45" />
        </>
      ) : (
        <Mountains />
      )}

      <div className="container-wide flex w-full flex-col gap-10 lg:flex-row lg:items-center">
        <div className="flex-1">
          {!src && <StudioHint className="mb-8">Cover photo goes here. In Studio: Luxury tour → Hotels → {name} → Cover Photo. A wide photo, 2000 pixels or more, looks best.</StudioHint>}
          <p className="text-xs uppercase tracking-[0.3em] text-saffron-300">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold md:text-6xl">{name}</h1>
          {place && (
            <p className="mt-4 flex items-start gap-2 text-white/90">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-saffron-400" /> {place}
            </p>
          )}
          {text && <p className="mt-4 max-w-2xl text-lg text-white/90">{text}</p>}
          <div className="mt-8 flex flex-wrap gap-4">{children}</div>
        </div>
        {src && small && (
          <div className="relative aspect-square w-full max-w-lg shrink-0 overflow-hidden rounded-2xl border-4 border-white/90 shadow-2xl lg:w-[42%]">
            <Photo priority src={src} alt={photo?.alt || name} fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

/** A note about a missing photo. Only shown while working on the site, never to visitors. */
export function StudioHint({ className = "", children }: { className?: string; children: React.ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;
  return <p className={`max-w-xl rounded-xl border-2 border-dashed border-saffron-400 bg-brand-900/80 px-4 py-3 text-sm text-white ${className}`}>{children}</p>;
}

function Mountains() {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full">
      <defs>
        <linearGradient id="cover-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2a55" />
          <stop offset="0.6" stopColor="#2c5385" />
          <stop offset="1" stopColor="#5f8abb" />
        </linearGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#cover-sky)" />
      <circle cx="1090" cy="270" r="64" fill="#fbb91f" opacity="0.9" />
      <path d="M0 520 L170 400 L300 470 L520 290 L680 430 L820 350 L1010 480 L1190 310 L1330 420 L1440 360 V800 H0Z" fill="#8fb0d3" opacity="0.4" />
      <path d="M0 610 L210 480 L390 580 L600 430 L800 570 L980 470 L1170 580 L1310 500 L1440 570 V800 H0Z" fill="#1d4273" opacity="0.8" />
      <path d="M0 700 L260 590 L480 670 L740 560 L980 680 L1220 590 L1440 670 V800 H0Z" fill="#0b2a55" />
    </svg>
  );
}
