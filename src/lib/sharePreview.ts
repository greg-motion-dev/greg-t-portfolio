import type { Metadata } from "next";
import { profile, type PreviewImage } from "@/constants";

export interface SharePreviewOptions {
  readonly title: string;
  readonly description: string;
  readonly locale: string;
  readonly alternateLocale?: string[];
  readonly image: PreviewImage;
}

export function sharePreview({
  title,
  description,
  locale,
  alternateLocale,
  image,
}: SharePreviewOptions): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description,
      locale,
      alternateLocale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
