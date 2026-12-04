import Image from "next/image";
import { caseStudyImages, type CaseStudyImageKey } from "@/constants";

export interface CaseStudyImageProps {
  readonly image: CaseStudyImageKey;
  readonly alt: string;
  readonly sizes: string;
  readonly className?: string;
  readonly priority?: boolean;
}

export default function CaseStudyImage({
  image,
  alt,
  sizes,
  className,
  priority = false,
}: CaseStudyImageProps) {
  const { src, width, height } = caseStudyImages[image];
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={className}
    />
  );
}
