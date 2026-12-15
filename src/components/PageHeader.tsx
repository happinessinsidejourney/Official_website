import { FULL_WIDTH, Photo } from "@/components/Photo";
import { imageSrc } from "@/lib/utils";
import type { SanityImage } from "@/lib/types";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: SanityImage;
}) {
  const bg = imageSrc(image, 2000);
  return (
    <section className="relative isolate pt-40 pb-20 md:pt-48 md:pb-28 text-white overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ backgroundImage: "linear-gradient(135deg, #0b2a55 0%, #2c5385 60%, #5f8abb 100%)" }}>
        {bg && <Photo src={bg} alt="" fill priority sizes={FULL_WIDTH} className="object-cover" />}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      <div className="container-wide">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.3em] text-saffron-300 mb-3">{eyebrow}</p>
        )}
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg text-white/90">{subtitle}</p>}
      </div>
    </section>
  );
}
