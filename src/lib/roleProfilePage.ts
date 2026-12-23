import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { navContact, navLinks, profile, roleProfiles, type NavLink, type RoleProfileId } from "@/constants";
import { getLocale } from "@/i18n/getLocale";
import { uiFor } from "@/i18n/getUi";

export async function requireEnglish(): Promise<void> {
  if ((await getLocale()) !== "en") {
    notFound();
  }
}

export function roleProfileNavItems(id: RoleProfileId): readonly NavLink[] {
  const { path } = roleProfiles[id];
  return [...navLinks, navContact].map(({ name, link }) => ({ name, link: link.replace("/#", `${path}#`) }));
}

export function roleProfileMetadata(id: RoleProfileId, title?: string): Metadata {
  const roleProfile = roleProfiles[id];
  const { meta } = uiFor("en");
  const pageTitle = title ?? roleProfile.documentTitle;
  return {
    title: pageTitle,
    description: roleProfile.description,
    alternates: { canonical: roleProfile.path, languages: {} },
    icons: { icon: [{ url: roleProfile.iconHref, type: "image/svg+xml" }] },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title: pageTitle,
      description: roleProfile.description,
      locale: meta.openGraphLocale,
      images: [meta.previewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: roleProfile.description,
      images: [meta.previewImage],
    },
  };
}
