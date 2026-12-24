import { roleProfiles, type RoleProfileId } from "./profiles";
import type { AccentColor } from "./projects";
import { previewImageSize, type PreviewImage } from "./ui";

export type PreviewCardId = RoleProfileId | "motion";

export interface PreviewCard {
  readonly role: string;
  readonly path: string;
  readonly accent: AccentColor;
  readonly image: PreviewImage;
}

function previewCard(id: PreviewCardId, role: string, path: string, accent: AccentColor): PreviewCard {
  return {
    role,
    path,
    accent,
    image: {
      url: `/og/greg-telakis-${id}.png`,
      alt: `Greg Telakis, ${role}, with his portrait inside three orbits`,
      ...previewImageSize,
    },
  };
}

function roleProfileCard(id: RoleProfileId): PreviewCard {
  const { title, path, accent } = roleProfiles[id];
  return previewCard(id, title, path, accent);
}

export const previewCards: Readonly<Record<PreviewCardId, PreviewCard>> = {
  motion: previewCard("motion", "Motion Designer", "/motion", "pink"),
  "product-design": roleProfileCard("product-design"),
  energy: roleProfileCard("energy"),
};
