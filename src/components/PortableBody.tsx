import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { Photo } from "@/components/Photo";
import { imageSrc } from "@/lib/utils";
import type { SanityImage } from "@/lib/types";
import type { PortableTextBlock } from "@portabletext/types";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImage }) => {
      const url = imageSrc(value, 1400);
      if (!url) return null;
      return (
        <figure className="my-8 rounded-xl overflow-hidden">
          <Photo src={url} alt={value.alt || ""} width={1400} height={900} sizes="(min-width:1024px) 66vw, 100vw" className="w-full h-auto" />
        </figure>
      );
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} className="text-saffron-600 underline underline-offset-4" target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
  },
};

export function PortableBody({ value }: { value?: PortableTextBlock[] }) {
  if (!value) return null;
  return (
    <div className="prose-brand space-y-4">
      <PortableText value={value} components={components} />
    </div>
  );
}
