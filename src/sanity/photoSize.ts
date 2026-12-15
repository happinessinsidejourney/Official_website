import type { ImageRule, ImageValue } from "sanity";

/** Shows a yellow warning in Studio when a photo is too small to look sharp. It can still be published. */
export const atLeast = (width: number) => (rule: ImageRule) =>
  rule
    .custom((image?: ImageValue) => {
      const actual = Number(image?.asset?._ref?.match(/-(\d+)x\d+-/)?.[1]);
      return !actual || actual >= width || `This photo is only ${actual} pixels wide, so it may look blurry. Please use the original photo, ${width} pixels wide or more.`;
    })
    .warning();
