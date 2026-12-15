import { cx } from "@/lib/utils";

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  center,
  className,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <section className={cx("py-20 md:py-28", className)}>
      <div className="container-wide">
        {(eyebrow || title || subtitle) && (
          <div className={cx("mb-12 max-w-3xl", center && "mx-auto text-center")}>
            {eyebrow && (
              <p className="text-xs uppercase tracking-[0.3em] text-saffron-600 font-semibold">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-brand-900">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-4 text-lg text-brand-700/80">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
