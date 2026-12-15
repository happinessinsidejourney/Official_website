// Line icons used across the site. They take the surrounding text colour.
const PATHS = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2",
  people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6zM16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.800 3.500 5.500",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  arrow: "M4 12h16M14 6l6 6-6 6",
  mountain: "M1 20 8.500 7l4 6.500L15 10l8 10zM6 11.500l2.500 2 2-1.500",
  lotus: "M12 20c-4-3-4.500-9 0-15 4.500 6 4 12 0 15zM12 20c-5 .5-8-2.500-8.500-8.500 2 0 3.800.6 5.200 1.800M12 20c5 .5 8-2.500 8.500-8.500-2 0-3.800.6-5.200 1.800M4 20h16",
  shield: "M12 2.500 20 6v6c0 5-3.400 8.300-8 9.500C7.400 20.300 4 17 4 12V6zM8.500 12l2.500 2.500 4.500-5",
  heart: "M12 20.500S3.500 15.500 3.500 9A4.700 4.700 0 0 1 12 6.300 4.700 4.700 0 0 1 20.500 9c0 6.500-8.500 11.500-8.500 11.500z",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
