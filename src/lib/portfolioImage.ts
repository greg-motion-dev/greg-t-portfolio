import {
  caseStudyImages,
  type PortfolioImageRef,
  type ProjectFrame,
  type Project,
  type ProjectMedia,
} from "@/constants";

const previewSize = { width: 960, height: 600 } as const;
const posterSize = { width: 1600, height: 1000 } as const;

export interface ResolvedPortfolioImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly frame: ProjectFrame;
}

function mediaMatches(media: ProjectMedia, src: string): boolean {
  if (media.kind === "video") {
    return media.poster === src;
  }
  return media.src === src || (media.kind === "page" && media.preview === src);
}

function findProjectMedia(projects: readonly Project[], src: string): ProjectMedia | undefined {
  for (const project of projects) {
    const match = project.media.find((media) => mediaMatches(media, src));
    if (match !== undefined) {
      return match;
    }
  }
  return undefined;
}

function frameFor(width: number, height: number): ProjectFrame {
  return height > width * 1.3 ? "phone" : "browser";
}

export function resolvePortfolioImage(
  ref: PortfolioImageRef,
  projects: readonly Project[],
  fallbackAlt: string,
  frame?: ProjectFrame,
): ResolvedPortfolioImage {
  if (ref.from === "caseStudy") {
    const asset = caseStudyImages[ref.key];
    return { ...asset, alt: fallbackAlt, frame: frame ?? frameFor(asset.width, asset.height) };
  }
  const media = findProjectMedia(projects, ref.src);
  if (media === undefined || media.kind === "video") {
    throw new Error(`Portfolio image not found in project media: ${ref.src}`);
  }
  if (media.kind === "page") {
    const page = media.preview === ref.src ? { src: ref.src, ...previewSize } : media;
    return {
      src: page.src,
      width: page.width,
      height: page.height,
      alt: media.alt,
      frame: frame ?? "browser",
    };
  }
  return {
    src: media.src,
    width: media.width,
    height: media.height,
    alt: media.alt,
    frame: frame ?? media.frame,
  };
}

export function coverImageOf(project: Project): ResolvedPortfolioImage {
  const [first] = project.media;
  if (first === undefined) {
    throw new Error(`Project has no media: ${project.id}`);
  }
  if (first.kind === "video") {
    return { src: first.poster, ...posterSize, alt: first.alt, frame: "none" };
  }
  if (first.kind === "page") {
    return { src: first.preview, ...previewSize, alt: first.alt, frame: "browser" };
  }
  return {
    src: first.src,
    width: first.width,
    height: first.height,
    alt: first.alt,
    frame: first.frame,
  };
}

export function requireProject(projects: readonly Project[], id: string): Project {
  const project = projects.find((entry) => entry.id === id);
  if (project === undefined) {
    throw new Error(`Unknown project in portfolio: ${id}`);
  }
  return project;
}
